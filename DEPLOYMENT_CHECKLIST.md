# 🚀 Deployment Checklist - Harihar Productions

## Pre-Deployment Checklist

### 1. Environment Configuration
- [ ] Copy `.env.example` to `.env`
- [ ] Add Firebase API key to `.env`
- [ ] Add Firebase project ID to `.env`
- [ ] Add all 7 Firebase environment variables
- [ ] Verify `.env` is in `.gitignore`

### 2. Firebase Setup
- [ ] Create Firebase project at console.firebase.google.com
- [ ] Enable Firestore Database
- [ ] Deploy Firestore security rules: `firebase deploy --only firestore:rules`
- [ ] Enable Firebase Analytics (optional)
- [ ] Enable Firebase Hosting

### 3. Content Customization
- [ ] Update phone number in `src/App.jsx` (line 19)
- [ ] Update email in `src/App.jsx` (line 23)
- [ ] Update Instagram URL in `src/App.jsx` (line 22)
- [ ] Replace portfolio images in `public/assets/`
- [ ] Update package prices if needed
- [ ] Update service prices if needed

### 4. Google AdSense (Optional)
- [ ] Sign up at adsense.google.com
- [ ] Get the AdSense Publisher ID and two display ad unit IDs
- [ ] Add the three `VITE_ADSENSE_*` values to `.env`
- [ ] Create ad units in AdSense dashboard
- [ ] Verify ads render only after valid environment values are configured

### 5. Build & Test
- [ ] Run `npm install` (verify 0 vulnerabilities)
- [ ] Run `npm run build` (verify success)
- [ ] Run `npm run preview` (test production build locally)
- [ ] Test all forms submit correctly
- [ ] Test WhatsApp links open
- [ ] Test mobile responsiveness
- [ ] Test on multiple browsers

### 6. SEO Configuration
- [ ] Update `sitemap.xml` with actual domain
- [ ] Update `robots.txt` with actual domain
- [ ] Update canonical URL in `index.html`
- [ ] Update Open Graph image URLs to absolute URLs
- [ ] Verify meta descriptions are accurate

---

## Deployment Steps

### Step 1: Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Step 2: Login to Firebase
```bash
firebase login
```

### Step 3: Initialize Firebase (if not done)
```bash
firebase init hosting
# Select existing project
# Public directory: dist
# Single-page app: Yes
# Automatic builds: No
```

### Step 4: Build for Production
```bash
npm run build
```

**Verify build output:**
- ✅ dist/index.html created
- ✅ dist/assets/ folder with JS/CSS
- ✅ dist/assets/favicon.svg
- ✅ dist/robots.txt
- ✅ dist/sitemap.xml

### Step 5: Test Production Build Locally
```bash
npm run preview
# Open http://localhost:4173
# Test all functionality
```

### Step 6: Deploy to Firebase
```bash
firebase deploy --only hosting
```

**Expected output:**
```
✔ Deploy complete!
Project Console: https://console.firebase.google.com/project/your-project/overview
Hosting URL: https://your-project.web.app
```

### Step 7: Deploy Firestore Rules
```bash
firebase deploy --only firestore:rules
```

---

## Post-Deployment Checklist

### 1. Verify Deployment
- [ ] Visit live URL
- [ ] Check all sections load
- [ ] Test navigation
- [ ] Test forms
- [ ] Test WhatsApp links
- [ ] Check mobile view
- [ ] Verify images load

### 2. SEO Verification
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Verify robots.txt accessible: `https://yourdomain.com/robots.txt`
- [ ] Verify sitemap accessible: `https://yourdomain.com/sitemap.xml`
- [ ] Test Open Graph tags: https://developers.facebook.com/tools/debug/
- [ ] Test Twitter Cards: https://cards-dev.twitter.com/validator

### 3. Performance Testing
- [ ] Run Lighthouse audit (target: 90+ all metrics)
- [ ] Test on slow 3G connection
- [ ] Verify images load efficiently
- [ ] Check Core Web Vitals in Search Console

### 4. Analytics Setup
- [ ] Verify Firebase Analytics receiving events
- [ ] Test custom event tracking
- [ ] Set up conversion goals
- [ ] Configure audience segments

### 5. Monitoring
- [ ] Set up Firebase Performance Monitoring
- [ ] Enable Firebase Crashlytics (if needed)
- [ ] Monitor Firestore usage
- [ ] Monitor hosting bandwidth

---

## Custom Domain Setup (Optional)

### 1. Add Custom Domain in Firebase
```bash
firebase hosting:channel:deploy production --only hosting
```

1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Enter your domain (e.g., hariharproductions.in)
4. Follow DNS verification steps

### 2. Update DNS Records
Add these records at your domain registrar:

**A Records:**
```
@ → 151.101.1.195
@ → 151.101.65.195
```

**Or CNAME Record:**
```
www → your-project.web.app
```

### 3. Wait for SSL Certificate
- Automatic SSL provisioning (takes 24-48 hours)
- Firebase handles certificate renewal

### 4. Update All URLs
- [ ] Update `robots.txt` sitemap URL
- [ ] Update `sitemap.xml` URLs
- [ ] Update canonical URL in `index.html`
- [ ] Update Open Graph URLs
- [ ] Redeploy: `npm run build && firebase deploy`

---

## Rollback Procedure

If something goes wrong:

```bash
# View deployment history
firebase hosting:clone SOURCE_SITE_ID:SOURCE_CHANNEL_ID TARGET_SITE_ID:live

# Or manually rollback in Firebase Console
# Hosting → Release History → Rollback
```

---

## Maintenance Schedule

### Daily
- [ ] Monitor Firebase Analytics
- [ ] Check for form submissions in Firestore
- [ ] Respond to enquiries

### Weekly
- [ ] Review performance metrics
- [ ] Check for broken links
- [ ] Update portfolio if new work available

### Monthly
- [ ] Run `npm audit` and fix vulnerabilities
- [ ] Update dependencies: `npm update`
- [ ] Review and optimize images
- [ ] Check SEO rankings

### Quarterly
- [ ] Full security audit
- [ ] Performance optimization review
- [ ] Content refresh
- [ ] Backup Firestore data

---

## Emergency Contacts

**Firebase Support:** https://firebase.google.com/support  
**Domain Registrar:** [Your registrar support]  
**Developer:** [Your contact info]

---

## Useful Commands

```bash
# Check deployment status
firebase hosting:channel:list

# View logs
firebase functions:log

# Check Firestore rules
firebase firestore:rules:get

# Local development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Deploy everything
firebase deploy

# Deploy only hosting
firebase deploy --only hosting

# Deploy only Firestore rules
firebase deploy --only firestore:rules
```

---

## Success Criteria

✅ Site loads in < 3 seconds  
✅ All forms work correctly  
✅ WhatsApp links functional  
✅ Mobile responsive  
✅ No console errors  
✅ Lighthouse score > 90  
✅ Analytics tracking works  
✅ SSL certificate active  
✅ Custom domain configured (if applicable)  

---

## 🎉 Deployment Complete!

Once all checklist items are complete, your site is live and ready to receive customers!

**Next Steps:**
1. Share the website URL on social media
2. Add to Google My Business
3. Start collecting enquiries
4. Monitor analytics and optimize

---

*Last updated: June 17, 2026*
