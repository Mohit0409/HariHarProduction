# Harihar Productions — Premium Website Audit

Audit date: 20 June 2026  
Scope: current one-page React/Firebase website, production build, source, assets, and responsive renders at 320, 375, 768, 1024, and 1440 px.  
Constraint: retain all existing content, workflows, functionality, and Firebase compatibility.

## Executive assessment

The site has a credible premium foundation: a strong dark/amber palette, an emotionally effective hero, clear WhatsApp conversion paths, transparent flagship pricing, a quote builder, responsive navigation, a referral flow, and consistent component styling. It is not yet an award-level photography experience because the visual proof is thin: five portfolio records reuse only four gallery images plus the hero, testimonials are anonymous, there is no studio/about narrative, and the portfolio behaves like service cards rather than editorial wedding stories.

The most urgent technical issue is imagery. The production folder is approximately 13 MB; six image assets account for about 11.8 MB. The 2.24 MB hero is preloaded, and all portfolio images are eager-loaded PNGs without responsive sources or dimensions. This is the dominant LCP/data-cost risk. The second tier is accessibility and SEO: modals lack dialog semantics/focus management, accordions lack state relationships, reduced-motion is not handled, no JSON-LD is present, and metadata/canonical/sitemap point to `hariharproductions.in` while the audited deployment is on `hariharproducti0n.web.app`.

Recommended order: optimize images and metadata first; strengthen real proof and portfolio storytelling second; then add restrained motion; finally add revenue experiments. Do not add GSAP and Lenis merely for effect—the existing Framer Motion dependency already covers most premium motion with less JavaScript and less integration risk.

## Phase 1 — scored audit

### Site-level scores

| Dimension | Score /10 | Evidence |
|---|---:|---|
| UI design | 7.4 | Cohesive dark luxury treatment and polished cards; repeated card patterns reduce editorial character. |
| UX | 7.0 | Clear CTAs and mobile booking; long one-page journey, duplicated choices, and modal accessibility gaps add friction. |
| Visual hierarchy | 7.8 | Excellent hero and section headings; referral, ads, package detail, and package cards compete for priority. |
| Typography | 7.7 | Playfair + Inter is appropriate and readable; small uppercase tracking and 10–12 px text are overused. |
| White space | 7.4 | Consistent 80/112 px section rhythm; mobile page becomes long and card-dense. |
| Mobile responsiveness | 7.6 | Strong 375 px hero and sticky actions; 320 px portfolio CTA has a fixed 380 px minimum width and can overflow. |
| Accessibility | 5.1 | Focus-visible styles and some labels exist; dialogs, accordion ARIA, focus trap, reduced motion, status/error announcement, and semantic labels need work. |
| Performance | 4.2 | Build is healthy, but 11.8 MB imagery, eager gallery loading, font CSS import, Firebase startup, and AdSense placeholder script are costly. |
| SEO | 4.8 | Title, description, OG, canonical, robots, and sitemap exist; no schema, domain mismatch risk, hash sitemap entries, weak image alt, and no crawlable project pages. |
| Branding consistency | 6.9 | Palette and voice are consistent; low-resolution logo presentation, generic proof, and mixed AdSense/referral messaging dilute luxury. |
| CTA placement | 8.3 | Hero, navbar, cards, mobile bar, WhatsApp, packages, and contact all convert; too many simultaneous CTAs can feel sales-heavy. |
| User journey | 6.8 | Discover → proof → package → enquiry exists; About/trust/story and portfolio depth are missing before price. |
| Loading speed | 4.0 | Hero alone is 2.24 MB; full asset payload is unsuitable for typical Indian mobile connections. |
| Animations | 6.8 | Consistent reveal/counter/hover system; no reduced-motion fallback, some repetitive movement, limited photographic transitions. |
| Image optimization | 2.2 | PNG photographic assets, no `srcset`, no explicit dimensions, no lazy loading on portfolio images. |
| Portfolio presentation | 5.6 | Filters and preview modal are useful; too few unique images and no full client-story/album experience. |

### Section/page scores

This is a single-page application, so “every page” maps to its major sections and modal flows.

| Surface | UI | UX | Conversion | Main gap |
|---|---:|---:|---:|---|
| Navigation | 8.0 | 7.7 | 8.2 | No About/Stories link; mobile menu focus is not contained. |
| Hero | 8.4 | 8.1 | 8.7 | Heavy PNG and unverified numeric claims; image crop needs art direction at 320 px. |
| Services | 7.3 | 7.2 | 6.7 | Icon-card grid is generic and contains no photographic proof. |
| Complete package | 7.6 | 7.0 | 8.2 | Duplicates packages section; dense list and price arrive before enough proof. |
| Portfolio/gallery | 6.2 | 6.4 | 6.8 | Five entries, repeated assets, Google Drive exit, no captions/stories or swipe/lightbox navigation. |
| Packages/quote | 7.4 | 7.5 | 8.3 | Scrollable feature list hides value; custom price is explicitly an estimate but should be clearer. |
| Process | 7.3 | 7.3 | 6.7 | Good reassurance, but delivery timings and milestones are vague. |
| Referral | 6.6 | 6.7 | 7.0 | Strong revenue feature but visually shifts brand from luxury studio to promotion-led. |
| Testimonials | 5.8 | 5.7 | 5.9 | Generic, anonymous reviews have low trust value. |
| FAQ | 7.0 | 6.6 | 6.3 | Useful answers; missing ARIA state and stronger objection handling. |
| Contact/map | 7.4 | 7.3 | 8.0 | Form awaits Firestore before opening WhatsApp; no failure/status feedback. |
| Footer | 6.9 | 7.0 | 6.4 | Missing service-area links, review proof, policy links, and Business Profile link. |
| Booking modal | 7.5 | 7.0 | 8.1 | Good preview, but no dialog/focus semantics and no consent/privacy note. |
| Quote builder | 7.6 | 7.1 | 8.0 | Useful differentiator; large Firebase/motion code is loaded before the user opens it. |

### Issue classification

#### Critical

| Issue | Priority | Effort |
|---|---|---:|
| Convert photography PNGs to responsive AVIF/WebP; hero target ≤250 KB, gallery thumbnails ≤120 KB each. | High | 4–6 h |
| Correct canonical/OG/sitemap domain to the actual primary domain and redirect every alternate Firebase/custom host to it. | High | 1–2 h + DNS |
| Remove the placeholder AdSense script/units until real IDs are configured; luxury portfolio ads should be reconsidered. | High | 30–60 min |
| Add accessible modal semantics, focus trap/restore, Escape handling, body lock, labels, and live error/status regions. | High | 5–8 h |

#### Major

| Issue | Priority | Effort |
|---|---|---:|
| Expand portfolio with real, unique work and editorial project stories; retain all five current entries. | High | 1–3 d content + 1–2 d dev |
| Replace anonymous testimonials with permissioned names, event/date, portrait, and Google review links. | High | 0.5–1 d content/dev |
| Add PhotographyBusiness/LocalBusiness, Service, FAQPage, Breadcrumb, and WebSite JSON-LD. | High | 3–5 h |
| Add an About/studio trust section using existing identity, team/process facts, location, and authentic behind-the-scenes imagery. | High | 4–8 h + assets |
| Lazy-load portfolio/media, defer map until near viewport, and lazy-load Firebase features where practical. | High | 5–8 h |
| Add `prefers-reduced-motion`; pause decorative loops and remove transforms for affected users. | High | 2–3 h |
| Replace hash-only sitemap URLs with real canonical routes when featured wedding pages are added. | Medium | 4–8 h |

#### Minor

| Issue | Priority | Effort |
|---|---|---:|
| Change navbar image alt from “logo” to empty alt because the adjacent brand text already names the link. | Medium | 10 min |
| Replace “Pg Albums” with “40-page albums” or verified “40-sheet albums.” | Medium | 10 min |
| Give FAQ controls `aria-expanded` and `aria-controls`; add stable panel IDs. | Medium | 30–60 min |
| Use real labels instead of visual `<span>` labels in modal forms. | Medium | 1–2 h |
| Add minimum event date and clear optional/required indicators consistently. | Medium | 30–60 min |
| Validate or soften “500+ events,” “4K video,” “total satisfaction guaranteed,” and “on time” claims. | Medium | Content review |

#### Quick wins

| Win | Priority | Effort |
|---|---|---:|
| Remove `min-w-[380px]` from the portfolio link; use `w-full max-w-sm sm:w-auto`. | High | 10 min |
| Add `loading="lazy"`, `decoding="async"`, width, and height to non-hero images. | High | 30–60 min |
| Self-host subsetted WOFF2 fonts or load them via `<link>` instead of CSS `@import`. | High | 1–2 h |
| Add `aria-current="page"`/`location` to active navigation items. | Low | 20 min |
| Add a visible “Read Google Reviews” trust CTA near testimonials/contact. | High | 30–60 min |
| Change generic image alt text to useful scene/context descriptions supplied by the photographer. | Medium | 1–2 h |
| Add `scroll-margin-top` to anchored sections so headings clear the fixed header. | Medium | 15 min |

## Phase 2 — implementation-ready design improvements

| Area | Current problem | Why it matters | Best solution without changing workflow/content | Expected impact | Priority / time |
|---|---|---|---|---|---|
| Hero | Strong but image-heavy; numbers and location pill compete with headline; mobile crop is tight. | LCP and first-impression credibility determine whether visitors continue. | Use `<picture>` with 320/640/960/1440 AVIF/WebP art-directed crops; retain headline and CTAs; reduce stats contrast, add one real trust line such as Google rating only if verified. | Faster first view, clearer emotional focus, more CTA clicks. | High / 4–6 h |
| Navigation | Useful links omit About/Stories; desktop CTA and referral link create competing accents. | Users need trust/proof before price; premium navigation should feel calm. | Keep all links; group Work/Stories, Services, Packages, About, Contact; demote referral to utility/footer; preserve Book Now as the single filled CTA. | Better journey and stronger premium perception. | Medium / 2–4 h |
| Services | Six near-identical icon cards feel template-driven. | Photography is sold through evidence, not feature icons. | Keep every service text; pair cards with one editorial image strip or alternating service image, add “View related work” deep links. | Higher portfolio discovery and perceived craft. | Medium / 4–6 h |
| Portfolio | Five records reuse assets; Drive CTA exits the branded experience; no keyboard/swipe navigation. | This is the primary purchase proof and currently the weakest premium surface. | Keep Drive link as secondary; lead with 3–6 featured wedding stories, mixed portrait/landscape masonry, meaningful captions, next/previous/swipe lightbox, and image count. | Largest trust and enquiry lift. | High / 1–2 d dev + content |
| Gallery | Fixed 260/300 px tiles crop work uniformly. | Wedding images need varied rhythm and composition. | Preserve filters; use aspect-ratio metadata, editorial masonry, blur-up placeholders, `srcset`, and fullscreen zoom. | More time-on-gallery and stronger artistic identity. | High / 1 d |
| About | No dedicated studio/team story exists. | Couples buy people and reliability, not only deliverables. | Add a section after Services using existing claims: Neemuch base, approach, team, equipment, process, years/events only when verified; include an authentic team/BTS portrait. | Trust, differentiation, and local relevance. | High / 4–8 h + photo |
| Testimonials | Copy is anonymous and broad. | Unverifiable social proof can reduce trust. | Retain current quotes, then enrich them with consented name/couple, event, date, image, Google badge/link, and optional 15–30 sec video. | Stronger reassurance near pricing. | High / 3–5 h + approvals |
| Contact | Good channels, but form submission waits on Firestore and gives little status feedback. | A slow or failed database request can block the core WhatsApp conversion. | Open WhatsApp synchronously after validation; persist lead best-effort in parallel; add pending/success/error status and privacy note; retain every field. | Fewer lost enquiries. | High / 2–4 h |
| Footer | Functional but thin for local SEO/trust. | Footer can reinforce service areas, legitimacy, reviews, and policies. | Keep all content; add service-area links, Google Business Profile/reviews, business hours, privacy policy, terms, and primary-domain link. | Better crawlability and reassurance. | Medium / 2–4 h |
| Booking flow | Multiple entry points are good, but modal lacks accessibility and asks details before showing response expectations. | Friction and uncertainty reduce completion. | Retain fields/WhatsApp; add “takes 30 seconds,” expected response time, progress state, proper dialog/focus handling, date constraints, and consent copy. | More completed requests and fewer invalid leads. | High / 4–6 h |

## Phase 3 — premium motion system

Rule: use Framer Motion + CSS + Intersection Observer first. Add GSAP only for a complex pinned editorial gallery or before/after sequence. Lenis should be optional, dynamically imported, disabled for reduced motion, and avoided if native scrolling already feels good.

| Animation | Purpose | Trigger | Duration | Performance impact / implementation |
|---|---|---|---:|---|
| Hero image reveal | Create a cinematic opening and conceal image decode. | First load after image decode. | 0.9–1.2 s | Low: CSS clip-path/opacity on one layer; no filter animation. |
| Text reveal | Establish hierarchy without making users wait. | Initial hero render. | 0.55–0.8 s, 60 ms stagger | Low: Framer opacity/translateY only. |
| Parallax | Add depth to hero/editorial images. | Scroll, desktop only. | Continuous, eased | Medium: transform only, clamp to 3–5%; disable on touch/reduced motion. |
| Mouse follow | Add subtle luxury interaction around portfolio cursor. | Pointer enters gallery, fine pointers only. | 120–180 ms smoothing | Low–medium: one `requestAnimationFrame`; never per-card React state. |
| Floating particles | Suggest dust/bokeh in hero. | Hero visible. | 8–14 s loops | Low if 6–10 CSS pseudo-elements; avoid canvas and blur-heavy layers. |
| Camera flash | Reinforce photography when opening a story. | Portfolio item click. | 120 ms flash + 220 ms fade | Low: one fixed opacity layer; respect reduced motion. |
| Light leaks | Create transitions between selected editorial sections. | Section enters viewport. | 0.8–1.1 s | Medium: compressed transparent WebP overlay; opacity/translate only. |
| Gallery hover | Reveal title/caption and image depth. | Hover/focus. | 280–450 ms | Low: transform/opacity; duplicate behavior on keyboard focus. |
| Photo zoom | Let users inspect craft. | Lightbox double-click/pinch/control. | 250–350 ms | Medium: transform only; cap image resolution and memory. |
| Before/after | Demonstrate editing value. | Drag/keyboard slider in view. | Direct manipulation; 200 ms reset | Low: CSS clipping with one shared image pair; accessible range input. |
| Infinite horizontal gallery | Show breadth without a huge initial grid. | In-view autoplay; drag interaction. | 30–45 s loop | Medium: CSS transform; pause on hover/focus/offscreen; duplicate only visible assets. |
| Counter | Support verified scale claims. | 50% visible. | 1.2–1.6 s | Low; existing hook is adequate, but show final values for reduced motion. |
| Fade-in sections | Improve scanning rhythm. | 10–20% intersection. | 0.45–0.7 s | Low; use the existing shared component and reduce repetition. |
| Button micro-interactions | Confirm clickability. | Hover/focus/press. | 120–220 ms | Very low: 1–2 px translate, shadow/contrast; avoid continuous pulse except WhatsApp. |
| Page/story transition | Preserve continuity into featured wedding routes. | Route change. | 350–500 ms | Low–medium: shared image transition; no full-page blur. |
| Loading animation | Brand the brief wait only when needed. | Navigation exceeds 300 ms. | Max 1.5 s visible | Low: logo line/monogram; never delay content to show it. |
| Image lazy reveal | Avoid pop-in while loading optimized media. | Image decode near viewport. | 300–450 ms | Low: LQIP background + opacity; remove blur after decode. |

Motion budget: no more than two simultaneous decorative effects in the hero; animation chunk target ≤45 KB gzip (current Framer chunk is ~43.8 KB gzip); no scroll listeners that set React state every frame; test at 4× CPU slowdown.

## Phase 4 — photography experience

| Feature | Recommendation | Priority | Effort |
|---|---|---|---:|
| Luxury wedding portfolio | Create crawlable featured-wedding stories with 20–35 curated frames, vendors, venue, couple-approved narrative, and enquiry CTA. | High | 2–4 d + curation |
| Cinematic reels | Add poster-first muted reel cards; load video only on click/in-view. | High | 1–2 d |
| Instagram feed | Use a curated, cached feed or manually managed latest posts; never block rendering on Instagram. | Medium | 1 d |
| Video background | Use only a 6–10 s, ≤2.5 MB muted WebM/MP4 desktop hero alternative with static mobile/poster fallback. | Low | 1 d + edit |
| Client stories | Add narrative, event details, challenge/approach, and testimonial to featured weddings. | High | 1–2 d/template |
| Featured weddings | Surface three flagship projects before packages. | High | 4–8 h after story template |
| Before/after edits | Add 2–3 consented RAW-to-final examples with accessible slider. | Medium | 4–6 h |
| Behind the scenes | Add team-at-work carousel near About to prove professionalism. | High | 3–5 h + assets |
| Drone footage | Add one lightweight showreel section, permission/location caveat included. | Medium | 4–6 h + edit |
| Awards | Add only verifiable awards/publications; link to source. Never use decorative fake badges. | Low | 1–2 h |
| Equipment showcase | Keep secondary and outcome-led: low-light, audio redundancy, backup bodies, drone compliance. | Low | 3–5 h |
| Delivery process | Expand Plan/Shoot/Deliver with previews, gallery, revision, film, and album milestones. | High | 3–5 h |
| Wedding timeline | Interactive sample timeline with coverage touchpoints; use as planning aid, not a workflow change. | Medium | 5–8 h |
| FAQ | Add booking advance, cancellation/reschedule, backup, travel, data retention, music licensing, RAW files, and weather. | High | 2–3 h |
| Interactive albums | Add page-turn preview only after core performance work; use static thumbnails before interaction. | Low | 1–2 d |
| Premium testimonials | Combine portrait/video, full name, wedding/venue, review source, and verified date. | High | 4–8 h + content |

## Phase 5 — conversion optimization

Estimated lifts are directional ranges for A/B-test planning, not guarantees. They assume qualified local traffic and measure enquiry completion, not just clicks.

| Feature | Current state / recommendation | Expected relative enquiry lift | Priority | Effort |
|---|---|---:|---|---:|
| Sticky WhatsApp | Already present; keep one floating button, suppress pulse after first interaction, add source-specific prefill. | 3–8% | High | 1–2 h |
| Floating Call | Mobile sticky Call already exists; show during business hours and label “Call studio.” | 1–4% | Medium | 1–2 h |
| Instant Quote | Existing quote builder is strong; clarify estimate/taxes/travel and persist selected items through booking. | 5–12% | High | 3–5 h |
| Package calculator | Existing itemized builder covers this; add day count, location/travel note, and “recommended” presets without changing final confirmation. | 3–8% | Medium | 5–8 h |
| Availability checker | Replace generic message with date-first lightweight check; mark status “request sent,” not real-time availability unless calendar is integrated. | 5–10% | High | 4–8 h |
| Book consultation | Reframe Book Now as “Book a 15-minute consultation” option while keeping booking request; offer phone/WhatsApp time slots. | 3–7% | Medium | 4–6 h |
| Lead capture popup | Use only after 45–60 s or 60% scroll, once per 14 days; offer checklist, not a generic discount. | 1–5% | Low | 3–5 h |
| Exit intent popup | Desktop only; “Save the wedding checklist / continue on WhatsApp.” Never show after conversion. | 1–3% | Low | 2–4 h |
| Referral system | Already built; move primary promotion lower in the funnel and add referral status/terms. | 2–6% referral bookings | Medium | 4–8 h |
| Google review CTA | Add near verified testimonials and post-enquiry thank-you; link directly to review profile. | 2–5% trust-assisted lift | High | 1–2 h |
| Portfolio download | Offer a compressed curated lookbook after viewing work; gate only optionally. | 1–4% | Low | 3–5 h + PDF |
| Free checklist PDF | High-intent lead magnet: “Neemuch Wedding Photography Checklist,” delivered instantly via WhatsApp/email. | 4–10% lead capture | Medium | 1 d + content |

Primary funnel measurement: `hero_cta → booking_opened → valid_details → whatsapp_opened → confirmed_lead`. Track source, device, event type, and package; do not count WhatsApp opens as confirmed bookings.

## Phase 6 — performance

### Observed build facts

- Production output: ~13 MB.
- Image payload: ~11.8 MB across five photographic PNGs and one oversized JPEG logo.
- Hero: 1536×1024 PNG, ~2.24 MB, preloaded and therefore the likely LCP resource.
- Gallery assets: ~2.09–2.62 MB each and eagerly loaded.
- JavaScript: app ~18.5 KB gzip, Framer ~43.8 KB, React ~60.9 KB, Firebase ~75.7 KB, plus runtime; approximately 199 KB gzip total.
- CSS: ~9.2 KB gzip.
- No explicit image width/height or responsive source sets.
- Map is lazy; this is good.
- Placeholder AdSense is loaded globally and two ad slots mount despite invalid IDs.

Live field/lab Core Web Vitals could not be reliably measured from the audit environment because the public Firebase hostname did not resolve there; do not invent numbers. Add Search Console/CrUX and run Lighthouse on the deployed primary domain after the fixes. Targets: LCP ≤2.5 s at p75, CLS ≤0.1, INP ≤200 ms, initial transfer ≤1.2 MB on mobile.

### Exact fixes

| Area | Exact implementation | Priority / effort |
|---|---|---|
| LCP | Export 480/768/1200/1600 width AVIF/WebP hero crops; `<picture>` with `srcset`, `sizes="100vw"`, explicit width/height, `fetchpriority="high"`, `decoding="async"`; preload only the chosen modern fallback. | High / 3–5 h |
| CLS | Add intrinsic `width`/`height` or `aspect-ratio` to every image, reel poster, ad placeholder, embed, and dynamic gallery card. Keep reserved modal/media space. | High / 2–3 h |
| Gallery loading | Generate thumbnails and full-size variants; thumbnails `loading="lazy"`; fetch full image only when preview opens; prefetch adjacent image after idle. | High / 4–6 h |
| Logo | Crop transparent/usable square source and export 80/160 px WebP/PNG; current 1920×1200 JPEG costs ~351 KB for a 40 px circle. | High / 30–60 min |
| Unused JS | Dynamically import Firebase Firestore and quote/booking modal code on first intent; consider Firebase Analytics after consent/idle. Inspect with Rollup visualizer. | Medium / 5–8 h |
| Motion JS | Keep Framer because it is used widely; do not add GSAP globally. Lazy-load GSAP only on story pages if required. | High / architectural |
| Unused CSS | Tailwind output is only ~9.2 KB gzip, so this is not a major bottleneck. Continue content scanning and avoid runtime class generation. | Low / 1 h audit |
| Fonts | Self-host subsetted Playfair/Inter WOFF2, preload only hero weights, use `font-display: swap`; remove CSS `@import`. | High / 2–3 h |
| Compression | Firebase Hosting serves Brotli/gzip for text; verify `content-encoding: br`. Images must be encoded, not gzip-compressed. | Medium / 1 h verify |
| Caching | Add Firebase headers: hashed `/assets/**` `public,max-age=31536000,immutable`; HTML `no-cache`; static portfolio media use versioned names. | High / 1–2 h |
| Code splitting | Split `PortfolioModal`, `QuoteModal`, `BookingModal`, referral form, and Firebase writes by interaction/section. Keep hero/nav synchronous. | Medium / 5–8 h |
| Third parties | Remove placeholder AdSense; defer map until consent/interaction if privacy requires; cache curated Instagram data server-side. | High / 1–3 h |
| Long tasks | Avoid Lenis + Framer + GSAP scroll work together; use passive listeners and Intersection Observer; profile low-end Android. | High / ongoing |

## Phase 7 — SEO

| Audit item | Finding | Fix | Priority / effort |
|---|---|---|---|
| Title/description | Present and locally relevant. | Keep title ~50–60 chars and description ~150–160; write unique metadata for future story/service routes. | Medium / 1 h |
| Canonical | Points to custom domain, while supplied deployment is Firebase. | Choose one primary host; verify it resolves/serves site; 301 all alternates and use that host everywhere. | High / 1–2 h + DNS |
| Open Graph | Present but image URL follows custom domain and uses heavy hero. | Create dedicated 1200×630 WebP/JPEG ≤300 KB, add image width/height/alt and `og:site_name`. | High / 1–2 h |
| Structured data | None found. | Add JSON-LD `PhotographyBusiness` (or LocalBusiness), `Service`, `FAQPage`, `WebSite`; include only verified address, geo, hours, sameAs, telephone, priceRange, and reviews. | High / 3–5 h |
| Image alt | Present but generic/title-only. | Write concise scene-specific alt where informative; empty alt for decorative images and repeated logo. | Medium / 1–2 h |
| Heading hierarchy | One H1 and reusable H2/H3 structure are broadly sound. | Ensure modal titles are associated headings and future story pages use one H1 each. | Low / 1 h |
| Internal linking | Mostly hash navigation. | Add crawlable `/wedding-photography-neemuch`, `/pre-wedding-shoot-neemuch`, `/films`, and `/stories/...` routes when content exists; keep SPA compatibility via Firebase rewrite. | High / 1–3 d |
| Sitemap | Includes hash fragments, which do not create distinct indexable documents. | List only canonical document URLs; remove hash entries; automate `lastmod` from real content updates. | High / 1 h |
| Local SEO | Neemuch/address/phone are present. | Link exact Google Business Profile; maintain matching NAP; add service-area copy for Mandsaur, Ratlam, Chittorgarh/Udaipur only if genuinely served. | High / 2–4 h |
| Google Business | No direct profile/review integration is evident. | Add map/profile/reviews links with UTM tags; embed reviews only via compliant source/API and cache them. | High / 2–5 h |
| Keywords | Core Neemuch wedding terms exist; meta keywords add no ranking value. | Remove reliance on `meta keywords`; build natural service pages around intent and proof. | Medium / content |

Recommended keyword clusters, used naturally rather than stuffed:

- wedding photographer in Neemuch; wedding photography Neemuch;
- wedding videographer Neemuch; cinematic wedding film Neemuch;
- pre-wedding shoot Neemuch; pre-wedding photographer Neemuch;
- candid wedding photography Madhya Pradesh;
- drone wedding videography Neemuch;
- birthday/event photographer Neemuch;
- destination wedding photography in Madhya Pradesh/Rajasthan only if truly offered.

## Phase 8 — mobile experience

### Cross-device findings

- Touch targets are generally good: navbar button 40 px, primary actions around 48–56 px, sticky mobile bar is easy to reach.
- The sticky bar and floating WhatsApp compete in the lower-right visual zone; keep both but offset and stop the pulse once engaged.
- Forms correctly force 16 px on mobile, preventing iOS zoom.
- The hero is clear at 375 px, but at 320 px the image, headline, two CTAs, stats, floating WhatsApp, and sticky bar create a very dense first viewport.
- Hover-only portfolio motion has no equivalent content loss, which is good; focus styles must mirror hover treatment.
- The portfolio Drive CTA has `min-width: 380px`, a concrete 320/375 overflow risk.

| Width | Recommendation | Priority / effort |
|---|---|---|
| 320 px | Remove fixed CTA minimum; reduce hero pill padding/type slightly; use `clamp()` headline; keep 16–20 px gutters; stack modal two-column controls; ensure no content sits under sticky bar. | High / 2–3 h |
| 375 px | Current hero works well; reduce stat label tracking, ensure 44 px filters, add horizontal filter scroll only if labels wrap awkwardly. | Medium / 1–2 h |
| 768 px | Current breakpoint switches to desktop nav exactly at `md`; test long labels and referral collision. Consider keeping compact nav until 900–960 px. Use 2-column services/gallery with balanced aspect ratios. | Medium / 2–3 h |
| 1024 px | Hero text/image split works; constrain line length; prevent nav/Instagram/Book Now crowding; show portfolio as 3-column editorial grid if 4 columns make captions cramped. | Medium / 2–3 h |

Mobile forms: add `enterKeyHint`, date minimum, proper `<label for>`, `aria-invalid`, associated errors, and a sticky modal submit only if it does not cover fields. Test keyboard-open state, landscape orientation, safe-area insets, and Android back button.

## Phase 9 — branding

| Element | Evaluation | Preservation-first improvement | Priority / effort |
|---|---|---|---|
| Logo | Distinctive but source is a 1920×1200 JPEG squeezed into a circle; detail is illegible at 40 px. | Keep the mark; commission/export a clean square master, small-size monogram, SVG wordmark if available, and favicon variants. | High / 2–6 h + design source |
| Fonts | Playfair/Inter gives an accessible luxury signal, though it is common. | Keep the pairing; tighten weight usage to 3–4 files and establish a fluid type scale. | Medium / 2–3 h |
| Colors | Black/stone/amber is coherent and wedding-appropriate. | Preserve it; define tokens and use amber only for hierarchy/CTA, emerald only for WhatsApp/referral status. | Medium / 2 h |
| Photography style | Warm cinematic grade is consistent in the limited set. | Create a curation rule: skin-tone fidelity, one color grade per story, rhythm of wide/medium/detail/emotion, no repeated hero image in portfolio. | High / curation |
| Consistency | Components are consistent but repeated rounded cards/pills feel product-template-like. | Retain components; introduce editorial full-bleed layouts, asymmetric grids, captions, and quieter borders in proof sections. | Medium / 1–2 d |
| Premium feel | Strong hero; diluted by placeholder ads, Drive-first portfolio, generic reviews, emoji-led referral copy, and many equal-weight CTAs. | Remove placeholders, make proof primary, use refined iconography/copy, and reserve promotional styling for lower funnel. | High / 1 d |
| Trust signals | Address, phone, package, process and FAQs help; verified third-party proof is absent. | Add verified Google rating/reviews, real client identities with permission, team image, backup/process assurances, GST/business details only if applicable. | High / 0.5–1 d + collection |

## Phase 10 — future roadmap

### Version 1.1 — quick fixes (approximately 2–4 working days)

1. **High:** optimize and responsively serve all images; fix logo asset; lazy-load gallery.
2. **High:** remove placeholder AdSense and correct primary-domain canonical/OG/robots/sitemap.
3. **High:** fix 320 px portfolio CTA overflow and anchored-section offsets.
4. **High:** add cache headers, font self-hosting, image dimensions, and LQIP placeholders.
5. **High:** add JSON-LD and Google Business/review links.
6. **High:** repair modal/accordion/form accessibility and reduced-motion support.
7. **Medium:** make Firestore lead capture non-blocking for WhatsApp conversion.

Acceptance targets: ≤1.2 MB initial mobile transfer, hero ≤250 KB, no horizontal overflow at 320 px, keyboard-complete booking flow, valid schema, single canonical host.

### Version 1.2 — motion refinement (approximately 3–5 working days)

1. **High:** image-decode hero reveal, staggered typography, and lazy image reveal.
2. **Medium:** editorial gallery hover/focus, lightbox transition, and optional camera-flash micro-transition.
3. **Medium:** subtle desktop parallax and pointer-follow treatment.
4. **Medium:** pause offscreen marquees/loops and implement global reduced-motion policy.
5. **Low:** one light-leak transition on a featured story; avoid adding global GSAP/Lenis.

Acceptance targets: no measurable CLS regression, no long animation tasks >50 ms on target Android, animation chunk stays near current size, full reduced-motion parity.

### Version 2.0 — premium experience (approximately 2–4 weeks including content)

1. **High:** About/team/BTS section and three crawlable featured wedding stories.
2. **High:** 30–60 unique optimized portfolio assets with editorial curation.
3. **High:** real Google/client testimonials and delivery-process details.
4. **High:** cinematic reel gallery with poster-first loading.
5. **Medium:** before/after edits, wedding timeline, expanded FAQs, and curated Instagram strip.
6. **Low:** interactive album preview after performance validation.

Acceptance targets: users can understand style, people, process, proof, and package before enquiry; each story is indexable and remains performant.

### Version 3.0 — revenue features (approximately 2–4 weeks, experiment-led)

1. **High:** date-first availability request and consultation scheduling.
2. **High:** enhanced quote/package calculator with analytics funnel and lead-state reporting.
3. **Medium:** wedding checklist lead magnet and lightweight CRM follow-up.
4. **Medium:** referral status/terms and source attribution.
5. **Medium:** Google review acquisition flow after delivered projects.
6. **Low:** restrained exit-intent/long-scroll lead capture tests.

Acceptance targets: measure qualified leads and confirmed bookings by source; A/B test one intervention at a time; preserve WhatsApp as the core business workflow.

## Recommended first sprint

The highest-return first sprint is: image conversion/responsive delivery, primary-domain and schema corrections, placeholder AdSense removal, accessibility fixes, and non-blocking WhatsApp submission. This improves speed, discoverability, trust, and conversion without changing a single business workflow or removing any real content.
