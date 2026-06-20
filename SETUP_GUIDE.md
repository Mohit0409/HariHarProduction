# Harihar Productions - Complete Setup Guide

## 🚀 Quick Start (First Time Setup)

### 1. Install Dependencies
```bash
cd ~/Documents/MyProjects/hariharproductions
npm install
```

### 2. Configure Firebase

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_actual_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Get Firebase credentials:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (or create new one)
3. Go to Project Settings → Your Apps → SDK setup
4. Copy the config values

### 3. Setup Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create Database**
3. Start in **Production mode**
4. Deploy the security rules from `firestore.rules`:

```bash
firebase deploy --only firestore:rules
```

### 4. Configure Google AdSense (Optional - for monetization)

1. Sign up at [Google AdSense](https://adsense.google.com)
2. Get your AdSense Publisher ID and create two display ad units.
3. Add `VITE_ADSENSE_CLIENT`, `VITE_ADSENSE_PORTFOLIO_SLOT`, and `VITE_ADSENSE_PACKAGES_SLOT` to `.env`.
4. Ads stay disabled automatically until all required values are valid.

### 5. Start Development Server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 5173 |
| `npm run build` | Build for production (output in `dist/`) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Check code quality with ESLint |
| `npm run lint:fix` | Auto-fix linting issues |
| `npm run clean` | Remove build cache and dist folder |
| `npm run fresh` | Clean install and start dev server |

---

## 🌐 Deployment to Firebase Hosting

### First Time Setup

```bash
# Install Firebase CLI globally
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in project (already done, skip if .firebaserc exists)
firebase init hosting
```

### Deploy to Production

```bash
# Build the project
npm run build

# Deploy to Firebase Hosting
firebase deploy --only hosting

# Deploy everything (hosting + firestore rules)
firebase deploy
```

Your site will be live at: `https://your-project-id.web.app`

---

## 🎨 Customization Guide

### Update Contact Information

Edit `src/App.jsx`:

```javascript
const PHONE = '917067765863';  // Line 19 - Your WhatsApp number
const EMAIL = 'your@email.com'; // Line 23 - Your email
const IG_URL = 'https://instagram.com/your_handle'; // Line 22
```

### Update Package Prices

Edit `src/App.jsx` - `PACKAGES` array (line 63):

```javascript
{ 
  name:'Wedding Complete', 
  price:'₹1,30,000',  // ← Change this
  // ... rest of config
}
```

### Update Service Prices

Edit `src/App.jsx` - `QUOTE_SERVICES` array (line 69):

```javascript
{ 
  id:'candid', 
  label:'Candid Photography', 
  price:15000  // ← Change this
}
```

### Replace Portfolio Images

1. Add your images to `public/assets/`
2. Update `PORTFOLIO` array in `src/App.jsx` (line 55)
3. Optimize images before uploading (recommended: WebP format, max 500KB)

### Change Brand Colors

Edit `src/index.css`:

```css
/* Primary accent color (currently amber) */
.text-amber-300 { color: #fcd34d; }
.bg-amber-300 { background: #fcd34d; }

/* Dark background */
.bg-[#080706] { background: #080706; }
```

---

## 🔧 Troubleshooting

### Port 5173 Already in Use

```bash
npm run dev -- --port 3000
```

### Permission Denied Error

```bash
sudo rm -rf node_modules/.vite
npm run dev
```

### Build Fails

```bash
# Clean everything and reinstall
rm -rf node_modules dist .vite
npm install
npm run build
```

### Firebase Deploy Fails

```bash
# Re-login to Firebase
firebase logout
firebase login
firebase deploy
```

### Images Not Loading

- Check that images exist in `public/assets/`
- Verify image paths start with `/assets/` not `./assets/`
- Clear browser cache (Ctrl+Shift+R)

---

## 📊 Performance Optimization

### Image Optimization

```bash
# Install image optimization tool
npm install -g sharp-cli

# Optimize all images
npx sharp -i public/assets/*.png -o public/assets/ -f webp -q 85
```

### Bundle Analysis

```bash
# Install analyzer
npm install --save-dev rollup-plugin-visualizer

# Build and analyze
npm run build
```

### Lighthouse Audit

1. Open site in Chrome
2. Press F12 → Lighthouse tab
3. Run audit
4. Target scores: Performance >90, Accessibility >95, SEO >95

---

## 🔒 Security Checklist

- [x] `.env` file in `.gitignore`
- [x] Firebase security rules deployed
- [x] No API keys hardcoded in source
- [x] HTTPS enabled (automatic with Firebase Hosting)
- [x] Content Security Policy headers
- [x] No console.log in production build

---

## 📱 Testing Checklist

### Desktop Testing
- [ ] All sections load correctly
- [ ] Navigation works smoothly
- [ ] Forms submit successfully
- [ ] WhatsApp links open correctly
- [ ] Modals open/close properly
- [ ] Images load and display correctly

### Mobile Testing
- [ ] Responsive layout works
- [ ] Touch interactions work
- [ ] Mobile menu functions
- [ ] Forms are usable
- [ ] WhatsApp floating button visible
- [ ] Bottom bar displays correctly

### Cross-Browser Testing
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (iOS/macOS)
- [ ] Mobile browsers

---

## 📈 Analytics Setup

### Google Analytics (via Firebase)

1. Enable Google Analytics in Firebase Console
2. Analytics events are already tracked:
   - `booking_opened`
   - `booking_submitted`
   - `whatsapp_click`
   - `portfolio_view`
   - `package_clicked`
   - `contact_form_submit`
   - `quote_requested`
   - `referral_shared`
   - `instagram_clicked`

3. View reports in Firebase Console → Analytics

---

## 🆘 Support

For issues or questions:
1. Check this guide first
2. Review `README.md`
3. Check Firebase Console for errors
4. Review browser console for JavaScript errors

---

## 📝 Version History

- **v1.0.0** (2026-06-17)
  - Initial production-ready release
  - Security vulnerabilities fixed
  - Performance optimized
  - SEO improvements added
  - Code quality enhanced
