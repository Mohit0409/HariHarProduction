// ─── Firebase Core ────────────────────────────────────────────────────────────
// ──────────────────────────────────────────────────────────────────────────────
// 🔧 SETUP: Paste your Firebase project config here.
//    Go to Firebase Console → Project Settings → Your Apps → SDK setup
//    Then copy the firebaseConfig object and paste it below.
// ──────────────────────────────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY       || '',
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN   || '',
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID    || '',
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId:             import.meta.env.VITE_FIREBASE_APP_ID        || '',
  measurementId:     import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '', // G-XXXXXXXXXX
};

// ─── Initialize on demand ─────────────────────────────────────────────────────
let appPromise = null;
let analyticsPromise = null;
let firestorePromise = null;

function getFirebaseApp() {
  if (!appPromise) {
    appPromise = import('firebase/app').then(({ initializeApp }) => initializeApp(firebaseConfig));
  }
  return appPromise;
}

async function getAnalyticsClient() {
  if (typeof window === 'undefined' || !firebaseConfig.measurementId) return null;
  if (!analyticsPromise) {
    analyticsPromise = Promise.all([getFirebaseApp(), import('firebase/analytics')])
      .then(([app, { getAnalytics, logEvent }]) => ({
        analytics: getAnalytics(app),
        logEvent,
      }));
  }
  return analyticsPromise;
}

async function getFirestoreClient() {
  if (!firestorePromise) {
    firestorePromise = Promise.all([getFirebaseApp(), import('firebase/firestore')])
      .then(([app, firestore]) => ({
        ...firestore,
        db: firestore.getFirestore(app),
      }));
  }
  return firestorePromise;
}

/** Persist a lead without including Firestore in the initial page bundle. */
export async function addLead(collectionName, data) {
  const { db, collection, addDoc, serverTimestamp } = await getFirestoreClient();
  return addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
  });
}

// ─── Analytics Helper ─────────────────────────────────────────────────────────
/**
 * Track a custom event.
 * Usage: track('booking_started', { event_type: 'Wedding' })
 */
export function track(eventName, params = {}) {
  void getAnalyticsClient()
    .then((client) => {
      if (client) client.logEvent(client.analytics, eventName, params);
    })
    .catch((error) => console.error('Analytics event failed:', error));
}

// ─── Pre-defined Event Trackers ───────────────────────────────────────────────
// Call these anywhere in the app to track important user actions.

/** Track when user opens the booking modal */
export const trackBookingOpen   = (context) => track('booking_opened',    { context: context || 'generic' });

/** Track when booking request is sent to WhatsApp */
export const trackBookingSubmit = (eventType) => track('booking_submitted', { event_type: eventType });

/** Track WhatsApp button clicks */
export const trackWhatsAppClick = (source) => track('whatsapp_click',     { source });

/** Track portfolio item view */
export const trackPortfolioView = (title)  => track('portfolio_view',     { title });

/** Track package interest */
export const trackPackageClick  = (pkg)    => track('package_clicked',    { package: pkg });

/** Track contact form submission */
export const trackContactForm   = ()       => track('contact_form_submit');

/** Track custom quote request */
export const trackQuoteRequest  = ()       => track('quote_requested');

/** Track referral link share */
export const trackReferralShare = (medium) => track('referral_shared',    { medium });

/** Track Instagram button */
export const trackInstagramClick = ()      => track('instagram_clicked');
