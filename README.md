# Harihar Productions Website

---

## ⚡ First Time Setup (Run Once)

Open terminal, go to the project folder:

```bash
cd ~/Documents/MyProjects/harihar-productions
```

> ⚠️ Make sure you're in the **root folder** (not inside `public/` or `src/`)

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🔧 Permission Error Fix

If you see this error:
```
EACCES: permission denied, rmdir node_modules/.vite/deps
```

Run this ONE command to fix it:

```bash
sudo rm -rf node_modules/.vite && npm run dev
```

If you still get errors, do a full clean reinstall:

```bash
rm -rf node_modules
npm install
npm run dev
```

---

## 🚀 Deploy to Firebase

Build for production:

```bash
npm run build
```

Deploy:

```bash
firebase deploy
```

---

## 📁 Project Structure

```
harihar-productions/
├── public/
│   └── assets/        ← Images (hero, gallery, logo)
├── src/
│   ├── App.jsx        ← All components & logic
│   ├── main.jsx       ← React entry point
│   └── index.css      ← Global styles & animations
├── index.html
├── vite.config.js
├── package.json
└── firebase.json
```

---

## ✏️ Quick Edits

| What to change | Where in App.jsx |
|---|---|
| Phone / WhatsApp number | `const PHONE = '917067765863'` |
| Email address | `const EMAIL = '...'` |
| Service prices | `QUOTE_SERVICES` array |
| Portfolio images | Replace files in `public/assets/` |
| Package price (₹1,30,000) | `PACKAGES` array → Wedding Complete |

---

## 🆘 Common Issues

| Error | Fix |
|---|---|
| `EACCES permission denied .vite` | `sudo rm -rf node_modules/.vite && npm run dev` |
| `npm run dev` not found | Make sure you're in the project root, not `public/` |
| Blank page on Firebase | Run `npm run build` first, then `firebase deploy` |
| Port 5173 already in use | `npm run dev -- --port 3000` |
