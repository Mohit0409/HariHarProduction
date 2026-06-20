#!/usr/bin/env python3
"""Generate responsive WebP and AVIF assets from the original photography files."""

from __future__ import annotations

import ctypes
import ctypes.util
from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "source-assets"
OUTPUT_DIR = ROOT / "public" / "assets" / "optimized"

SOURCES = {
    "hero-wedding": ("hero-wedding.png", (480, 768, 1280, 1536)),
    "gallery-wedding": ("gallery-wedding.png", (480, 768, 1200, 1536)),
    "gallery-birthday": ("gallery-birthday.png", (480, 768, 1024)),
    "gallery-anniversary": ("gallery-anniversary.png", (480, 768, 1200, 1536)),
    "gallery-details": ("gallery-details.png", (480, 768, 1200)),
}


class HeifError(ctypes.Structure):
    _fields_ = [
        ("code", ctypes.c_int),
        ("subcode", ctypes.c_int),
        ("message", ctypes.c_char_p),
    ]


class AvifEncoder:
    HEIF_COMPRESSION_AV1 = 4
    HEIF_COLORSPACE_RGB = 1
    HEIF_CHROMA_INTERLEAVED_RGB = 10
    HEIF_CHANNEL_INTERLEAVED = 10

    def __init__(self, quality: int = 78) -> None:
        library = ctypes.util.find_library("heif")
        if not library:
            raise RuntimeError("libheif is required to generate AVIF assets")
        self.lib = ctypes.CDLL(library)
        self.quality = quality
        self._declare_api()

    def _declare_api(self) -> None:
        lib = self.lib
        lib.heif_context_alloc.restype = ctypes.c_void_p
        lib.heif_context_free.argtypes = [ctypes.c_void_p]
        lib.heif_context_get_encoder_for_format.argtypes = [
            ctypes.c_void_p,
            ctypes.c_int,
            ctypes.POINTER(ctypes.c_void_p),
        ]
        lib.heif_context_get_encoder_for_format.restype = HeifError
        lib.heif_encoder_set_lossy_quality.argtypes = [ctypes.c_void_p, ctypes.c_int]
        lib.heif_encoder_set_lossy_quality.restype = HeifError
        lib.heif_encoder_set_parameter_integer.argtypes = [
            ctypes.c_void_p,
            ctypes.c_char_p,
            ctypes.c_int,
        ]
        lib.heif_encoder_set_parameter_integer.restype = HeifError
        lib.heif_encoder_release.argtypes = [ctypes.c_void_p]
        lib.heif_image_create.argtypes = [
            ctypes.c_int,
            ctypes.c_int,
            ctypes.c_int,
            ctypes.c_int,
            ctypes.POINTER(ctypes.c_void_p),
        ]
        lib.heif_image_create.restype = HeifError
        lib.heif_image_add_plane.argtypes = [
            ctypes.c_void_p,
            ctypes.c_int,
            ctypes.c_int,
            ctypes.c_int,
            ctypes.c_int,
        ]
        lib.heif_image_add_plane.restype = HeifError
        lib.heif_image_get_plane.argtypes = [
            ctypes.c_void_p,
            ctypes.c_int,
            ctypes.POINTER(ctypes.c_int),
        ]
        lib.heif_image_get_plane.restype = ctypes.POINTER(ctypes.c_ubyte)
        lib.heif_image_release.argtypes = [ctypes.c_void_p]
        lib.heif_context_encode_image.argtypes = [
            ctypes.c_void_p,
            ctypes.c_void_p,
            ctypes.c_void_p,
            ctypes.c_void_p,
            ctypes.POINTER(ctypes.c_void_p),
        ]
        lib.heif_context_encode_image.restype = HeifError
        lib.heif_image_handle_release.argtypes = [ctypes.c_void_p]
        lib.heif_context_write_to_file.argtypes = [ctypes.c_void_p, ctypes.c_char_p]
        lib.heif_context_write_to_file.restype = HeifError

    @staticmethod
    def _check(error: HeifError, action: str) -> None:
        if error.code:
            message = error.message.decode("utf-8", errors="replace") if error.message else "unknown error"
            raise RuntimeError(f"{action}: {message} ({error.code}/{error.subcode})")

    def save(self, image: Image.Image, destination: Path) -> None:
        rgb = image.convert("RGB")
        width, height = rgb.size
        context = self.lib.heif_context_alloc()
        encoder = ctypes.c_void_p()
        heif_image = ctypes.c_void_p()
        handle = ctypes.c_void_p()
        try:
            self._check(
                self.lib.heif_context_get_encoder_for_format(
                    context, self.HEIF_COMPRESSION_AV1, ctypes.byref(encoder)
                ),
                "select AV1 encoder",
            )
            self._check(
                self.lib.heif_encoder_set_lossy_quality(encoder, self.quality),
                "set AVIF quality",
            )
            # AOM speed 6 is a practical balance for committed website assets.
            speed_error = self.lib.heif_encoder_set_parameter_integer(encoder, b"speed", 6)
            if speed_error.code:
                pass
            self._check(
                self.lib.heif_image_create(
                    width,
                    height,
                    self.HEIF_COLORSPACE_RGB,
                    self.HEIF_CHROMA_INTERLEAVED_RGB,
                    ctypes.byref(heif_image),
                ),
                "create AVIF image",
            )
            self._check(
                self.lib.heif_image_add_plane(
                    heif_image, self.HEIF_CHANNEL_INTERLEAVED, width, height, 8
                ),
                "allocate AVIF pixels",
            )
            stride = ctypes.c_int()
            plane = self.lib.heif_image_get_plane(
                heif_image, self.HEIF_CHANNEL_INTERLEAVED, ctypes.byref(stride)
            )
            pixels = rgb.tobytes()
            row_size = width * 3
            for row in range(height):
                ctypes.memmove(
                    ctypes.addressof(plane.contents) + row * stride.value,
                    pixels[row * row_size : (row + 1) * row_size],
                    row_size,
                )
            self._check(
                self.lib.heif_context_encode_image(
                    context, heif_image, encoder, None, ctypes.byref(handle)
                ),
                "encode AVIF image",
            )
            self._check(
                self.lib.heif_context_write_to_file(
                    context, str(destination).encode("utf-8")
                ),
                "write AVIF file",
            )
        finally:
            if handle:
                self.lib.heif_image_handle_release(handle)
            if heif_image:
                self.lib.heif_image_release(heif_image)
            if encoder:
                self.lib.heif_encoder_release(encoder)
            if context:
                self.lib.heif_context_free(context)


def resized(source: Image.Image, width: int) -> Image.Image:
    if source.width == width:
        return source.copy()
    height = round(source.height * width / source.width)
    return source.resize((width, height), Image.Resampling.LANCZOS)


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    avif = AvifEncoder()
    for stem, (filename, widths) in SOURCES.items():
        with Image.open(SOURCE_DIR / filename) as original:
            source = ImageOps.exif_transpose(original).convert("RGB")
            for width in widths:
                image = resized(source, width)
                webp_path = OUTPUT_DIR / f"{stem}-{width}.webp"
                avif_path = OUTPUT_DIR / f"{stem}-{width}.avif"
                image.save(webp_path, "WEBP", quality=88, method=6, exact=True)
                avif.save(image, avif_path)
                print(f"generated {webp_path.relative_to(ROOT)} and {avif_path.relative_to(ROOT)}")

    with Image.open(SOURCE_DIR / "logo.png") as original:
        logo_source = ImageOps.exif_transpose(original).convert("RGB")
        logo = ImageOps.fit(logo_source, (160, 160), Image.Resampling.LANCZOS, centering=(0.5, 0.5))
        for width in (80, 160):
            image = logo.resize((width, width), Image.Resampling.LANCZOS)
            image.save(OUTPUT_DIR / f"logo-{width}.webp", "WEBP", quality=90, method=6)
            avif.save(image, OUTPUT_DIR / f"logo-{width}.avif")
        for width in (192, 512):
            icon = ImageOps.fit(logo_source, (width, width), Image.Resampling.LANCZOS, centering=(0.5, 0.5))
            icon.save(ROOT / "public" / f"icon-{width}.png", "PNG", optimize=True)

    with Image.open(SOURCE_DIR / "hero-wedding.png") as original:
        social = ImageOps.fit(
            ImageOps.exif_transpose(original).convert("RGB"),
            (1200, 630),
            Image.Resampling.LANCZOS,
            centering=(0.62, 0.5),
        )
        social.save(ROOT / "public" / "og-image.jpg", "JPEG", quality=88, optimize=True, progressive=True)


if __name__ == "__main__":
    main()
