import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence, MotionConfig, motion, useInView, useMotionValue,
  useReducedMotion, useScroll, useSpring,
} from 'framer-motion';
import {
  BookOpen, Camera, ChevronDown, CircleCheck, Clapperboard, Clock3,
  Drone, ExternalLink, Frame, Gift, Heart, Image, Instagram, Mail,
  MapPin, Menu, MessageCircle, Monitor, PartyPopper, Phone, Play,
  Sparkles, Star, Video, X, Zap, ArrowRight, CheckCircle2, Share2, Users,
} from 'lucide-react';

import {
  addLead,
  trackBookingOpen, trackBookingSubmit, trackWhatsAppClick,
  trackPortfolioView, trackPackageClick, trackContactForm,
  trackQuoteRequest, trackReferralShare, trackInstagramClick,
} from './firebase/firebase';

const PHONE = '917067765863';
const SITE_URL = 'https://hariharproducti0n.web.app';
const waUrl = (msg) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
const WA_URL = waUrl('Hi Harihar Productions, I want to enquire about photography coverage for my event.');
const IG_URL = 'https://www.instagram.com/hariharproductions___mp44/';
const EMAIL  = 'hariharproductionneemuch@gmail.com';

const NAV = [['Work','#portfolio'],['Services','#services'],['Packages','#packages'],['Contact','#contact']];

const SERVICES = [
  { icon: Heart,       title: 'Wedding Stories',         text: 'Full-day ceremony coverage, couple portraits, rituals and grand reception memories.' },
  { icon: Camera,      title: 'Pre-Wedding Shoots',      text: 'Outdoor concepts, cinematic poses, reels-ready clips and beautifully edited sets.' },
  {
    icon: Sparkles,
    title: 'Wedding Content Creation',
    text: 'Trendy vertical reels, BTS moments, couple reels, family reels, and social-media-ready wedding content.'
  },
  { icon: PartyPopper, title: 'Birthday Events',         text: 'Cake moments, family candids, decor details, kids portraits and highlight videos.' },
  {
    icon: Camera,
    title: 'Event Photography',
    text: 'Professional photography and videography coverage for birthdays, engagements, anniversaries, baby showers, housewarming, and special events.'
  },
  { icon: Gift,        title: 'Anniversary Coverage',    text: 'Warm couple portraits, celebration details and intimate documentary-style coverage.' },
  { icon: Drone,       title: 'Drone & Cinematic Video', text: 'Aerial establishing shots, cinematic reels and event highlight films.' },
  { icon: Sparkles,    title: 'Editing & Albums',        text: 'Color-graded photos, teaser edits, full films, 40-sheet albums and social deliverables.' },
];

const PACKAGE_ITEMS = [
  { icon: Camera,        title: 'Pre Wedding Shoot',         desc: 'Beautiful Pre Wedding Session' },
  { icon: Video,         title: 'Cinematic Videography',     desc: 'Cinematic Highlight Film' },
  { icon: Image,         title: 'Candid Photography',        desc: 'Natural & Beautiful Moments' },
  { icon: Camera,        title: 'Traditional Photography',   desc: 'Classic & Timeless Clicks' },
  { icon: Video,         title: 'Traditional Videography',   desc: 'Full Traditional Wedding Video' },
  { icon: Clapperboard,  title: '3 Hours Edited Video',      desc: 'Creative & Artistic Edits' },
  { icon: Play,          title: 'Reels',                     desc: 'Short & Trendy Reels for Social Media' },
  { icon: Drone,         title: 'Drone Coverage',            desc: 'Aerial Shots for a Unique Perspective' },
  { icon: BookOpen,      title: '40 Sheet Album High Gloss', desc: 'Premium Quality Album' },
  { icon: MessageCircle, title: 'WhatsApp Invitation',       desc: 'Digital Invitation' },
  { icon: Zap,           title: 'Teaser & Highlight',        desc: 'Teaser & Highlight Film' },
  { icon: Monitor,       title: 'LED Wall',                  desc: 'Live Telecast on LED Screen' },
  { icon: Frame,         title: 'Gallery Photo Frame',       desc: 'Premium Gallery Photo Frame' },
];

const WHY_US = ['Professional & Experienced Team','High Quality Equipment','Creative & Artistic Editing','On Time Delivery','Memories for a Lifetime'];

const IMAGE_ASSETS = {
  hero:        { stem:'hero-wedding',        widths:[480,768,1280,1536], width:1536, height:1024 },
  wedding:     { stem:'gallery-wedding',     widths:[480,768,1200,1536], width:1536, height:1024 },
  birthday:    { stem:'gallery-birthday',    widths:[480,768,1024],      width:1024, height:1536 },
  anniversary: { stem:'gallery-anniversary', widths:[480,768,1200,1536], width:1536, height:1024 },
  details:     { stem:'gallery-details',     widths:[480,768,1200],      width:1254, height:1254 },
  logo:        { stem:'logo',                widths:[80,160],            width:160,  height:160 },
};

const PORTFOLIO = [
  { title:'Golden Wedding Ceremony', category:'Wedding',     image:IMAGE_ASSETS.wedding,     alt:'Indian bride and groom during their golden-lit wedding ceremony', description:'Rituals, emotion and family candids with a cinematic finish.',    highlights:['Candid Photography','Cinematic Videography','Drone Coverage','Teaser & Highlight Film','LED Wall','Album'], packageLabel:'Wedding Complete Package — ₹1,30,000', waMsg:'Hi Harihar Productions! 🎊 I saw your *Golden Wedding Ceremony* portfolio and I am interested in booking wedding photography & videography coverage. Please share availability and details.' },
  { title:'Birthday Celebration',    category:'Birthday',    image:IMAGE_ASSETS.birthday,    alt:'Colorful birthday celebration with cake, decorations and family', description:'Colorful decor, cake moments and joyful family frames.',           highlights:['Candid Photography','Event Videography','Reels for Social Media','Edited Photo Gallery'], packageLabel:'Birthday Coverage — Custom Quote', waMsg:'Hi Harihar Productions! 🎂 I saw your *Birthday Celebration* portfolio and I want to book photography for an upcoming birthday event.' },
  { title:'Anniversary Evening',     category:'Anniversary', image:IMAGE_ASSETS.anniversary, alt:'Couple portrait photographed during an elegant anniversary evening', description:'Elegant couple portraits and warm celebration details.',         highlights:['Couple Portraits','Candid Photography','Event Videography','Edited Gallery'], packageLabel:'Anniversary Coverage — Custom Quote', waMsg:'Hi Harihar Productions! 💍 I saw your *Anniversary Evening* portfolio and I am interested in booking photography for our anniversary.' },
  { title:'Wedding Details',         category:'Details',     image:IMAGE_ASSETS.details,     alt:'Wedding rings, jewellery and floral details arranged for a close-up photograph', description:'Rings, jewelry, flowers and keepsake details captured cleanly.', highlights:['Detail Photography','Flat Lay Shots','Jewelry & Decor','Edited Gallery'], packageLabel:'Detail Coverage — Part of Wedding Package', waMsg:'Hi Harihar Productions! 📷 I saw your *Wedding Details* work and I want to include detail photography in my wedding coverage.' },
  { type:'package', title:'Wedding Content Creation Package', category:'Details', image:IMAGE_ASSETS.wedding, alt:'Wedding couple captured during a cinematic celebration for social media content creation', price:'₹15,000', badge:'Trending / New', description:'Capture every emotion. Share every moment. Instantly.', highlights:['Dedicated Wedding Content Creator','Professional Smartphone + Gimbal coverage','Vertical 9:16 reels for Instagram Reels, YouTube Shorts & Facebook','30–40 professionally edited reels','Couple Reels','Bride & Groom Personal Reels','Family Reels','Friends & Squad Reels','BTS Moments','Trending Reel Concepts & Transitions','Candid Moments & Emotional Highlights','Quick delivery for social media sharing'], perfectFor:['Couples who love social media content','Families who want instant memories','Bridesmaids & Groomsmen fun moments','Behind-the-scenes wedding coverage','Instagram & YouTube creators'], note:'This is an add-on smartphone + gimbal content creation service for social media. It does not replace wedding photography or cinematography coverage.', cta:'Book Content Creation', waMsg:'Hi Harihar Productions, I want to know more about the Wedding Content Creation Package of ₹15,000.', featured:true },
  { type:'package', title:'Event Photography Package', category:'Details', image:IMAGE_ASSETS.birthday, alt:'Birthday event celebration photographed by Harihar Productions', price:'₹7,500', description:'Professional event coverage by Harihar Productions — preserving your memories with quality and creativity.', subtitle:'Perfect for Engagements, Anniversaries, Birthdays, Baby Showers, Housewarming Ceremonies & Special Events.', highlights:['Traditional Photography','Traditional Videography','1–2 Cinematic Reels','Professionally Edited Photos','Digital Delivery of Photos & Videos'], cta:'Book Event Package', waMsg:'Hi Harihar Productions, I want to know more about the Event Photography Package of ₹7,500.' },
  { title:'Reception Portraits',     category:'Wedding',     image:IMAGE_ASSETS.hero,        alt:'Newly married Indian couple smiling together at their wedding reception', description:'Grand stage moments with rich light and premium color.',         highlights:['Stage Portraits','Family Candids','Cinematic Videography','Drone Coverage','LED Wall'], packageLabel:'Wedding Complete Package — ₹1,30,000', waMsg:'Hi Harihar Productions! 🎉 I saw your *Reception Portraits* portfolio and I want to book wedding photography & videography.' },
];

const PACKAGES = [
  { name:'Essential',        price:'Custom',    bestFor:'Birthdays, anniversaries and family functions', features:['Single event coverage','Edited photo selection','Online gallery delivery','Quick social previews'] },
  { name:'Wedding Complete', price:'₹1,30,000', priceNote:'All Memories. One Price.', bestFor:'Full wedding — the complete package', features:['Pre Wedding Shoot','Cinematic Videography','Candid + Traditional Photography','Traditional Videography','3 Hours Edited Video','Reels for Social Media','Drone Coverage','40 Sheet High Gloss Album','WhatsApp Digital Invitation','Teaser & Highlight Film','LED Wall Live Telecast','Gallery Photo Frame'], featured:true },
  { name:'Premium',          price:'Custom',    bestFor:'Multi-day weddings and destination events', features:['Multi-day coverage','Drone where allowed','Teaser reels','Premium album support'] },
];

const QUOTE_SERVICES = [
  { id:'candid',        group:'Photography', label:'Candid Photography',              desc:'Natural & emotional moments',           price:15000 },
  { id:'traditional',   group:'Photography', label:'Traditional Photography',         desc:'Classic posed family & couple shots',   price:12000 },
  { id:'prewed',        group:'Photography', label:'Pre-Wedding Shoot',               desc:'Outdoor creative session',              price:30000 },
  { id:'eventPackage',  group:'Packages',    label:'Event Photography Package',       desc:'Starter event coverage package',        price:7500  },
  { id:'contentCreate', group:'Packages',    label:'Wedding Content Creation Package',desc:'Smartphone + gimbal social reels add-on',price:15000 },
  { id:'detail',        group:'Photography', label:'Detail / Décor Photography',      desc:'Rings, flowers, venue highlights',      price:3000  },
  { id:'cinematic',     group:'Videography', label:'Cinematic Wedding Film',          desc:'Cinematic edit, background score',      price:25000 },
  { id:'traditional_v', group:'Videography', label:'Traditional Full Video',          desc:'Complete ceremony recording',           price:12000 },
  { id:'arts3',         group:'Videography', label:'3 Hours Edited Video',            desc:'Creative edited highlight video',       price:12000 },
  { id:'teaser',        group:'Videography', label:'Teaser & Highlight Reel',         desc:'Short social-ready cuts',               price:5000  },
  { id:'reel_mobile',   group:'Videography', label:'Social Media Reel — Mobile',     desc:'One short-form reel shot on mobile',    price:1200, hasQuantity:true },
  { id:'reel_camera',   group:'Videography', label:'Social Media Reel — Camera',     desc:'One cinematic reel shot on camera',     price:2500, hasQuantity:true },
  { id:'drone',         group:'Extras',      label:'Drone Coverage (2 Days)',         desc:'Aerial shots & sweeping views',         price:12000 },
  { id:'led',           group:'Extras',      label:'LED Wall Live Telecast',          desc:'Live display on LED screen',            price:7000  },
  { id:'album40',       group:'Extras',      label:'40-Sheet High Gloss Album',       desc:'Premium printed photo album',           price:10000 },
  { id:'frame',         group:'Extras',      label:'10 Gallery Photo Frame',          desc:'Premium framed keepsake print',         price:5000  },
  { id:'invite',        group:'Extras',      label:'WhatsApp Digital Invitation',     desc:'Animated digital invite card',          price:1000  },
  { id:'cardInvite',    group:'Extras',      label:'Cinematic Wedding Card Invitation',desc:'Cinematic video invite card',          price:2500  },
  { id:'caricature',    group:'Extras',      label:'WhatsApp Invitation Caricature',  desc:'Custom illustrated caricature invite',  price:2000  },
];

const STEPS = [
  { num:'01', title:'Plan',    text:'Discuss event type, venue, timings, rituals and must-have shots.' },
  { num:'02', title:'Shoot',   text:'Capture portraits, candid emotions, decor, family and cinematic motion.' },
  { num:'03', title:'Deliver', text:'Share edited photos, reels, films and album-ready selections.' },
];

const FAQS = [
  ['Do you cover weddings outside Neemuch?','Yes — travel can be planned based on the event location and dates.'],
  ['Can I book only photography or only video?','Yes. Packages can be adjusted for photography, video, reels, drone or album needs.'],
  ['How do I confirm availability?','Send the event date, venue and event type on WhatsApp or Instagram for a quick response.'],
  ['What is included in the ₹1,30,000 wedding package?','The complete package covers pre-wedding shoot, cinematic video, candid & traditional photography, videography, 3 hours edited video, reels, drone, 40-sheet album, WhatsApp invitation, teaser & highlight, LED wall and gallery photo frame.'],
  ['How long does delivery take?','Social previews are shared within days. Full edited photos, films and albums follow after the complete editing process.'],
  ['Are the prices negotiable?','Every event is different, so final pricing is shared after understanding your coverage hours and deliverables.'],
];

const MARQUEE_ITEMS = ['✦ Expert Team','✦ Premium Quality Equipment','✦ On Time Delivery','✦ Creative & Artistic Editing','✦ Total Satisfaction Guaranteed','✦ Professional & Experienced Crew','✦ Drone Coverage','✦ 4K Cinematic Video','✦ 40-Sheet Albums'];
const ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT?.trim() || '';
const VALID_ADSENSE_CLIENT = /^ca-pub-\d{16}$/.test(ADSENSE_CLIENT);
const PORTFOLIO_AD_SLOT = import.meta.env.VITE_ADSENSE_PORTFOLIO_SLOT?.trim() || '';
const PACKAGES_AD_SLOT = import.meta.env.VITE_ADSENSE_PACKAGES_SLOT?.trim() || '';

// ─── Utilities ────────────────────────────────────────────────────────────────
const imagePath = (asset, width, format) => `${import.meta.env.BASE_URL}assets/optimized/${asset.stem}-${width}.${format}`;
const imageSrcSet = (asset, format) => asset.widths
  .map((width) => `${imagePath(asset,width,format)} ${width}w`)
  .join(', ');

function ResponsiveImage({ asset, alt, className='', sizes='100vw', eager=false }) {
  const largestWidth = asset.widths[asset.widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={imageSrcSet(asset,'avif')} sizes={sizes}/>
      <source type="image/webp" srcSet={imageSrcSet(asset,'webp')} sizes={sizes}/>
      <img
        src={imagePath(asset,largestWidth,'webp')}
        srcSet={imageSrcSet(asset,'webp')}
        sizes={sizes}
        width={asset.width}
        height={asset.height}
        alt={alt}
        className={className}
        loading={eager?'eager':'lazy'}
        decoding="async"
        fetchPriority={eager?'high':'auto'}
      />
    </picture>
  );
}

function ScrollProgress() {
  const reduceMotion=useReducedMotion();
  const {scrollYProgress}=useScroll();
  const scaleX=useSpring(scrollYProgress,{stiffness:180,damping:28,mass:0.25});
  if(reduceMotion)return null;
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200" style={{scaleX}}/>;
}

function CameraFlashButton() {
  const [flashId,setFlashId]=useState(0);
  const reduceMotion=useReducedMotion();
  return (
    <>
      {flashId>0&&(
        <motion.div
          key={flashId}
          aria-hidden="true"
          className="camera-screen-flash fixed inset-0 z-[120] pointer-events-none"
          initial={{opacity:reduceMotion?0.2:0.92}}
          animate={{opacity:0}}
          transition={{duration:reduceMotion?0.16:0.42,ease:'easeOut'}}
        />
      )}
      <motion.button
        type="button"
        aria-label="Camera flash effect"
        title="Camera flash"
        whileTap={reduceMotion?undefined:{scale:0.94,y:1}}
        onClick={()=>setFlashId((value)=>value+1)}
        className="camera-flash-button fixed right-3 z-[60] md:right-5"
      >
        <svg key={flashId} className={`premium-camera-svg${flashId>0?' is-flashing':''}`} viewBox="0 0 120 88" aria-hidden="true">
          <defs>
            <linearGradient id="camera-body" x1="0" y1="0" x2="0.9" y2="1">
              <stop offset="0" stopColor="#45484c"/>
              <stop offset="0.34" stopColor="#24272b"/>
              <stop offset="0.72" stopColor="#111317"/>
              <stop offset="1" stopColor="#050608"/>
            </linearGradient>
            <linearGradient id="camera-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#666a6f"/>
              <stop offset="0.3" stopColor="#292c30"/>
              <stop offset="1" stopColor="#0b0c0f"/>
            </linearGradient>
            <linearGradient id="camera-grip" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#08090b"/>
              <stop offset="0.65" stopColor="#202328"/>
              <stop offset="1" stopColor="#090a0c"/>
            </linearGradient>
            <radialGradient id="lens-glass" cx="38%" cy="31%" r="74%">
              <stop offset="0" stopColor="#7f9aad"/>
              <stop offset="0.18" stopColor="#385266"/>
              <stop offset="0.48" stopColor="#172b3a"/>
              <stop offset="0.74" stopColor="#09131d"/>
              <stop offset="1" stopColor="#010305"/>
            </radialGradient>
            <radialGradient id="lens-inner" cx="42%" cy="38%" r="65%">
              <stop offset="0" stopColor="#263c4d"/>
              <stop offset="0.52" stopColor="#07111a"/>
              <stop offset="1" stopColor="#000"/>
            </radialGradient>
            <linearGradient id="metal-highlight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#9ca0a5" stopOpacity="0"/>
              <stop offset="0.5" stopColor="#d8dadd" stopOpacity="0.72"/>
              <stop offset="1" stopColor="#9ca0a5" stopOpacity="0"/>
            </linearGradient>
            <filter id="camera-depth" x="-30%" y="-35%" width="160%" height="185%">
              <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#000" floodOpacity="0.62"/>
            </filter>
          </defs>

          <g filter="url(#camera-depth)">
            <path d="M34 21l7-12h31l8 12z" fill="url(#camera-top)" stroke="#090a0c" strokeWidth="2"/>
            <rect x="7" y="20" width="106" height="62" rx="12" fill="url(#camera-body)" stroke="#050607" strokeWidth="2"/>
            <path d="M7 38c9-3 17-3 25 1v36c-8 5-17 5-25 0z" fill="url(#camera-grip)" opacity="0.96"/>
            <path d="M12 26h92" stroke="url(#metal-highlight)" strokeWidth="1.5" opacity="0.72"/>
            <path d="M13 76h90" stroke="#62666a" strokeWidth="1" opacity="0.3"/>

            <g className="camera-viewfinder">
              <rect x="48" y="11" width="18" height="10" rx="2.5" fill="#101216" stroke="#7b7e82" strokeWidth="1.2"/>
              <rect x="52" y="13.5" width="10" height="5" rx="1.5" fill="#28343d"/>
              <path d="M53 14.3h7" stroke="#b6c6cf" strokeWidth="1" opacity="0.55"/>
            </g>

            <g className="camera-shutter">
              <ellipse cx="94" cy="19" rx="9" ry="4.3" fill="#090a0c" stroke="#777b80" strokeWidth="1"/>
              <ellipse cx="94" cy="17.7" rx="6" ry="2.4" fill="#b9a161"/>
              <ellipse cx="94" cy="17.2" rx="4.2" ry="1.35" fill="#f1d98e" opacity="0.78"/>
            </g>

            <circle cx="62" cy="53" r="31" fill="#08090b" stroke="#55595d" strokeWidth="2"/>
            <circle cx="62" cy="53" r="27" fill="#15181c" stroke="#060709" strokeWidth="3"/>
            <circle cx="62" cy="53" r="23" fill="none" stroke="#bca35c" strokeWidth="1.4" opacity="0.78"/>
            <circle cx="62" cy="53" r="20.5" fill="url(#lens-glass)" stroke="#030507" strokeWidth="2"/>
            <circle cx="62" cy="53" r="13" fill="url(#lens-inner)" opacity="0.92"/>
            <ellipse className="camera-lens-shine" cx="55" cy="45.5" rx="7" ry="3.6" transform="rotate(-32 55 45.5)" fill="#d9eff8" opacity="0.34"/>
            <ellipse cx="70" cy="61" rx="5.5" ry="2.2" transform="rotate(-30 70 61)" fill="#6d8fa5" opacity="0.17"/>
            <path d="M44 52a18 18 0 0 1 31-12" fill="none" stroke="#d4e3e9" strokeWidth="1.2" opacity="0.2"/>

            <circle cx="20" cy="31" r="2" fill="#c8ad63"/>
            <rect x="16" y="45" width="6" height="18" rx="2" fill="#060709" stroke="#3b3e42"/>
            <path d="M104 37v25" stroke="#55595d" strokeWidth="1.2" opacity="0.45"/>
          </g>

          <g className="camera-lens-sparkle" transform="translate(78 35)">
            <path d="M0-7L1.5-1.5 7 0 1.5 1.5 0 7-1.5 1.5-7 0-1.5-1.5z" fill="#fff4bf"/>
            <circle r="2" fill="#fff"/>
          </g>
        </svg>
      </motion.button>
    </>
  );
}

function useAccessibleDialog(open, onClose, initialFocusRef) {
  const dialogRef=useRef(null);
  const previousFocusRef=useRef(null);
  const closeRef=useRef(onClose);
  closeRef.current=onClose;
  useEffect(()=>{
    if(!open)return undefined;
    previousFocusRef.current=document.activeElement;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    const dialog=dialogRef.current;
    const focusableSelector='button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
    const focusTimer=setTimeout(()=>{
      const target=initialFocusRef?.current||dialog?.querySelector('[data-autofocus]')||dialog?.querySelector(focusableSelector);
      target?.focus();
    },0);
    const onKeyDown=(event)=>{
      if(event.key==='Escape'){
        event.preventDefault();
        closeRef.current();
        return;
      }
      if(event.key!=='Tab'||!dialog)return;
      const focusable=[...dialog.querySelectorAll(focusableSelector)].filter((element)=>!element.hasAttribute('hidden')&&element.getAttribute('aria-hidden')!=='true');
      if(!focusable.length){event.preventDefault();return;}
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    };
    document.addEventListener('keydown',onKeyDown);
    return()=>{
      clearTimeout(focusTimer);
      document.removeEventListener('keydown',onKeyDown);
      document.body.style.overflow=previousOverflow;
      previousFocusRef.current?.focus?.();
    };
  },[open,initialFocusRef]);
  return dialogRef;
}

function FadeIn({ children, className='', delay=0, y=28 }) {
  const reduceMotion=useReducedMotion();
  return (
    <motion.div initial={reduceMotion?false:{opacity:0,y}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={reduceMotion?{duration:0}:{duration:0.7,delay,ease:[0.22,1,0.36,1]}} className={className}>
      {children}
    </motion.div>
  );
}

function SectionHeading({ kicker, title, text }) {
  const reduceMotion=useReducedMotion();
  return (
    <FadeIn className="mx-auto mb-12 max-w-3xl text-center">
      <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.26em] text-amber-300">{kicker}</span>
      <h2 aria-label={title} className="font-serif text-3xl font-semibold text-stone-50 md:text-5xl">
        {title.split(' ').map((word,index)=>(
          <span key={`${word}-${index}`} aria-hidden="true" className="word-reveal-mask">
            <motion.span
              initial={reduceMotion?false:{y:'115%',rotate:3}}
              whileInView={{y:0,rotate:0}}
              viewport={{once:true,amount:0.8}}
              transition={{duration:reduceMotion?0:0.65,delay:reduceMotion?0:index*0.035,ease:[0.22,1,0.36,1]}}
              className="word-reveal"
            >{word}</motion.span>
          </span>
        ))}
      </h2>
      {text && <p className="mt-4 text-base leading-7 text-stone-300 md:text-lg">{text}</p>}
    </FadeIn>
  );
}

function useCounter(end, duration=1800, start=0) {
  const [count, setCount] = useState(start);
  const ref = useRef(null);
  const inView = useInView(ref, { once:true });
  const reduceMotion=useReducedMotion();
  useEffect(() => {
    if (!inView) return;
    if(reduceMotion){setCount(end);return;}
    let startTime=null;
    const step=(ts)=>{ if(!startTime)startTime=ts; const p=Math.min((ts-startTime)/duration,1); const e=1-Math.pow(1-p,3); setCount(Math.floor(e*(end-start)+start)); if(p<1)requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, [inView,end,duration,start,reduceMotion]);
  return [count,ref];
}

// ─── Save enquiry lead to Firestore ──────────────────────────────────────────
async function saveEnquiryLead(data) {
  try {
    await addLead('enquiry_leads',{...data,source:'website'});
  }
  catch(error) {
    console.error('Unable to save enquiry lead:',error);
  }
}

// ─── Google AdSense Banner ────────────────────────────────────────────────────
function AdBanner({ adSlot='', style={} }) {
  const ref = useRef(null);
  const enabled=VALID_ADSENSE_CLIENT&&/^\d{10,}$/.test(adSlot);
  useEffect(() => {
    if(!enabled||!ref.current)return;
    if(!document.querySelector('script[data-harihar-adsense]')){
      const script=document.createElement('script');
      script.async=true;
      script.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
      script.crossOrigin='anonymous';
      script.dataset.hariharAdsense='true';
      document.head.appendChild(script);
    }
    try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}
    catch(error){console.error('AdSense failed to initialize:',error);}
  },[enabled]);
  if(!enabled){
    return import.meta.env.DEV?<div className="my-4 text-center text-xs text-stone-600">Ad slot disabled in development</div>:null;
  }
  return (
    <div className="my-4 flex justify-center">
      <ins ref={ref} className="adsbygoogle" style={{display:'block',...style}}
        data-ad-client={ADSENSE_CLIENT} data-ad-slot={adSlot}
        data-ad-format="auto" data-full-width-responsive="true"
      />
    </div>
  );
}

// ─── Refer & Earn ─────────────────────────────────────────────────────────────
function ReferEarn() {
  const nameRef    = useRef(null);
  const phoneRef   = useRef(null);
  const refNameRef = useRef(null);
  const msgRef     = useRef(null);
  const [sent,    setSent]    = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const name    = nameRef.current?.value.trim()    || '';
    const phone   = phoneRef.current?.value.trim()   || '';
    const refName = refNameRef.current?.value.trim() || '';
    if (!name || !/^[6-9]\d{9}$/.test(phone)) {
      if (msgRef.current) msgRef.current.textContent = 'Please enter a valid name and 10-digit mobile number.';
      return;
    }
    if (msgRef.current) msgRef.current.textContent = '';
    setLoading(true);
    try {
      await addLead('referral_leads',{ referrerName:name, referrerPhone:phone, referredFriendName:refName||'Not provided' });
      trackReferralShare('refer_form');
      setSent(true);
    } catch(error) {
      console.error('Unable to save referral:',error);
      if (msgRef.current) msgRef.current.textContent = 'Something went wrong. Please try again.';
    } finally { setLoading(false); }
  };

  const shareMsg = encodeURIComponent(`🎊 Book Harihar Productions for your next event!\n📞 WhatsApp: +91 70677 65863\n🌐 ${SITE_URL}`);

  return (
    <section id="refer" className="bg-[#0d0a06] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading kicker="Refer & Earn" title="Share & earn ₹500 cash"
          text="Loved our work? Refer a friend who books with us and earn ₹500 when they confirm their event."
        />
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <FadeIn>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-amber-300">How It Works</p>
              <div className="grid gap-5">
                {[['1','📋 Fill the form','Enter your name, mobile and your friend\'s name below.'],['2','📲 Share the link','Share our WhatsApp number or website with your friend.'],['3','✅ They book','When your friend confirms and pays their booking advance, you earn.'],['4','💵 Get ₹500','We transfer ₹500 to your UPI / bank after their event is confirmed.']].map(([num,title,desc])=>(
                  <div key={num} className="flex gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-300 font-bold text-stone-950 text-sm">{num}</span>
                    <div><p className="font-semibold text-white text-sm">{title}</p><p className="mt-0.5 text-xs leading-5 text-stone-400">{desc}</p></div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="mb-3 text-xs font-semibold text-stone-400 uppercase tracking-widest">Or share directly</p>
                <div className="flex flex-wrap gap-2">
                  <a href={`https://wa.me/?text=${shareMsg}`} target="_blank" rel="noreferrer" onClick={()=>trackReferralShare('whatsapp')}
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 transition">
                    <Share2 size={13}/> WhatsApp
                  </a>
                  <button type="button" onClick={()=>{ navigator.clipboard?.writeText(SITE_URL); trackReferralShare('copy_link'); alert('Link copied!'); }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-bold text-stone-200 hover:border-amber-300/40 transition">
                    <Share2 size={13}/> Copy Link
                  </button>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.07}>
            {sent ? (
              <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-10 text-center">
                <CheckCircle2 size={52} className="text-emerald-400"/>
                <p className="font-serif text-2xl font-semibold text-white">Referral Submitted!</p>
                <p className="text-stone-300 text-sm leading-6">Thanks for sharing! We'll contact you when your friend books and credit ₹500 to your account.</p>
                <button type="button" onClick={()=>setSent(false)} className="mt-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-stone-200 hover:border-white/40 transition">Refer Another Friend</button>
              </div>
            ):(
              <div className="rounded-2xl border border-white/10 bg-[#15130f] p-6 md:p-8">
                <p className="mb-5 font-serif text-xl font-semibold text-white">Submit Your Referral</p>
                <div className="grid gap-4">
                  <div className="grid gap-1.5">
                    <label htmlFor="referral-name" className="text-sm font-semibold text-stone-200">Your Name *</label>
                    <input id="referral-name" ref={nameRef} type="text" autoComplete="name" required placeholder="e.g. Ramesh Verma" className="w-full rounded-lg border border-white/15 bg-black/30 px-4 py-3 text-white placeholder:text-stone-500 outline-none focus:border-amber-300 transition"/>
                  </div>
                  <div className="grid gap-1.5">
                    <label htmlFor="referral-phone" className="text-sm font-semibold text-stone-200">Your WhatsApp Number *</label>
                    <div className="flex">
                      <span className="inline-flex items-center rounded-l-lg border border-r-0 border-white/15 bg-white/[0.06] px-3 text-sm text-stone-300">+91</span>
                      <input id="referral-phone" ref={phoneRef} type="tel" autoComplete="tel" inputMode="numeric" maxLength={10} required placeholder="9876543210" onInput={(e)=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,10);}}
                        className="flex-1 rounded-l-none w-full rounded-lg border border-white/15 bg-black/30 px-4 py-3 text-white placeholder:text-stone-500 outline-none focus:border-amber-300 transition"/>
                    </div>
                  </div>
                  <div className="grid gap-1.5">
                    <label htmlFor="referral-friend-name" className="text-sm font-semibold text-stone-200">Friend's Name (optional)</label>
                    <input id="referral-friend-name" ref={refNameRef} type="text" autoComplete="off" placeholder="e.g. Suresh Patel" className="w-full rounded-lg border border-white/15 bg-black/30 px-4 py-3 text-white placeholder:text-stone-500 outline-none focus:border-amber-300 transition"/>
                  </div>
                  <span ref={msgRef} role="alert" aria-live="polite" className="text-xs font-medium text-red-400"/>
                  <button type="button" onClick={handleSubmit} disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-300 py-3.5 text-base font-bold text-stone-950 transition hover:bg-amber-200 disabled:opacity-60">
                    <Users size={18}/>{loading?'Submitting…':'Submit Referral — Earn ₹500'}
                  </button>
                  <p className="text-xs text-center text-stone-500">₹500 credited after your friend's event is confirmed and advance paid.</p>
                </div>
              </div>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── Trust Bar ────────────────────────────────────────────────────────────────
function TrustBar() {
  const items=[...MARQUEE_ITEMS,...MARQUEE_ITEMS];
  const ref=useRef(null);
  const inView=useInView(ref,{margin:'120px 0px'});
  return (
    <div ref={ref} className="overflow-hidden border-y border-amber-300/20 bg-amber-300/[0.06] py-3" aria-label="Studio highlights">
      <div className="marquee-track flex whitespace-nowrap" style={{animationPlayState:inView?'running':'paused'}} aria-hidden="true">
        {items.map((item,i)=><span key={i} className="mx-6 text-sm font-semibold uppercase tracking-[0.16em] text-amber-200">{item}</span>)}
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ setBooking }) {
  const [open,setOpen]=useState(false);
  const [activeSection,setActiveSection]=useState('');
  const [scrolled,setScrolled]=useState(false);
  const reduceMotion=useReducedMotion();
  const menuRef=useAccessibleDialog(open,()=>setOpen(false));
  useEffect(()=>{ const f=()=>setScrolled(window.scrollY>40); window.addEventListener('scroll',f,{passive:true}); return()=>window.removeEventListener('scroll',f); },[]);
  useEffect(()=>{ const ids=['home','portfolio','services','packages','contact']; const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActiveSection(e.target.id);}),{threshold:0.3}); ids.forEach(id=>{const el=document.getElementById(id);if(el)obs.observe(el);}); return()=>obs.disconnect(); },[]);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled?'border-b border-white/10 bg-[#080706]/90 backdrop-blur-xl shadow-lg shadow-black/20':'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#home" className="flex items-center gap-3 group" aria-label="Harihar Productions home">
          <ResponsiveImage asset={IMAGE_ASSETS.logo} alt="" sizes="40px" eager className="block h-10 w-10 rounded-full object-cover border border-amber-300/40 transition group-hover:border-amber-300"/>
          <span><span className="block font-serif text-lg font-semibold leading-5 text-white">Harihar</span><span className="block text-[10px] uppercase tracking-[0.3em] text-amber-200">Productions</span></span>
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {NAV.map(([label,href])=>{ const id=href.slice(1); const isActive=activeSection===id; return (
            <a key={href} href={href} aria-current={isActive?'location':undefined} className={`relative text-sm font-medium transition ${isActive?'text-amber-300':'text-stone-200 hover:text-amber-200'}`}>
              {label}{isActive&&<motion.span layoutId="nav-indicator" className="absolute -bottom-1 left-0 right-0 h-px bg-amber-300"/>}
            </a>
          );})}
          <a href="#refer" className="text-sm font-medium text-emerald-300 hover:text-emerald-200 transition">💰 Refer & Earn</a>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={IG_URL} target="_blank" rel="noreferrer" onClick={()=>trackInstagramClick()} className="grid size-9 place-items-center rounded-full border border-white/15 text-stone-200 transition hover:border-pink-300/60 hover:text-pink-200" aria-label="Instagram"><Instagram size={16}/></a>
          <button type="button" className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-2.5 text-sm font-bold text-stone-950 transition hover:bg-amber-200" onClick={()=>{trackBookingOpen('navbar');setBooking({open:true,context:null});}}><MessageCircle size={16}/>Book Now</button>
        </div>
        <button type="button" className="grid size-10 place-items-center rounded-full border border-white/15 text-white lg:hidden" onClick={()=>setOpen(v=>!v)} aria-label="Toggle menu" aria-controls="mobile-navigation" aria-expanded={open}>{open?<X size={20}/>:<Menu size={20}/>}</button>
      </nav>
      <AnimatePresence>
        {open&&(<>
          <motion.div initial={reduceMotion?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 top-16 z-[-1] bg-black/60 lg:hidden" onClick={()=>setOpen(false)}/>
          <motion.div ref={menuRef} id="mobile-navigation" aria-label="Mobile navigation" initial={reduceMotion?false:{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:reduceMotion?0:0.2}} className="border-t border-white/10 bg-[#080706] shadow-2xl lg:hidden">
            <div className="mx-auto grid gap-1 px-4 py-4">
              {NAV.map(([label,href])=>(<a key={href} href={href} onClick={()=>setOpen(false)} className="rounded-xl px-4 py-4 text-base font-semibold text-stone-100 hover:bg-white/[0.07] transition-colors flex items-center justify-between">{label}<span className="text-amber-300 opacity-50">›</span></a>))}
              <a href="#refer" onClick={()=>setOpen(false)} className="rounded-xl px-4 py-4 text-base font-semibold text-emerald-300 hover:bg-white/[0.07] transition-colors flex items-center justify-between">💰 Refer & Earn ₹500<span className="opacity-50">›</span></a>
              <div className="mt-3 grid grid-cols-2 gap-2 pt-3 border-t border-white/10">
                <a href={`tel:+${PHONE}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] py-3.5 text-sm font-bold text-white"><Phone size={16}/>Call Us</a>
                <a href={WA_URL} target="_blank" rel="noreferrer" onClick={()=>trackWhatsAppClick('mobile_menu')} className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 py-3.5 text-sm font-bold text-stone-950"><MessageCircle size={16}/>WhatsApp</a>
              </div>
              <a href={IG_URL} target="_blank" rel="noreferrer" onClick={()=>trackInstagramClick()} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-pink-300/20 bg-pink-500/10 py-3 text-sm font-semibold text-pink-200"><Instagram size={16}/>@hariharproductions___mp44</a>
            </div>
          </motion.div>
        </>)}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function StatCounter({ value, label, suffix='' }) {
  const [count,ref]=useCounter(value,1600);
  return (<div ref={ref} className="border-l border-amber-300/40 pl-4"><p className="font-serif text-3xl font-semibold text-white">{count}{suffix}</p><p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-300">{label}</p></div>);
}

function Hero() {
  const reduceMotion=useReducedMotion();
  const mediaX=useMotionValue(0);
  const mediaY=useMotionValue(0);
  const smoothX=useSpring(mediaX,{stiffness:80,damping:24,mass:0.6});
  const smoothY=useSpring(mediaY,{stiffness:80,damping:24,mass:0.6});
  const from=(value)=>reduceMotion?false:value;
  const transition=(value)=>reduceMotion?{duration:0}:value;
  const handlePointerMove=(event)=>{
    const rect=event.currentTarget.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width;
    const y=(event.clientY-rect.top)/rect.height;
    event.currentTarget.style.setProperty('--hero-pointer-x',`${x*100}%`);
    event.currentTarget.style.setProperty('--hero-pointer-y',`${y*100}%`);
    if(!reduceMotion&&event.pointerType==='mouse'){
      mediaX.set((x-0.5)*14);
      mediaY.set((y-0.5)*10);
    }
  };
  const resetPointer=()=>{mediaX.set(0);mediaY.set(0);};
  return (
    <section id="home" className="hero-section relative min-h-[100svh] overflow-hidden pt-16" onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <motion.div
        className="hero-media absolute -inset-4"
        style={{x:smoothX,y:smoothY}}
        initial={from({clipPath:'inset(0 100% 0 0)',scale:1.06})}
        animate={{clipPath:'inset(0 0% 0 0)',scale:1}}
        transition={transition({duration:1.25,ease:[0.76,0,0.24,1]})}
      >
        <ResponsiveImage asset={IMAGE_ASSETS.hero} alt="Newly married Indian couple smiling at their wedding ceremony" sizes="100vw" eager className="absolute inset-0 h-full w-full object-cover object-[63%_center] md:object-center"/>
      </motion.div>
      <div className="hero-pointer-glow absolute inset-0" aria-hidden="true"/>
      <div className="hero-light-leak absolute inset-0" aria-hidden="true"/>
      <div className="hero-bokeh absolute inset-0" aria-hidden="true">{Array.from({length:7}).map((_,index)=><span key={index}/>)}</div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,7,6,0.98)_0%,rgba(8,7,6,0.85)_42%,rgba(8,7,6,0.30)_80%)]"/>
      <div className="absolute inset-0 bg-black/40 md:bg-transparent"/>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080706] to-transparent"/>
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-64px)] max-w-7xl items-center px-5 py-12 sm:py-16 md:px-8">
        <div className="max-w-3xl">
          <motion.div initial={from({opacity:0,y:20})} animate={{opacity:1,y:0}} transition={transition({duration:0.6,delay:0.1})} className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/[0.08] px-3 py-2 text-xs font-medium text-amber-100 backdrop-blur sm:px-4 sm:text-sm"><MapPin size={13}/>Neemuch, Madhya Pradesh</motion.div>
          <motion.h1 initial={from({opacity:0,y:32})} animate={{opacity:1,y:0}} transition={transition({duration:0.8,delay:0.2,ease:[0.22,1,0.36,1]})} className="font-serif text-[clamp(2.15rem,10vw,3rem)] font-semibold leading-[1.05] text-white sm:text-5xl md:text-7xl lg:text-[5.5rem]">Capturing Moments,<br/><span className="italic text-amber-300">Creating Memories.</span></motion.h1>
          <motion.p initial={from({opacity:0,y:20})} animate={{opacity:1,y:0}} transition={transition({duration:0.7,delay:0.4})} className="mt-5 max-w-xl text-base leading-7 text-stone-200 sm:mt-6 sm:text-lg sm:leading-8 md:text-xl">Harihar Productions brings polished photography, candid emotion and cinematic films to every celebration.</motion.p>
          <motion.div initial={from({opacity:0,y:20})} animate={{opacity:1,y:0}} transition={transition({duration:0.6,delay:0.55})} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waUrl('Hi Harihar Productions! 👋 I want to check your availability for my upcoming event. Please share your packages and open dates.')} target="_blank" rel="noreferrer" onClick={()=>trackWhatsAppClick('hero')} className="premium-cta inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 px-7 py-3.5 text-base font-bold text-stone-950 transition hover:bg-amber-200 hover:shadow-xl hover:shadow-amber-300/25"><MessageCircle size={19}/>Check Availability</a>
            <a href="#portfolio" className="premium-cta inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-base font-bold text-white backdrop-blur transition hover:border-amber-300/60 hover:text-amber-100"><Play size={17} fill="currentColor"/>View Our Work</a>
          </motion.div>
          <motion.div initial={from({opacity:0})} animate={{opacity:1}} transition={transition({duration:0.6,delay:0.75})} className="mt-10 grid max-w-[280px] grid-cols-3 gap-3 sm:max-w-sm sm:gap-4">
            <StatCounter value={500} suffix="+" label="Events"/>
            <StatCounter value={40} label="Pg Albums"/>
            <StatCounter value={4} suffix="K" label="Video"/>
          </motion.div>
        </div>
      </div>
      <motion.div initial={from({opacity:0})} animate={{opacity:1}} transition={transition({delay:1.2})} className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-[0.2em] text-stone-400">Scroll</span>
        <ChevronDown size={18} className="bounce-slow text-amber-300"/>
      </motion.div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
function Services() {
  return (
    <section id="services" className="bg-[#080706] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="What We Cover" title="Everything your celebration needs" text="From small family functions to grand multi-day weddings — professional team, high-quality equipment and creative editing every time."/>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s,i)=>{ const Icon=s.icon; return (
            <FadeIn key={s.title} delay={i*0.05}>
              <motion.article whileHover={{y:-6,transition:{duration:0.2}}} className="group h-full rounded-xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-amber-300/40 hover:bg-white/[0.07] cursor-default">
                <div className="mb-5 grid size-12 place-items-center rounded-full bg-amber-300 text-stone-950"><Icon size={22}/></div>
                <h3 className="font-serif text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-300">{s.text}</p>
              </motion.article>
            </FadeIn>
          );})}
        </div>
      </div>
    </section>
  );
}

// ─── Wedding Package Detail ────────────────────────────────────────────────────
function WeddingPackageDetail({ setBooking }) {
  const [hoveredItem,setHoveredItem]=useState(null);
  return (
    <section className="relative overflow-hidden bg-[#0d0a06] px-5 py-20 md:px-8 md:py-28">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]"/>
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading kicker="Complete Wedding Package" title="Every moment. Every memory." text="Our flagship package covers everything from the pre-wedding shoot to the final album — all at one clear, honest price."/>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
          <FadeIn>
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:p-7">
              <div className="grid gap-2.5 sm:grid-cols-2">
                {PACKAGE_ITEMS.map((item,i)=>{ const Icon=item.icon; return (
                  <motion.div key={item.title} onHoverStart={()=>setHoveredItem(i)} onHoverEnd={()=>setHoveredItem(null)} animate={{backgroundColor:hoveredItem===i?'rgba(253,211,77,0.08)':'rgba(255,255,255,0.03)'}} className="flex items-center gap-3 rounded-lg border border-white/[0.08] px-4 py-3 cursor-default">
                    <div className="grid size-8 shrink-0 place-items-center rounded-full bg-amber-300/12 text-amber-300"><Icon size={14}/></div>
                    <div><p className="text-sm font-semibold text-white">{item.title}</p><p className="text-xs text-stone-400">{item.desc}</p></div>
                    <CheckCircle2 className="ml-auto shrink-0 text-amber-300/50" size={14}/>
                  </motion.div>
                );})}
              </div>
            </div>
          </FadeIn>
          <div className="grid gap-4">
            <FadeIn delay={0.06}>
              <div className="relative overflow-hidden rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-300 via-yellow-300 to-amber-400 p-7 text-stone-950 shadow-2xl shadow-amber-900/30">
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/25 blur-2xl"/>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-stone-700">Package Price</p>
                <p className="mt-2 font-serif text-6xl font-bold leading-none text-stone-950">₹1,30,000</p>
                <div className="mt-2"><span className="text-sm font-semibold italic text-stone-700">All Memories. One Price.</span></div>
                <p className="mt-1 text-xs text-stone-600">A Lifetime to Cherish.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['Expert Team','Premium Quality','On Time'].map(b=><span key={b} className="rounded-full bg-stone-950/15 px-3 py-1 text-xs font-semibold text-stone-800">{b}</span>)}
                </div>
                <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-stone-950 px-5 py-3.5 font-bold text-white transition hover:bg-stone-800"
                  onClick={()=>{trackPackageClick('Wedding Complete');trackBookingOpen('package_detail');setBooking({open:true,context:'Wedding Complete Package (₹1,30,000)'});}}>
                  <MessageCircle size={17}/>Book This Package
                </button>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">Why Choose Us?</p>
                <ul className="grid gap-2.5">{WHY_US.map(item=><li key={item} className="flex items-center gap-3 text-stone-100"><CircleCheck className="shrink-0 text-amber-300" size={16}/><span className="text-sm">{item}</span></li>)}</ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.13}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">Find Us</p>
                <div className="flex gap-3"><MapPin className="mt-0.5 shrink-0 text-amber-300" size={16}/><p className="text-sm leading-6 text-stone-200">Shop No. 18, 1st Floor,<br/>Dhaniram Sagar Complex,<br/>Bhageshwar Mandir Road, Neemuch</p></div>
                <a href="https://maps.google.com/?q=Dhaniram+Sagar+Complex+Neemuch" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200">Get Directions<ArrowRight size={12}/></a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioPackageCard({ item, reduceMotion, onPointerMove, onPreview }) {
  return (
    <motion.article
      layout
      initial={reduceMotion?false:{opacity:0,scale:0.97}}
      animate={{opacity:1,scale:1}}
      exit={{opacity:0,scale:0.97}}
      whileHover={reduceMotion?undefined:{y:-6}}
      transition={{duration:reduceMotion?0:0.28}}
      onPointerMove={onPointerMove}
      className={`portfolio-card group relative overflow-hidden rounded-xl border bg-stone-900 ${item.featured?'border-amber-300/50 shadow-2xl shadow-amber-950/20':'border-white/10'}`}
    >
      <ResponsiveImage asset={item.image} alt={item.alt} sizes="(min-width: 768px) 25vw, 100vw" className="portfolio-img h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent"/>
      <div className="portfolio-glare absolute inset-0" aria-hidden="true"/>
      <div className="absolute inset-x-0 bottom-0 z-10 p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <p className="inline-flex rounded-full bg-amber-300 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-stone-950">{item.category}</p>
          {item.badge&&<span className="inline-flex rounded-full border border-amber-300/40 bg-black/45 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-amber-100 backdrop-blur">{item.badge}</span>}
        </div>
        <div className="flex items-end justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold leading-tight text-white">{item.title}</h3>
          <p className="shrink-0 font-serif text-2xl font-bold leading-none text-amber-300">{item.price}</p>
        </div>
        <p className="mt-1 line-clamp-2 text-sm leading-6 text-stone-200">{item.subtitle||item.description}</p>
        <button type="button" onClick={()=>onPreview(item)} className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur transition hover:border-amber-300"><ExternalLink size={14}/>Preview</button>
      </div>
    </motion.article>
  );
}

// ─── Portfolio ─────────────────────────────────────────────────────────────────
function Portfolio({ setBooking }) {
  const [active,setActive]=useState('All');
  const [selected,setSelected]=useState(null);
  const filters=['All',...new Set(PORTFOLIO.map(p=>p.category))];
  const filtered=useMemo(()=>(active==='All'?PORTFOLIO:PORTFOLIO.filter(p=>p.category===active)),[active]);
  const portfolioDialogRef=useAccessibleDialog(Boolean(selected),()=>setSelected(null));
  const reduceMotion=useReducedMotion();
  const handleCardPointerMove=(event)=>{
    if(reduceMotion||event.pointerType!=='mouse')return;
    const rect=event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--card-pointer-x',`${event.clientX-rect.left}px`);
    event.currentTarget.style.setProperty('--card-pointer-y',`${event.clientY-rect.top}px`);
  };
  return (
    <section id="portfolio" className="bg-[#11100d] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="Portfolio" title="Weddings, birthdays & more" text="A selection of our work. Follow us on Instagram for our latest coverage."/>
        <FadeIn className="mb-6 flex justify-center">
          <a href="https://drive.google.com/drive/folders/1MC0kGXdctm0YS9N72xjFJMjxd4KgBv9g" target="_blank" rel="noopener noreferrer" className="inline-flex w-full max-w-sm items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 px-5 py-4 text-center text-base font-bold text-stone-950 shadow-lg transition-all duration-300 hover:scale-105 sm:w-auto sm:max-w-none sm:px-12">📸 Check My Complete Portfolio<ExternalLink size={18}/></a>
        </FadeIn>
        <FadeIn className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map(f=><button key={f} type="button" aria-pressed={active===f} onClick={()=>setActive(f)} className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${active===f?'border-amber-300 bg-amber-300 text-stone-950':'border-white/15 bg-white/5 text-stone-200 hover:border-amber-300/50'}`}>{f}</button>)}
        </FadeIn>
        <AdBanner adSlot={PORTFOLIO_AD_SLOT} style={{minWidth:300,height:90}}/>
        <motion.div layout className="grid auto-rows-[260px] gap-4 md:grid-cols-4 md:auto-rows-[300px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((item,index)=>item.type==='package'?(
              <PortfolioPackageCard
                key={item.title}
                item={item}
                reduceMotion={reduceMotion}
                onPointerMove={handleCardPointerMove}
                onPreview={(pkg)=>{trackPortfolioView(pkg.title);setSelected(pkg);}}
              />
            ):(
              <motion.article
                layout key={item.title}
                initial={reduceMotion?false:{opacity:0,scale:0.97}}
                animate={{opacity:1,scale:1}}
                exit={{opacity:0,scale:0.97}}
                whileHover={reduceMotion?undefined:{y:-6}}
                transition={{duration:reduceMotion?0:0.28}}
                onPointerMove={handleCardPointerMove}
                className={`portfolio-card group relative overflow-hidden rounded-xl border border-white/10 bg-stone-900 ${active==='All'&&index===0&&filtered.length>2?'md:col-span-2 md:row-span-2':''}`}
              >
                <ResponsiveImage asset={item.image} alt={item.alt} sizes="(min-width: 768px) 50vw, 100vw" className="portfolio-img h-full w-full object-cover"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"/>
                <div className="portfolio-glare absolute inset-0" aria-hidden="true"/>
                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <p className="mb-2 inline-flex rounded-full bg-amber-300 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-stone-950">{item.category}</p>
                  <h3 className="font-serif text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-stone-200">{item.description}</p>
                  <button type="button" onClick={()=>{trackPortfolioView(item.title);setSelected(item);}} className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur transition hover:border-amber-300"><ExternalLink size={14}/>Preview</button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <FadeIn className="mt-10 text-center">
          <a href={IG_URL} target="_blank" rel="noreferrer" onClick={()=>trackInstagramClick()} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-stone-200 transition hover:border-pink-300/50 hover:text-pink-200"><Instagram size={16}/>See more on Instagram @hariharproductions___mp44</a>
        </FadeIn>
      </div>
      <AnimatePresence>
        {selected&&(
          <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/90 p-0 backdrop-blur-sm sm:items-center sm:p-4" initial={reduceMotion?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}>
            {!reduceMotion&&<motion.div aria-hidden="true" className="portfolio-flash" initial={{opacity:0.72}} animate={{opacity:0}} transition={{duration:0.38,ease:'easeOut'}}/>}
            <motion.div ref={portfolioDialogRef} role="dialog" aria-modal="true" aria-labelledby="portfolio-dialog-title" initial={reduceMotion?false:{scale:0.96,y:40}} animate={{scale:1,y:0}} exit={{scale:0.96,y:40}} transition={{duration:reduceMotion?0:0.28,ease:[0.22,1,0.36,1]}} className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-white/15 bg-[#11100d] sm:rounded-2xl" onClick={e=>e.stopPropagation()}>
              <button type="button" data-autofocus onClick={()=>setSelected(null)} className="absolute right-4 top-4 z-20 grid size-10 place-items-center rounded-full bg-black/70 text-white backdrop-blur hover:bg-black/90" aria-label="Close portfolio preview"><X size={20}/></button>
              <div className="relative h-56 sm:h-72 overflow-hidden">
                <ResponsiveImage asset={selected.image} alt={selected.alt} sizes="(min-width: 640px) 672px, 100vw" className="h-full w-full object-cover"/>
                <div className="absolute inset-0 bg-gradient-to-t from-[#11100d] via-transparent to-transparent"/>
                <span className="absolute bottom-4 left-4 rounded-full bg-amber-300 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-stone-950">{selected.category}</span>
              </div>
              <div className="p-5 sm:p-6">
                <h3 id="portfolio-dialog-title" className="font-serif text-2xl font-semibold text-white sm:text-3xl">{selected.title}</h3>
                {selected.price&&(
                  <div className="mt-3 flex flex-wrap items-center gap-3 rounded-lg border border-amber-300/25 bg-amber-300/[0.07] px-4 py-3">
                    <Star size={15} className="shrink-0 text-amber-300" fill="currentColor"/>
                    <span className="font-serif text-2xl font-bold text-amber-300">{selected.price}</span>
                    {selected.badge&&<span className="rounded-full bg-amber-300 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-stone-950">{selected.badge}</span>}
                  </div>
                )}
                {selected.subtitle&&<p className="mt-3 text-sm font-semibold leading-6 text-amber-100">{selected.subtitle}</p>}
                <p className="mt-2 text-stone-300 leading-7">{selected.description}</p>
                {selected.highlights&&(<div className="mt-4"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">What's included</p><div className="flex flex-wrap gap-2">{selected.highlights.map(h=><span key={h} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-stone-200"><CircleCheck size={11} className="text-amber-300"/>{h}</span>)}</div></div>)}
                {selected.perfectFor&&(<div className="mt-4"><p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Perfect For</p><div className="flex flex-wrap gap-2">{selected.perfectFor.map(h=><span key={h} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-stone-200">{h}</span>)}</div></div>)}
                {selected.packageLabel&&(<div className="mt-4 flex items-center gap-3 rounded-lg border border-amber-300/25 bg-amber-300/[0.07] px-4 py-3"><Star size={15} className="shrink-0 text-amber-300" fill="currentColor"/><span className="text-sm font-semibold text-amber-100">{selected.packageLabel}</span></div>)}
                {selected.note&&<p className="mt-4 rounded-lg border border-amber-300/20 bg-amber-300/[0.06] p-3 text-xs leading-6 text-amber-100">{selected.note}</p>}
                {selected.type==='package'?(
                  <a href={waUrl(selected.waMsg||`Hi Harihar Productions! I saw your ${selected.title} portfolio and want to enquire.`)} target="_blank" rel="noreferrer" onClick={()=>{trackPackageClick(selected.title);trackWhatsAppClick('portfolio_modal_package');}} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-300 py-3 text-sm font-bold text-stone-950 transition hover:bg-amber-200"><MessageCircle size={15}/>{selected.cta||'Enquire'}</a>
                ):(
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <a href={waUrl(selected.waMsg||`Hi Harihar Productions! I saw your ${selected.title} portfolio and want to enquire.`)} target="_blank" rel="noreferrer" onClick={()=>trackWhatsAppClick('portfolio_modal')} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] py-3 text-sm font-semibold text-white transition hover:border-white/30"><MessageCircle size={15}/>Enquire</a>
                    <button type="button" onClick={()=>{setSelected(null);trackBookingOpen('portfolio_modal');setBooking({open:true,context:selected.packageLabel||selected.title});}} className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 py-3 text-sm font-bold text-stone-950 transition hover:bg-amber-200"><Phone size={15}/>Book Now</button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── Packages ──────────────────────────────────────────────────────────────────
function Packages({ setBooking, setQuote }) {
  return (
    <section id="packages" className="bg-[#080706] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="Packages" title="Flexible coverage for every event" text="Wedding photography, Event photography Neemuch, Birthday photography Neemuch, Engagement photography Neemuch and Harihar Productions wedding content creator services with clear package options."/>
        <div className="grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pack,index)=>{
            const isPopular=pack.featured===true;
            const isAddon=pack.featured==='addon';
            const tone=isPopular?'border-amber-300 bg-amber-300 text-stone-950 shadow-2xl shadow-amber-900/20':isAddon?'border-amber-300/50 bg-amber-300/[0.07] text-white shadow-2xl shadow-amber-950/20':'border-white/10 bg-white/[0.04] text-white';
            return (
            <FadeIn key={pack.name} delay={index*0.06}>
              <motion.article whileHover={{y:isPopular?0:-5}} transition={{duration:0.2}} className={`relative h-full overflow-hidden rounded-xl border p-6 ${tone}`}>
                {(isPopular||isAddon)&&<div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl"/>}
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div><h3 className="font-serif text-2xl font-semibold">{pack.name}</h3><p className={`mt-1.5 text-sm leading-6 ${isPopular?'text-stone-700':'text-stone-300'}`}>{pack.bestFor}</p></div>
                  {(isPopular||pack.badge)&&<span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] shrink-0 ${isPopular?'bg-stone-950 text-amber-200':'bg-amber-300 text-stone-950'}`}>{pack.badge||'Popular'}</span>}
                </div>
                <div><p className="font-serif text-5xl font-bold leading-none">{pack.price}</p>{pack.priceNote&&<p className={`mt-1 text-sm italic font-medium ${isPopular?'text-stone-700':'text-stone-400'}`}>{pack.priceNote}</p>}</div>
                <ul className={`mt-5 grid gap-2 ${pack.features.length>6?'max-h-52 overflow-y-auto pr-2':''}`}>
                  {pack.features.map(f=><li key={f} className="flex gap-2.5 text-sm leading-6"><CircleCheck className="mt-0.5 shrink-0" size={16}/><span>{f}</span></li>)}
                </ul>
                {pack.waMsg?(
                  <a href={waUrl(pack.waMsg)} target="_blank" rel="noreferrer" onClick={()=>{trackPackageClick(pack.name);trackWhatsAppClick(`package_${pack.name}`);}}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-bold transition ${isAddon?'bg-amber-300 text-stone-950 hover:bg-amber-200':'bg-white/10 text-white hover:bg-white/20 border border-white/15'}`}>
                    <MessageCircle size={16}/>{pack.cta||'Enquire on WhatsApp'}
                  </a>
                ):(
                  <button type="button" onClick={()=>{trackPackageClick(pack.name);isPopular?(trackBookingOpen('packages'),setBooking({open:true,context:'Wedding Complete Package (₹1,30,000)'})):(trackQuoteRequest(),setQuote({open:true}));}}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-bold transition ${isPopular?'bg-stone-950 text-white hover:bg-stone-800':'bg-white/10 text-white hover:bg-white/20 border border-white/15'}`}>
                    <MessageCircle size={16}/>{isPopular?'Book This Package':'Ask for Quote'}
                  </button>
                )}
              </motion.article>
            </FadeIn>
          );})}
        </div>
        <div className="mt-12"><AdBanner adSlot={PACKAGES_AD_SLOT} style={{minWidth:300,height:90}}/></div>
      </div>
    </section>
  );
}

// ─── How We Work ──────────────────────────────────────────────────────────────
function HowWeWork() {
  return (
    <section className="bg-[#15130f] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="How We Work" title="Expert team. Premium quality. On time."/>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="grid gap-4">
            {STEPS.map((step,i)=>(
              <FadeIn key={step.title} delay={i*0.07}>
                <article className="flex gap-5 rounded-xl border border-white/10 bg-[#080706] p-6 transition hover:border-amber-300/30">
                  <span className="font-serif text-4xl font-bold text-amber-300/70 leading-none pt-1">{step.num}</span>
                  <div><h3 className="font-serif text-2xl font-semibold text-white">{step.title}</h3><p className="mt-2 leading-7 text-stone-300">{step.text}</p></div>
                </article>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.1}>
            <div className="rounded-xl border border-white/10 bg-[#080706] p-7 md:p-9">
              <p className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-amber-300">Total Satisfaction Guaranteed</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[[Clock3,'On Time Delivery','Your memories delivered without delays.'],[Clapperboard,'Photo + Video Team','Dedicated crew for stills and motion.'],[Drone,'Drone Coverage','Aerial perspective where permitted.'],[MapPin,'Neemuch & Beyond','Travel-ready for any location.']].map(([Icon,label,desc])=>(
                  <div key={label} className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4"><Icon className="mt-0.5 shrink-0 text-amber-300" size={20}/><div><p className="font-semibold text-white text-sm">{label}</p><p className="mt-0.5 text-xs text-stone-400">{desc}</p></div></div>
                ))}
              </div>
              <a href={waUrl('Hi Harihar Productions! 📞 I want to discuss my event coverage requirements.')} target="_blank" rel="noreferrer" onClick={()=>trackWhatsAppClick('how_we_work')} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 font-bold text-stone-950 transition hover:bg-amber-200"><Phone size={17}/>Call / WhatsApp: +91 70677 65863</a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <section className="bg-[#080706] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="Client Words" title="Warm, reliable, celebration-focused"/>
        <div className="grid gap-4 md:grid-cols-3">
          {[['Beautiful work and a very friendly team. Every family moment was captured naturally.','Wedding Client','Neemuch'],['The birthday photos looked premium and the video reel was perfect for sharing.','Birthday Event','Neemuch'],['Professional coverage, quick previews and very smooth communication throughout.','Anniversary Shoot','Neemuch']].map(([quote,author,location],i)=>(
            <FadeIn key={author} delay={i*0.06}>
              <motion.figure whileHover={{y:-4}} className="h-full rounded-xl border border-white/10 bg-white/[0.04] p-6 cursor-default">
                <div className="mb-4 flex gap-1 text-amber-300">{Array.from({length:5}).map((_,j)=><Star key={j} size={16} fill="currentColor"/>)}</div>
                <blockquote className="text-base leading-8 text-stone-100">"{quote}"</blockquote>
                <figcaption className="mt-5"><p className="text-sm font-semibold text-stone-200">{author}</p><p className="text-xs text-stone-500 mt-0.5">{location}</p></figcaption>
              </motion.figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open,setOpen]=useState(0);
  const reduceMotion=useReducedMotion();
  return (
    <section className="bg-[#11100d] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading kicker="FAQ" title="Quick answers before booking"/>
        <div className="grid gap-3">
          {FAQS.map(([question,answer],index)=>(
            <FadeIn key={question} delay={index*0.03}>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition hover:border-amber-300/30">
                <button id={`faq-button-${index}`} type="button" aria-expanded={open===index} aria-controls={`faq-panel-${index}`} onClick={()=>setOpen(open===index?-1:index)} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                  <span className="font-serif text-lg font-semibold text-white">{question}</span>
                  <motion.span aria-hidden="true" animate={{rotate:open===index?180:0}} transition={{duration:0.2}}><ChevronDown className="shrink-0 text-amber-300" size={20}/></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open===index&&(<motion.div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`} initial={reduceMotion?false:{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduceMotion?0:0.2}} className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-7 text-stone-300">{answer}</p></motion.div>)}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const handleSubmit=(event)=>{
    event.preventDefault();
    const form=event.currentTarget;
    const formData=new FormData(form);
    const name=formData.get('name');
    const eventType=formData.get('event');
    const date=formData.get('date');
    const location=formData.get('location');
    const message=formData.get('message');
    const whatsappMessage=`Hi Harihar Productions, my name is ${name}. Event: ${eventType}. Date: ${date}. Location: ${location}. ${message}`;
    window.open(waUrl(whatsappMessage),'_blank','noopener,noreferrer');
    trackContactForm();
    void saveEnquiryLead({name,eventType,date,location,message});
  };
  return (
    <section id="contact" className="bg-[#080706] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading kicker="Contact" title="Ready to plan the shoot?" text="Share your event date, location and type. The fastest booking path is WhatsApp."/>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          <FadeIn className="flex flex-col gap-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">Get in Touch</p>
              <div className="grid gap-3">
                <a href={WA_URL} target="_blank" rel="noreferrer" onClick={()=>trackWhatsAppClick('contact_section')} className="flex items-center gap-3 rounded-lg border border-emerald-400/20 bg-emerald-500/10 p-3.5 text-stone-100 transition hover:border-emerald-300/60"><MessageCircle className="text-emerald-300 shrink-0" size={20}/><span><span className="block text-sm font-semibold">WhatsApp</span><span className="text-xs text-stone-300">+91 70677 65863</span></span></a>
                <a href={IG_URL} target="_blank" rel="noreferrer" onClick={()=>trackInstagramClick()} className="flex items-center gap-3 rounded-lg border border-pink-300/20 bg-pink-500/10 p-3.5 text-stone-100 transition hover:border-pink-200/50"><Instagram className="text-pink-200 shrink-0" size={20}/><span><span className="block text-sm font-semibold">Instagram</span><span className="text-xs text-stone-300">@hariharproductions___mp44</span></span></a>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3.5 text-stone-100 transition hover:border-amber-300/40"><Mail className="text-amber-300 shrink-0" size={20}/><span><span className="block text-sm font-semibold">Email</span><span className="text-xs text-stone-300 break-all">{EMAIL}</span></span></a>
                <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3.5 text-stone-100"><MapPin className="text-amber-300 mt-0.5 shrink-0" size={20}/><span><span className="block text-sm font-semibold">Address</span><span className="text-xs text-stone-300">Shop No. 18, 1st Floor, Dhaniram Sagar Complex, Bhageshwar Mandir Road, Neemuch</span></span></div>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10 flex-1 min-h-[200px]">
              <iframe title="Harihar Productions Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29142.0!2d74.8700!3d24.4764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3963153b36ef8b5f%3A0xee6d92dd9dd66e72!2sNeemuch%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1717000000000!5m2!1sen!2sin" width="100%" height="100%" style={{border:0,minHeight:'200px',filter:'invert(90%) hue-rotate(180deg)'}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="rounded-xl border border-white/10 bg-[#15130f] p-6 md:p-8 h-full">
              <p className="mb-5 font-serif text-2xl font-semibold text-white">Send an Enquiry</p>
              <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-semibold text-stone-200">Your Name<input name="name" autoComplete="name" required placeholder="e.g. Rahul Sharma" className="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-stone-500 outline-none transition focus:border-amber-300"/></label>
                  <label className="grid gap-1.5 text-sm font-semibold text-stone-200">Event Type<select name="event" className="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-amber-300"><option>Wedding</option><option>Wedding Content Creation Package</option><option>Event Photography Package</option><option>Pre-Wedding</option><option>Birthday</option><option>Engagement</option><option>Anniversary</option><option>Baby Shower</option><option>Housewarming Ceremony</option><option>Other Event</option></select></label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-semibold text-stone-200">Event Date<input name="date" type="date" className="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-amber-300"/></label>
                  <label className="grid gap-1.5 text-sm font-semibold text-stone-200">Location / Venue<input name="location" autoComplete="address-level2" placeholder="City or venue name" className="rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-stone-500 outline-none transition focus:border-amber-300"/></label>
                </div>
                <label className="grid gap-1.5 text-sm font-semibold text-stone-200">Message<textarea name="message" rows="4" placeholder="Coverage hours, photo/video needs, any special requirements..." className="resize-none rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-stone-500 outline-none transition focus:border-amber-300"/></label>
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-300 px-6 py-4 font-bold text-stone-950 transition hover:bg-amber-200 hover:shadow-lg hover:shadow-amber-300/20"><MessageCircle size={18}/>Send via WhatsApp</button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050403] px-5 py-10 pb-28 md:pb-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3 mb-3"><ResponsiveImage asset={IMAGE_ASSETS.logo} alt="" sizes="40px" className="block h-10 w-10 rounded-full object-cover border border-amber-300/30"/><div><p className="font-serif text-base font-semibold text-white leading-5">Harihar Productions</p><p className="text-[10px] uppercase tracking-[0.28em] text-amber-200">Capturing Moments, Creating Memories</p></div></div>
            <p className="text-sm text-stone-400 leading-6 max-w-xs">Professional photography and videography for weddings, birthdays, anniversaries and all celebrations.</p>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">Quick Links</p>
            <div className="grid gap-2">
              {NAV.map(([label,href])=><a key={href} href={href} className="text-sm text-stone-400 hover:text-amber-200 transition">{label}</a>)}
              <a href="#refer" className="text-sm text-emerald-400 hover:text-emerald-300 transition">💰 Refer & Earn</a>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">Contact</p>
            <div className="grid gap-2.5">
              <a href={`tel:+${PHONE}`} className="flex items-center gap-2 text-sm text-stone-400 hover:text-amber-200 transition"><Phone size={13}/>+91 70677 65863</a>
              <a href={`mailto:${EMAIL}`} className="flex min-w-0 items-center gap-2 break-all text-sm text-stone-400 hover:text-amber-200 transition"><Mail className="shrink-0" size={13}/>{EMAIL}</a>
              <a href={IG_URL} target="_blank" rel="noreferrer" onClick={()=>trackInstagramClick()} className="flex items-center gap-2 text-sm text-stone-400 hover:text-amber-200 transition"><Instagram size={13}/>@hariharproductions___mp44</a>
              <div className="flex items-start gap-2 text-sm text-stone-400"><MapPin size={13} className="mt-0.5 shrink-0"/><span>Shop No. 18, Dhaniram Sagar Complex, Neemuch</span></div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-white/[0.08] pt-6 text-xs text-stone-600">© {new Date().getFullYear()} Harihar Productions, Neemuch, Madhya Pradesh. All rights reserved.</div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-24 right-4 z-50 md:bottom-6 md:right-6">
      <div className="whatsapp-pulse relative">
        <a href={WA_URL} target="_blank" rel="noreferrer" onClick={()=>trackWhatsAppClick('floating_button')} className="grid size-14 place-items-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-900/50 transition hover:scale-110 hover:bg-emerald-400" aria-label="Chat on WhatsApp"><MessageCircle size={26}/></a>
      </div>
    </div>
  );
}

function MobileBar({ setBooking }) {
  return (
    <div className="mobile-bar-safe fixed bottom-0 inset-x-0 z-40 flex items-center gap-2 border-t border-white/10 bg-[#080706]/95 px-4 py-3 backdrop-blur md:hidden">
      <a href={`tel:+${PHONE}`} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] py-3 text-sm font-semibold text-white active:bg-white/15"><Phone size={16}/>Call</a>
      <button type="button" className="flex flex-[2] items-center justify-center gap-2 rounded-full bg-amber-300 py-3 text-sm font-bold text-stone-950 active:bg-amber-400" onClick={()=>{trackBookingOpen('mobile_bar');setBooking({open:true,context:null});}}><MessageCircle size={16}/>Book Now</button>
    </div>
  );
}

// ─── Custom Quote Builder Modal ──────────────────────────────────────────────
const fmt=(n)=>'₹'+n.toLocaleString('en-IN');

function QuoteModal({ quote, setQuote }) {
  const [selected,setSelected]=useState({});
  const [step,setStep]=useState('pick');
  const reduceMotion=useReducedMotion();
  const nameRef=useRef(null),phoneRef=useRef(null),placeRef=useRef(null),eventRef=useRef(null),dateRef=useRef(null);
  const nameErrRef=useRef(null),phoneErrRef=useRef(null),placeErrRef=useRef(null);
  const close=()=>setQuote({open:false});
  const dialogRef=useAccessibleDialog(quote.open,close);
  useEffect(()=>{ if(quote.open){setSelected({});setStep('pick');} },[quote.open]);
  useEffect(()=>{ if(quote.open&&step==='contact')nameRef.current?.focus(); },[quote.open,step]);
  const toggle=(service)=>setSelected(prev=>{const next={...prev};if(next[service.id]){delete next[service.id];}else{next[service.id]={qty:service.hasQuantity?1:1};}return next;});
  const changeQty=(id,delta)=>setSelected(prev=>{if(!prev[id])return prev;const qty=Math.max(1,(prev[id].qty||1)+delta);return {...prev,[id]:{...prev[id],qty}};});
  const selectedCount=Object.keys(selected).length;
  const selectedServices=QUOTE_SERVICES.filter(s=>selected[s.id]).map(s=>{const qty=s.hasQuantity?(selected[s.id].qty||1):1;return {...s,qty,lineTotal:s.price*qty};});
  const total=selectedServices.reduce((sum,item)=>sum+item.lineTotal,0);
  const groups=[...new Set(QUOTE_SERVICES.map(s=>s.group))];
  const clearErr=(iR,eR)=>{if(eR.current){eR.current.textContent='';eR.current.style.display='none';}if(iR.current){iR.current.style.borderColor='';iR.current.setAttribute('aria-invalid','false');}};
  const showErr=(iR,eR,m)=>{if(eR.current){eR.current.textContent=m;eR.current.style.display='block';}if(iR.current){iR.current.style.borderColor='#f87171';iR.current.setAttribute('aria-invalid','true');iR.current.focus();}};
  const handleSend=()=>{
    const name=nameRef.current?.value.trim()||'',phone=phoneRef.current?.value.trim()||'',place=placeRef.current?.value.trim()||'',event=eventRef.current?.value||'Wedding',date=dateRef.current?.value||'';
    let e=false;
    if(!name){showErr(nameRef,nameErrRef,'Please enter your name');e=true;}else clearErr(nameRef,nameErrRef);
    if(!/^[6-9]\d{9}$/.test(phone)){showErr(phoneRef,phoneErrRef,'Enter valid 10-digit number');e=true;}else clearErr(phoneRef,phoneErrRef);
    if(!place){showErr(placeRef,placeErrRef,'Please enter your city or venue');e=true;}else clearErr(placeRef,placeErrRef);
    if(e)return;
    const lines=selectedServices.map(s=>s.hasQuantity?`  • ${s.label} × ${s.qty} @ ${fmt(s.price)} = ${fmt(s.lineTotal)}`:`  • ${s.label} — ${fmt(s.price)}`).join('\n');
    const msg=[`Hi Harihar Productions! 🙏 I've built a custom quote and want to confirm availability.`,``,`*My Custom Package:*`,lines,``,`*Estimated Total: ${fmt(total)}*`,``,`*My Details:*`,`👤 Name: ${name}`,`📱 Mobile: +91 ${phone}`,`📍 Location: ${place}`,`🎉 Event: ${event}`,date?`📅 Date: ${date}`:'',``,`Please confirm pricing and availability. Thank you!`].filter(Boolean).join('\n');
    window.open(waUrl(msg),'_blank','noopener,noreferrer');
    trackBookingSubmit(event);
    void saveEnquiryLead({name,phone,location:place,eventType:event,date,type:'custom_quote',services:selectedServices.map(s=>s.hasQuantity?`${s.label} × ${s.qty} (${fmt(s.lineTotal)})`:s.label),totalEstimate:total});
    close();
  };
  const INP="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3 text-base text-white placeholder:text-stone-500 outline-none focus:border-amber-300 transition-colors";
  const modal=(
    <AnimatePresence>
      {quote.open&&(
        <motion.div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/85 backdrop-blur-sm sm:items-center sm:p-4" initial={reduceMotion?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
          <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="quote-dialog-title" initial={reduceMotion?false:{y:60,opacity:0}} animate={{y:0,opacity:1}} exit={{y:60,opacity:0}} transition={{duration:reduceMotion?0:0.26,ease:[0.22,1,0.36,1]}} className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-white/15 bg-[#15130f] sm:rounded-2xl" style={{maxHeight:'92svh'}} onClick={e=>e.stopPropagation()}>
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                {step==='contact'&&<button type="button" onClick={()=>setStep('pick')} className="grid size-8 place-items-center rounded-full border border-white/15 text-stone-300 hover:text-white" aria-label="Back"><ChevronDown size={16} className="rotate-90"/></button>}
                <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">{step==='pick'?'Build Your Package':'Your Details'}</p><h3 id="quote-dialog-title" className="font-serif text-xl font-semibold text-white">{step==='pick'?'Pick what you need':'Send your quote request'}</h3></div>
              </div>
              <button type="button" onClick={close} className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-stone-300 hover:border-white/40 hover:text-white" aria-label="Close custom quote"><X size={18}/></button>
            </div>
            {step==='pick'&&(
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  {groups.map(group=>(
                    <div key={group} className="mb-5">
                      <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">{group}</p>
                      <div className="grid gap-2">
                        {QUOTE_SERVICES.filter(s=>s.group===group).map(service=>{const isOn=Boolean(selected[service.id]);const qty=selected[service.id]?.qty||1;const lineTotal=service.price*(service.hasQuantity?qty:1);return(
                          <div key={service.id} className={`rounded-xl border px-4 py-3 transition-all ${isOn?'border-amber-300 bg-amber-300/[0.08]':'border-white/10 bg-white/[0.03] hover:border-white/25'}`}>
                            <button type="button" aria-pressed={isOn} onClick={()=>toggle(service)} className="flex w-full items-center gap-3 text-left">
                              <span className={`grid size-5 shrink-0 place-items-center rounded-full border-2 transition-colors ${isOn?'border-amber-300 bg-amber-300':'border-white/30'}`}>{isOn&&<svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="#1a1400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}</span>
                              <span className="flex-1 min-w-0"><span className={`block text-sm font-semibold ${isOn?'text-amber-100':'text-white'}`}>{service.label}</span><span className="block truncate text-xs text-stone-400">{service.desc}</span></span>
                              <span className={`shrink-0 text-sm font-bold tabular-nums ${isOn?'text-amber-300':'text-stone-300'}`}>{service.hasQuantity&&isOn?fmt(lineTotal):fmt(service.price)}</span>
                            </button>
                            {service.hasQuantity&&isOn&&(
                              <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                                <span className="text-xs text-stone-400">{fmt(service.price)} per reel</span>
                                <div className="flex items-center gap-2">
                                  <button type="button" onClick={()=>changeQty(service.id,-1)} disabled={qty<=1} className="grid size-8 place-items-center rounded-full border border-white/15 text-white disabled:opacity-40" aria-label={`Decrease ${service.label} quantity`}>−</button>
                                  <span className="min-w-8 text-center text-sm font-bold text-white">{qty}</span>
                                  <button type="button" onClick={()=>changeQty(service.id,1)} className="grid size-8 place-items-center rounded-full border border-amber-300/40 bg-amber-300/10 text-amber-200" aria-label={`Increase ${service.label} quantity`}>+</button>
                                </div>
                              </div>
                            )}
                          </div>
                        );})}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="shrink-0 border-t border-white/10 bg-[#15130f] px-5 py-4">
                  {selectedCount===0?<p className="mb-3 text-center text-sm text-stone-400">Select services above to build your quote</p>:(
                    <div className="mb-3">
                      <div className="flex flex-wrap gap-1.5 mb-2.5">{selectedServices.map(s=><span key={s.id} className="flex items-center gap-1 rounded-full bg-amber-300/15 px-2.5 py-1 text-xs font-medium text-amber-200">{s.hasQuantity?`${s.label} × ${s.qty}`:s.label}<button type="button" onClick={()=>toggle(s)} aria-label={`Remove ${s.label}`} className="ml-0.5 opacity-60 hover:opacity-100"><X size={10}/></button></span>)}</div>
                      <div className="flex items-center justify-between rounded-lg border border-amber-300/30 bg-amber-300/[0.06] px-4 py-2.5"><span className="text-sm font-semibold text-stone-200">{selectedCount} service{selectedCount!==1?'s':''} selected</span><span className="font-serif text-2xl font-bold text-amber-300">{fmt(total)}</span></div>
                    </div>
                  )}
                  <button type="button" disabled={selectedCount===0} onClick={()=>setStep('contact')} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-300 py-3.5 text-base font-bold text-stone-950 transition hover:bg-amber-200 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed">Continue — {selectedCount===0?'Select services first':fmt(total)}{selectedCount>0&&<ChevronDown size={16} className="-rotate-90"/>}</button>
                </div>
              </div>
            )}
            {step==='contact'&&(
              <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-5">
                <div className="mb-4 flex items-center justify-between rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3"><div><p className="text-xs text-stone-400">{selectedCount} services selected</p><p className="text-sm font-semibold text-white">{selectedServices.map(s=>s.hasQuantity?`${s.label} × ${s.qty}`:s.label).join(', ')}</p></div><span className="font-serif text-2xl font-bold text-amber-300 shrink-0 ml-3">{fmt(total)}</span></div>
                <div className="grid gap-4">
                  <div className="grid gap-1.5"><label htmlFor="quote-name" className="text-sm font-semibold text-stone-200">Your Name *</label><input id="quote-name" ref={nameRef} type="text" autoComplete="name" required aria-describedby="quote-name-error" placeholder="e.g. Rahul Sharma" onInput={()=>clearErr(nameRef,nameErrRef)} className={INP}/><span id="quote-name-error" ref={nameErrRef} role="alert" className="text-xs font-medium text-red-400" style={{display:'none'}}/></div>
                  <div className="grid gap-1.5"><label htmlFor="quote-phone" className="text-sm font-semibold text-stone-200">WhatsApp Number *</label><div className="flex"><span className="inline-flex items-center rounded-l-lg border border-r-0 border-white/20 bg-white/[0.06] px-3 text-sm font-semibold text-stone-300 select-none">+91</span><input id="quote-phone" ref={phoneRef} type="tel" autoComplete="tel" inputMode="numeric" maxLength={10} required aria-describedby="quote-phone-error" placeholder="9876543210" onInput={e=>{const v=e.target.value.replace(/\D/g,'').slice(0,10);if(e.target.value!==v)e.target.value=v;clearErr(phoneRef,phoneErrRef);}} className={`flex-1 rounded-l-none ${INP}`}/></div><span id="quote-phone-error" ref={phoneErrRef} role="alert" className="text-xs font-medium text-red-400" style={{display:'none'}}/></div>
                  <div className="grid gap-1.5"><label htmlFor="quote-place" className="text-sm font-semibold text-stone-200">City / Venue *</label><input id="quote-place" ref={placeRef} type="text" autoComplete="address-level2" required aria-describedby="quote-place-error" placeholder="e.g. Neemuch, Ratlam..." onInput={()=>clearErr(placeRef,placeErrRef)} className={INP}/><span id="quote-place-error" ref={placeErrRef} role="alert" className="text-xs font-medium text-red-400" style={{display:'none'}}/></div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="grid gap-1.5"><label htmlFor="quote-event" className="text-sm font-semibold text-stone-200">Event Type</label><select id="quote-event" ref={eventRef} className={`${INP} cursor-pointer`}><option>Wedding</option><option>Wedding Content Creation Package</option><option>Event Photography Package</option><option>Pre-Wedding</option><option>Birthday</option><option>Engagement</option><option>Anniversary</option><option>Baby Shower</option><option>Housewarming Ceremony</option><option>Reception</option><option>Other</option></select></div>
                    <div className="grid gap-1.5"><label htmlFor="quote-date" className="text-sm font-semibold text-stone-200">Event Date</label><input id="quote-date" ref={dateRef} type="date" className={INP}/></div>
                  </div>
                </div>
                <button type="button" onClick={handleSend} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-300 py-4 text-base font-bold text-stone-950 transition hover:bg-amber-200 active:scale-[0.98]"><MessageCircle size={19}/>Send Quote Request — {fmt(total)}</button>
                <p className="mt-3 mb-2 text-center text-xs text-stone-500">Opens WhatsApp with your selected services and total pre-filled.</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
  return createPortal(modal,document.body);
}

// ─── Booking Modal ────────────────────────────────────────────────────────────
const INPUT_CLS=["w-full rounded-lg border bg-black/40 px-4 py-3.5","text-base text-white placeholder:text-stone-500","outline-none border-white/20","focus:border-amber-300 transition-colors duration-150"].join(' ');

function BookingModal({ booking, setBooking }) {
  const nameRef=useRef(null),phoneRef=useRef(null),placeRef=useRef(null),eventRef=useRef(null),dateRef=useRef(null);
  const reduceMotion=useReducedMotion();
  const nameErrRef=useRef(null),phoneErrRef=useRef(null),placeErrRef=useRef(null);
  const prevNameRef=useRef(null),prevPhoneRef=useRef(null),prevPlaceRef=useRef(null),prevEventRef=useRef(null),prevDateRef=useRef(null);
  const close=()=>setBooking({open:false,context:null});
  const dialogRef=useAccessibleDialog(booking.open,close,nameRef);
  useEffect(()=>{
    if(booking.open){
      setTimeout(()=>{
        [nameRef,phoneRef,placeRef].forEach(r=>{if(r.current)r.current.value='';});
        if(eventRef.current)eventRef.current.value='Wedding';
        if(dateRef.current)dateRef.current.value='';
        if(prevNameRef.current)prevNameRef.current.textContent='your name';
        if(prevPhoneRef.current)prevPhoneRef.current.textContent='mobile number';
        if(prevPlaceRef.current)prevPlaceRef.current.textContent='city / venue';
        if(prevEventRef.current)prevEventRef.current.textContent='Wedding';
        if(prevDateRef.current)prevDateRef.current.textContent='';
        [nameErrRef,phoneErrRef,placeErrRef].forEach(r=>{if(r.current){r.current.textContent='';r.current.style.display='none';}});
        [nameRef,phoneRef,placeRef].forEach(r=>{if(r.current)r.current.style.borderColor='';});
      },50);
    }
  },[booking.open]);
  const upd=()=>{
    if(prevNameRef.current)prevNameRef.current.textContent=nameRef.current?.value||'your name';
    if(prevPhoneRef.current)prevPhoneRef.current.textContent=phoneRef.current?.value||'mobile number';
    if(prevPlaceRef.current)prevPlaceRef.current.textContent=placeRef.current?.value||'city / venue';
    if(prevEventRef.current)prevEventRef.current.textContent=eventRef.current?.value||'Wedding';
    if(prevDateRef.current)prevDateRef.current.textContent=dateRef.current?.value?` · 📅 ${dateRef.current.value}`:'';
  };
  const clearErr=(r,e)=>{if(e.current){e.current.textContent='';e.current.style.display='none';}if(r.current){r.current.style.borderColor='';r.current.setAttribute('aria-invalid','false');}};
  const showErr=(r,e,m)=>{if(e.current){e.current.textContent=m;e.current.style.display='block';}if(r.current){r.current.style.borderColor='#f87171';r.current.setAttribute('aria-invalid','true');r.current.focus();}};
  const handleSubmit=()=>{
    const name=nameRef.current?.value.trim()||'',phone=phoneRef.current?.value.trim()||'',place=placeRef.current?.value.trim()||'',event=eventRef.current?.value||'Wedding',date=dateRef.current?.value||'';
    let hasErr=false;
    if(!name){showErr(nameRef,nameErrRef,'Please enter your name');hasErr=true;}else clearErr(nameRef,nameErrRef);
    if(!/^[6-9]\d{9}$/.test(phone)){showErr(phoneRef,phoneErrRef,'Enter a valid 10-digit mobile number');hasErr=true;}else clearErr(phoneRef,phoneErrRef);
    if(!place){showErr(placeRef,placeErrRef,'Please enter your city or venue');hasErr=true;}else clearErr(placeRef,placeErrRef);
    if(hasErr)return;
    const msg=[`Hi Harihar Productions! 🙏 I want to book photography coverage.`,``,`*My Details:*`,`👤 Name: ${name}`,`📱 Mobile: +91 ${phone}`,`📍 Location: ${place}`,`🎉 Event Type: ${event}`,date?`📅 Event Date: ${date}`:'',booking.context?`📦 Package: ${booking.context}`:'',``,`Please confirm availability. Thank you!`].filter(Boolean).join('\n');
    window.open(waUrl(msg),'_blank','noopener,noreferrer');
    trackBookingSubmit(event);
    void saveEnquiryLead({name,phone,location:place,eventType:event,date,packageContext:booking.context||'',type:'booking_modal'});
    close();
  };
  return (
    <AnimatePresence>
      {booking.open&&(
        <motion.div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/85 backdrop-blur-sm sm:items-center sm:p-4" initial={reduceMotion?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
          <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="booking-dialog-title" initial={reduceMotion?false:{y:64,opacity:0}} animate={{y:0,opacity:1}} exit={{y:64,opacity:0}} transition={{duration:reduceMotion?0:0.28,ease:[0.22,1,0.36,1]}} className="relative w-full max-w-lg overflow-hidden rounded-t-2xl border border-white/15 bg-[#15130f] sm:rounded-2xl" onClick={e=>e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">Quick Booking</p>
                <h3 id="booking-dialog-title" className="mt-1 font-serif text-xl font-semibold text-white sm:text-2xl">Share your details</h3>
                {booking.context&&<p className="mt-1 text-xs text-stone-400">For: <span className="font-semibold text-amber-200">{booking.context}</span></p>}
              </div>
              <button type="button" onClick={close} className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-stone-300 hover:border-white/40 hover:text-white" aria-label="Close"><X size={18}/></button>
            </div>
            <div className="max-h-[75vh] overflow-y-auto px-5 py-5 sm:px-6">
              <div className="grid gap-4">
                <div className="grid gap-1.5"><label htmlFor="booking-name" className="text-sm font-semibold text-stone-200">Your Name *</label><input id="booking-name" ref={nameRef} type="text" autoComplete="name" required aria-describedby="booking-name-error" placeholder="e.g. Rahul Sharma" onInput={()=>{clearErr(nameRef,nameErrRef);upd();}} className={INPUT_CLS}/><span id="booking-name-error" ref={nameErrRef} role="alert" className="text-xs font-medium text-red-400" style={{display:'none'}}/></div>
                <div className="grid gap-1.5"><label htmlFor="booking-phone" className="text-sm font-semibold text-stone-200">WhatsApp Mobile Number *</label><div className="flex"><span className="inline-flex items-center rounded-l-lg border border-r-0 border-white/20 bg-white/[0.06] px-3.5 text-sm font-semibold text-stone-300 select-none">+91</span><input id="booking-phone" ref={phoneRef} type="tel" autoComplete="tel" inputMode="numeric" maxLength={10} required aria-describedby="booking-phone-error" placeholder="9876543210" onInput={e=>{const d=e.target.value.replace(/\D/g,'').slice(0,10);if(e.target.value!==d){const p=e.target.selectionStart-(e.target.value.length-d.length);e.target.value=d;e.target.setSelectionRange(p,p);}clearErr(phoneRef,phoneErrRef);upd();}} className={`flex-1 rounded-l-none ${INPUT_CLS}`}/></div><span id="booking-phone-error" ref={phoneErrRef} role="alert" className="text-xs font-medium text-red-400" style={{display:'none'}}/></div>
                <div className="grid gap-1.5"><label htmlFor="booking-place" className="text-sm font-semibold text-stone-200">City / Venue *</label><input id="booking-place" ref={placeRef} type="text" autoComplete="address-level2" required aria-describedby="booking-place-error" placeholder="e.g. Neemuch, Ratlam, Mandsaur..." onInput={()=>{clearErr(placeRef,placeErrRef);upd();}} className={INPUT_CLS}/><span id="booking-place-error" ref={placeErrRef} role="alert" className="text-xs font-medium text-red-400" style={{display:'none'}}/></div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="grid gap-1.5"><label htmlFor="booking-event" className="text-sm font-semibold text-stone-200">Event Type</label><select id="booking-event" ref={eventRef} onChange={upd} className={`${INPUT_CLS} cursor-pointer`}><option>Wedding</option><option>Wedding Content Creation Package</option><option>Event Photography Package</option><option>Pre-Wedding</option><option>Birthday</option><option>Engagement</option><option>Anniversary</option><option>Baby Shower</option><option>Housewarming Ceremony</option><option>Reception</option><option>Other Event</option></select></div>
                  <div className="grid gap-1.5"><label htmlFor="booking-date" className="text-sm font-semibold text-stone-200">Event Date</label><input id="booking-date" ref={dateRef} type="date" onChange={upd} className={INPUT_CLS}/></div>
                </div>
                <div className="rounded-lg border border-emerald-400/20 bg-emerald-500/[0.07] p-3.5">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-300"><MessageCircle size={12}/>This will send on WhatsApp:</p>
                  <div className="grid gap-0.5 text-xs leading-6 text-stone-400">
                    <span>👤 <span ref={prevNameRef} className="text-white">your name</span></span>
                    <span>📱 +91 <span ref={prevPhoneRef} className="text-white">mobile number</span></span>
                    <span>📍 <span ref={prevPlaceRef} className="text-white">city / venue</span></span>
                    <span>🎉 <span ref={prevEventRef} className="text-white">Wedding</span><span ref={prevDateRef} className="text-white"/></span>
                    {booking.context&&<span>📦 <span className="text-amber-200">{booking.context}</span></span>}
                  </div>
                </div>
              </div>
              <button type="button" onClick={handleSubmit} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-300 py-4 text-base font-bold text-stone-950 transition hover:bg-amber-200 active:scale-[0.98]"><MessageCircle size={20}/>Send Booking Request on WhatsApp</button>
              <p className="mt-3 text-center text-xs text-stone-500">Opens WhatsApp with your details pre-filled. We confirm availability promptly.</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [booking,setBooking]=useState({open:false,context:null});
  const [quote,setQuote]=useState({open:false});
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress/>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <div className="min-h-screen bg-[#080706] text-white">
        <Navbar setBooking={setBooking}/>
        <main id="main-content" tabIndex="-1">
          <Hero/>
          <TrustBar/>
          <Services/>
          <WeddingPackageDetail setBooking={setBooking}/>
          <Portfolio setBooking={setBooking}/>
          <Packages setBooking={setBooking} setQuote={setQuote}/>
          <HowWeWork/>
          <ReferEarn/>
          <Testimonials/>
          <FAQ/>
          <Contact/>
        </main>
        <Footer/>
        <FloatingWhatsApp/>
        <CameraFlashButton/>
        <MobileBar setBooking={setBooking}/>
      </div>
      <BookingModal booking={booking} setBooking={setBooking}/>
      <QuoteModal quote={quote} setQuote={setQuote}/>
    </MotionConfig>
  );
}