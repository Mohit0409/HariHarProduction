# Harihar Productions — Money Earning & Analytics Setup Guide

## What Was Added

| Feature | What it does | Earns money? |
|---|---|---|
| **Firebase Analytics** | Tracks every button click, booking, WhatsApp tap, portfolio view | Indirectly (understand what converts) |
| **Firestore Lead Capture** | Saves every booking enquiry & referral to your Firebase database | Yes — never lose a lead |
| **Google AdSense Banners** | Displays ads on your website, you earn per click/view | Yes — passive ad income |
| **Refer & Earn Section** | Clients refer friends, earn ₹500 when friend books | Yes — more bookings |
| **Custom Quote Builder** | Clients pick services, see total, send to WhatsApp | Yes — higher-value bookings |

---

## Step 1 — Firebase Setup (Free, 15 minutes)

1. Go to **https://console.firebase.google.com**
2. Click **Add project** → name it `hariharproductions`
3. Enable **Google Analytics** when prompted (select or create a GA4 account)
4. Click **Project Settings** (gear icon) → **Your apps** → **Add app** → Web (`</>`)
5. Register app → copy the `firebaseConfig` object
6. Copy `.env.example` to `.env` and paste each value:

```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=hariharproductions.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=hariharproductions
VITE_FIREBASE_STORAGE_BUCKET=hariharproductions.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

7. In Firebase Console → **Firestore Database** → **Create database** → Start in **production mode**
8. Go to **Rules** tab → paste contents of `firestore.rules` → Publish

---

## Step 2 — Enable Firebase Analytics (Free)

Analytics is already wired in `src/firebase/firebase.js`. Once you add `VITE_FIREBASE_MEASUREMENT_ID`:

- Every page load, button click, booking form open, WhatsApp tap, portfolio view is tracked automatically
- View reports: Firebase Console → **Analytics** → **Dashboard**

### Events being tracked automatically:

| Event name | Triggered when |
|---|---|
| `booking_opened` | User opens the booking modal |
| `booking_submitted` | User sends booking request to WhatsApp |
| `whatsapp_click` | Any WhatsApp button is tapped |
| `portfolio_view` | User opens a portfolio preview |
| `package_clicked` | User clicks on a package |
| `contact_form_submit` | User submits the contact form |
| `quote_requested` | User opens the custom quote builder |
| `referral_shared` | User submits a referral |
| `instagram_clicked` | User taps Instagram link |

---

## Step 3 — View Leads in Firestore (Free)

Every booking enquiry and referral is saved automatically. To view them:

1. Firebase Console → **Firestore Database**
2. You'll see two collections:
   - `enquiry_leads` — booking requests from website visitors
   - `referral_leads` — referrals submitted via the Refer & Earn form

Each document contains: name, phone, event type, date, location, message, and timestamp.

---

## Step 4 — Google AdSense Setup (Earn ₹500–₹5,000/month from ads)

AdSense pays you money every time someone views or clicks the ads on your website.

### Apply for AdSense:
1. Go to **https://adsense.google.com** → Sign in with your Google account
2. Click **Get started** → enter your website URL (e.g. `https://hariharproductions.in`)
3. Google reviews your site (takes 1–4 weeks). Requirements:
   - Site must be live and accessible
   - Must have original content (yours already does ✅)
   - Must have Privacy Policy page (add one — free generator at https://www.privacypolicygenerator.info)

### After approval:
1. In AdSense → **My ads** → **Create new ad unit** → **Display ads**
2. Copy the **data-ad-slot** value (looks like `1234567890`)
3. Add your publisher ID to `VITE_ADSENSE_CLIENT` in `.env`
4. Add the two ad unit IDs to `VITE_ADSENSE_PORTFOLIO_SLOT` and `VITE_ADSENSE_PACKAGES_SLOT`
5. Ads stay disabled automatically until all required values are valid.

### Expected earnings:
- 500 visitors/month → ₹300–₹800/month
- 2,000 visitors/month → ₹1,500–₹4,000/month
- More traffic = more income. Share your website on Instagram & WhatsApp.

---

## Step 5 — Refer & Earn Program

The Refer & Earn section is already live on your website at `#refer`.

- When a client submits a referral, it's saved in Firestore under `referral_leads`
- You can see who referred whom in Firebase Console
- When the referred friend books and pays advance, manually transfer ₹500 via UPI

**To promote it:** After completing any event, send this message to the client on WhatsApp:

> "Thank you for choosing Harihar Productions! 🙏 Did you know you can earn ₹500 by referring a friend? Visit our website and fill the Refer & Earn form. Your ₹500 is credited when they book! 📲"

---

## Step 6 — Deploy Updates

```bash
npm install
npm run build
firebase deploy
```

---

## Summary Checklist

- [ ] Created Firebase project and filled `.env`
- [ ] Enabled Firestore database with security rules
- [ ] Analytics tracking live (check Firebase → Analytics)
- [ ] Applied for Google AdSense
- [ ] After AdSense approval: updated Publisher ID and ad slot IDs
- [ ] Shared Refer & Earn link with past clients on WhatsApp

---

*Need help? Share error messages and we can troubleshoot.*
