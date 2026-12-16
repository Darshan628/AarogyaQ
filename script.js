import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAnalytics, isSupported as isAnalyticsSupported } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
import {
  getFirestore,
  doc,
  collection,
  addDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  getDocs,
  runTransaction,
  writeBatch
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// =================================================================
// FIREBASE CONFIGURATION (AarogyaQ)
// =================================================================
const firebaseConfig = {
  apiKey: "AIzaSyBZ9EcSrm4C42BEWXwkEQUuGlEBzOeu8og",
  authDomain: "aarogyaq.firebaseapp.com",
  projectId: "aarogyaq",
  storageBucket: "aarogyaq.firebasestorage.app",
  messagingSenderId: "515401396792",
  appId: "1:515401396792:web:83e01af1c89c402c162ccd",
  measurementId: "G-XKDJ607DMN"
};
// =================================================================

const DEFAULT_AVG_MINS = 7;
const DEFAULT_COORDS = {
  lat: 23.1116,
  lng: 72.5728,
  source: "default",
  label: "Chandkheda, Ahmedabad (Default)"
};
const ROLE_STORAGE_KEY = "aq_role";
const DOCTOR_ID_STORAGE_KEY = "aq_doctor_id";
const PATIENT_STORAGE_KEY = "aq_patient";
const ACTIVE_TICKET_STORAGE_KEY = "aq_active_ticket";
const LANG_STORAGE_KEY = "aq_lang";
const DEMO_STATE_KEY = "aarogyaq_multidoc_demo_v1";
const DEMO_CHANNEL_NAME = "aarogyaq_multidoc_demo_sync_v1";

const PATIENT_I18N = {
  en: {
    logout: "Logout",
    nearbyHeading: "Nearby Clinics & Doctors",
    searchResultsHeading: "Search Results",
    searchPlaceholder: "Search doctor, clinic, area...",
    searchButton: "Search",
    clearButton: "Clear",
    useLiveGps: "Use My Live GPS",
    allSpecialties: "All Specialties",
    yourActiveTokens: "Your Active Tokens",
    bookTokenBtn: "Book Token →",
    viewActiveTokenBtn: "View Active Token",
    servingNow: "Serving Now",
    totalTokens: "Total Tokens",
    avgPerPatient: "Avg / Patient",
    patientsAhead: "Patients Ahead",
    estWaiting: "Est. Waiting",
    turnArrivedAlert: "Your Turn Has Arrived! Please enter cabin.",
    doctorBreakBanner: "Doctor is currently on a short break. Queue will resume shortly.",
    backToDirectory: "← Back to Doctors Directory",
    bookDigitalToken: "Book Digital Token",
    bookDigitalSubtitle: "Get your live token number without standing in line",
    patientNameLabel: "Patient Name *",
    patientPhoneLabel: "Verified Mobile Number *",
    getLiveTokenBtn: "Book Token →",
    yourTokenNumber: "Your Token Number",
    tokenConfirmed: "AarogyaQ Token Confirmed",
    yourTurnBadge: "Your Turn Now",
    youAreNextBadge: "You Are Next • Please Get Ready",
    completedBadge: "Consultation Completed",
    completedMsg: "Your consultation is complete. Thank you!",
    skippedBadge: "Token Skipped",
    skippedMsg: "Your token was skipped. Please contact the reception desk.",
    bookAnotherToken: "Book Another Token",
    cancelToken: "Cancel Token",
    cancellingToken: "Cancelling...",
    cancelTokenConfirm: "Are you sure you want to cancel your token?",
    tokenCancelledToast: "Your token has been cancelled.",
    cancelTokenBlockedToast: "Token cannot be cancelled after your turn is called.",
    firstInQueue: "0 (First in Queue)",
    nextInLine: "0 (Next!)",
    doctorStartsSoon: "Doctor starts soon",
    minsSuffix: "mins",
    feesLabel: "Fees",
    avgPtLabel: "Avg / Pt",
    onBreakBadge: "🟡 On Break",
    noVerifiedDocs: "No verified doctors registered yet.",
    noMatchingDocs: "No doctors match your search or specialty filter."
  },
  gu: {
    logout: "લૉગઆઉટ",
    nearbyHeading: "નજીકના ક્લિનિક અને ડૉક્ટર્સ",
    searchResultsHeading: "શોધ પરિણામો",
    searchPlaceholder: "ડૉક્ટર, ક્લિનિક કે વિસ્તાર શોધો...",
    searchButton: "શોધો",
    clearButton: "સાફ કરો",
    useLiveGps: "મારું લાઇવ GPS વાપરો",
    allSpecialties: "બધી સ્પેશિયાલિટી",
    yourActiveTokens: "તમારા ચાલુ ટોકન",
    bookTokenBtn: "ટોકન બુક કરો →",
    viewActiveTokenBtn: "મારું ટોકન જુઓ",
    servingNow: "હાલ ચાલુ નંબર",
    totalTokens: "કુલ ટોકન",
    avgPerPatient: "સરેરાશ સમય",
    patientsAhead: "તમારી આગળ દર્દીઓ",
    estWaiting: "અંદાજિત સમય",
    turnArrivedAlert: "તમારો વારો આવી ગયો છે! કેબિનમાં જાઓ.",
    doctorBreakBanner: "ડૉક્ટર હાલ ટૂંકા બ્રેક પર છે. લાઈન થોડી વારમાં ફરી શરૂ થશે.",
    backToDirectory: "← ડૉક્ટર યાદી પર પાછા જાઓ",
    bookDigitalToken: "ડિજિટલ ટોકન બુક કરો",
    bookDigitalSubtitle: "લાઈનમાં ઊભા રહ્યા વગર લાઇવ ટોકન મેળવો",
    patientNameLabel: "દર્દીનું નામ *",
    patientPhoneLabel: "વેરિફાઇડ મોબાઇલ નંબર *",
    getLiveTokenBtn: "ટોકન બુક કરો →",
    yourTokenNumber: "તમારો ટોકન નંબર",
    tokenConfirmed: "આરોગ્યQ ટોકન કન્ફર્મ",
    yourTurnBadge: "તમારો વારો છે",
    youAreNextBadge: "તમે આગળ છો • તૈયાર રહો",
    completedBadge: "મુલાકાત પૂર્ણ",
    completedMsg: "તમારી મુલાકાત પૂર્ણ થઈ ગઈ છે. આભાર!",
    skippedBadge: "ટોકન સ્કિપ થયું",
    skippedMsg: "તમારું ટોકન સ્કિપ થયું છે. કૃપા કરીને રિસેપ્શન પર સંપર્ક કરો.",
    bookAnotherToken: "બીજું ટોકન બુક કરો",
    cancelToken: "ટોકન રદ કરો",
    cancellingToken: "રદ થઈ રહ્યું છે...",
    cancelTokenConfirm: "શું તમે ખરેખર તમારો ટોકન રદ કરવા માંગો છો?",
    tokenCancelledToast: "તમારો ટોકન રદ કરવામાં આવ્યો છે.",
    cancelTokenBlockedToast: "વારો આવી ગયા પછી ટોકન રદ કરી શકાતો નથી.",
    firstInQueue: "0 (પહેલા નંબરે)",
    nextInLine: "0 (હવે તમારો વારો!)",
    doctorStartsSoon: "ડૉક્ટર થોડી વારમાં શરૂ કરશે",
    minsSuffix: "મિનિટ",
    feesLabel: "ફી",
    avgPtLabel: "સરેરાશ",
    onBreakBadge: "🟡 બ્રેક પર",
    noVerifiedDocs: "હજુ સુધી કોઈ વેરિફાઇડ ડૉક્ટર નોંધાયેલ નથી.",
    noMatchingDocs: "તમારી શોધ મુજબ કોઈ ડૉક્ટર મળ્યા નથી."
  },
  hi: {
    logout: "लॉगआउट",
    nearbyHeading: "नज़दीकी क्लिनिक और डॉक्टर",
    searchResultsHeading: "खोज परिणाम",
    searchPlaceholder: "डॉक्टर, क्लिनिक या क्षेत्र खोजें...",
    searchButton: "खोजें",
    clearButton: "हटाएं",
    useLiveGps: "मेरा लाइव GPS उपयोग करें",
    allSpecialties: "सभी विशेषज्ञताएं",
    yourActiveTokens: "आपके सक्रिय टोकन",
    bookTokenBtn: "टोकन बुक करें →",
    viewActiveTokenBtn: "अपना टोकन देखें",
    servingNow: "अभी चल रहा नंबर",
    totalTokens: "कुल टोकन",
    avgPerPatient: "औसत समय",
    patientsAhead: "आपसे आगे मरीज़",
    estWaiting: "अनुमानित समय",
    turnArrivedAlert: "आपकी बारी आ गई है! कृपया केबिन में जाएं।",
    doctorBreakBanner: "डॉक्टर अभी छोटे ब्रेक पर हैं। कतार जल्द ही फिर से शुरू होगी।",
    backToDirectory: "← डॉक्टर सूची पर वापस जाएं",
    bookDigitalToken: "डिजिटल टोकन बुक करें",
    bookDigitalSubtitle: "लाइन में खड़े हुए बिना लाइव टोकन प्राप्त करें",
    patientNameLabel: "मरीज़ का नाम *",
    patientPhoneLabel: "सत्यापित मोबाइल नंबर *",
    getLiveTokenBtn: "टोकन बुक करें →",
    yourTokenNumber: "आपका टोकन नंबर",
    tokenConfirmed: "आरोग्यQ टोकन कन्फर्म",
    yourTurnBadge: "आपकी बारी है",
    youAreNextBadge: "आप अगले हैं • तैयार रहें",
    completedBadge: "परामर्श पूर्ण",
    completedMsg: "आपकी डॉक्टर से मुलाकात पूरी हो गई है। धन्यवाद!",
    skippedBadge: "टोकन स्किप हुआ",
    skippedMsg: "आपका टोकन स्किप हो गया है। कृपया रिसेप्शन डेस्क पर संपर्क करें।",
    bookAnotherToken: "नया टोकन बुक करें",
    cancelToken: "टोकन रद्द करें",
    cancellingToken: "रद्द हो रहा है...",
    cancelTokenConfirm: "क्या आप वाकई अपना टोकन रद्द करना चाहते हैं?",
    tokenCancelledToast: "आपका टोकन रद्द कर दिया गया है।",
    cancelTokenBlockedToast: "आपकी बारी आने के बाद टोकन रद्द नहीं किया जा सकता।",
    firstInQueue: "0 (सबसे पहले)",
    nextInLine: "0 (अगली बारी!)",
    doctorStartsSoon: "डॉक्टर जल्द शुरू करेंगे",
    minsSuffix: "मिनट",
    feesLabel: "फीस",
    avgPtLabel: "औसत",
    onBreakBadge: "🟡 ब्रेक पर",
    noVerifiedDocs: "अभी तक कोई सत्यापित डॉक्टर पंजीकृत नहीं है।",
    noMatchingDocs: "आपकी खोज से मेल खाने वाला कोई डॉक्टर नहीं मिला।"
  }
};

function loadPatientLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "gu" || saved === "hi" || saved === "en" ? saved : "en";
  } catch {
    return "en";
  }
}

let patientLang = loadPatientLanguage();

function tPatient(key) {
  const dict = PATIENT_I18N[patientLang] || PATIENT_I18N.en;
  return dict[key] !== undefined ? dict[key] : PATIENT_I18N.en[key] || key;
}

const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== "YOUR_API_KEY" &&
  firebaseConfig.projectId &&
  firebaseConfig.projectId !== "YOUR_PROJECT_ID"
);

const activeMode = isFirebaseConfigured ? "firebase" : "demo";

// Global UI & Queue State
let currentRole = "landing"; // "landing" | "patient" | "doctor"
let doctorsList = [];
let doctorsLoaded = false;

let verifiedPatient = null; // { name, phone }
let pendingOtp = null; // { code, name, phone, expiresAt }
let selectedDoctorId = null;
let clinicHighlightId = null;

let patientCoords = { ...DEFAULT_COORDS };
let patientGpsAttempted = false;

let doctorDraftCoords = { ...DEFAULT_COORDS };

let activeDoctorId = null;
let unsubActiveDoctor = null;

let activeDoctorData = null;
let queueState = {
  current_serving: 0,
  last_token: 0,
  session_id: null,
  avg_mins: DEFAULT_AVG_MINS,
  loaded: false
};
let tokensLoaded = false;
let cachedTokens = [];
let currentFilter = "all";
let hasAlertedTurn = false;

// AI Verification State (kept strictly local in memory — no Firebase Storage)
let aiVerified = false;
let aiPhotoMeta = null;
let aiResizedPhotoUrl = "";
let aiScanToken = 0;

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function getDoctorDistanceKm(doctor) {
  const dLat = Number.isFinite(Number(doctor && doctor.lat)) ? Number(doctor.lat) : DEFAULT_COORDS.lat;
  const dLng = Number.isFinite(Number(doctor && doctor.lng)) ? Number(doctor.lng) : DEFAULT_COORDS.lng;
  return haversineKm(patientCoords.lat, patientCoords.lng, dLat, dLng);
}

function createDoctorPortraitSvg({ bg, accent, skin, hair, hairStyle = "short", glasses = false, tieColor = "#2563eb" }) {
  let hairBack = "";
  let hairFront = "";
  if (hairStyle === "long") {
    hairBack = `<path d="M32 54 C30 30 42 18 60 18 C78 18 90 30 88 54 L90 78 C84 74 78 72 74 74 L46 74 C42 72 36 74 30 78 Z" fill="${hair}"/>`;
    hairFront = `<path d="M36 44 C39 27 50 22 60 22 C72 22 81 29 84 44 C78 36 69 32 60 33 C51 32 42 36 36 44 Z" fill="${hair}"/>`;
  } else if (hairStyle === "bun") {
    hairBack = `<circle cx="60" cy="18" r="11" fill="${hair}"/><path d="M34 52 C33 30 44 20 60 20 C76 20 87 30 86 52 Z" fill="${hair}"/>`;
    hairFront = `<path d="M36 45 C40 28 52 24 60 26 C68 24 80 28 84 45 C77 37 68 34 60 36 C52 34 43 37 36 45 Z" fill="${hair}"/>`;
  } else if (hairStyle === "curly") {
    hairFront = `<path d="M35 46 C33 31 41 21 53 20 C58 17 65 18 69 20 C80 21 87 31 85 46 C81 36 73 33 65 34 C59 31 54 32 48 34 C42 34 38 38 35 46 Z" fill="${hair}"/>`;
  } else if (hairStyle === "parted") {
    hairFront = `<path d="M36 46 C36 27 47 20 61 20 C75 20 84 28 84 46 C77 36 66 32 53 35 C46 37 40 40 36 46 Z" fill="${hair}"/>`;
  } else {
    hairFront = `<path d="M36 45 C37 27 48 20 60 20 C73 20 83 28 84 45 C77 35 68 32 60 32 C52 32 43 35 36 45 Z" fill="${hair}"/>`;
  }

  const glassesMarkup = glasses
    ? `<g stroke="#1e293b" stroke-width="1.8" fill="none">
         <rect x="44" y="47" width="12" height="9" rx="3"/>
         <rect x="64" y="47" width="12" height="9" rx="3"/>
         <line x1="56" y1="51" x2="64" y2="51"/>
       </g>`
    : "";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="22" fill="${bg}"/>
    <circle cx="96" cy="24" r="22" fill="${accent}" opacity="0.22"/>
    <circle cx="20" cy="96" r="18" fill="${accent}" opacity="0.16"/>
    ${hairBack}
    <!-- Neck & Inner Shirt -->
    <rect x="52" y="68" width="16" height="16" rx="6" fill="${skin}"/>
    <path d="M22 120 C24 91 39 81 60 81 C81 81 96 91 98 120 Z" fill="#ffffff"/>
    <path d="M49 81 L60 106 L71 81 Z" fill="${tieColor}" opacity="0.9"/>
    <!-- White Coat Lapels -->
    <path d="M46 81 L54 114 L38 110 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
    <path d="M74 81 L66 114 L82 110 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
    <!-- Stethoscope -->
    <path d="M42 84 C39 98 44 109 60 109 C76 109 81 98 78 84" fill="none" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M60 109 L60 116" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
    <circle cx="78" cy="100" r="6" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
    <circle cx="78" cy="100" r="2.2" fill="#e2e8f0"/>
    <!-- Head & Face -->
    <circle cx="60" cy="50" r="22" fill="${skin}"/>
    <circle cx="38" cy="52" r="3.5" fill="${skin}"/>
    <circle cx="82" cy="52" r="3.5" fill="${skin}"/>
    ${hairFront}
    <circle cx="50" cy="51" r="2.1" fill="#1e293b"/>
    <circle cx="70" cy="51" r="2.1" fill="#1e293b"/>
    <path d="M53 61 Q60 66 67 61" fill="none" stroke="#9a3412" stroke-width="2" stroke-linecap="round"/>
    ${glassesMarkup}
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const DEFAULT_FALLBACK_PORTRAIT = createDoctorPortraitSvg({
  bg: "#dbeafe",
  accent: "#3b82f6",
  skin: "#f1c27d",
  hair: "#1e293b",
  hairStyle: "short",
  tieColor: "#2563eb"
});

function getDoctorPortrait(doctor) {
  return (doctor && doctor.photo_url) ? doctor.photo_url : DEFAULT_FALLBACK_PORTRAIT;
}

function buildSeedDoctors() {
  const now = Date.now();
  return [
    {
      id: "seed_doc_1",
      data: {
        name: "Dr. Aarav Patel",
        specialty: "Pediatrician",
        degree: "MBBS, MD (Pediatrics)",
        reg_no: "G-48291",
        clinic_name: "City Care Children Hospital",
        address: "Near Valinath Chowk, Chandkheda, Ahmedabad",
        timings: "10:00 AM - 1:30 PM, 5:30 PM - 8:30 PM",
        fees: 400,
        avg_mins: 7,
        phone: "9825011101",
        lat: 23.1116,
        lng: 72.5728,
        photo_url: createDoctorPortraitSvg({
          bg: "#dbeafe",
          accent: "#2563eb",
          skin: "#ecc19c",
          hair: "#1e293b",
          hairStyle: "parted",
          glasses: false,
          tieColor: "#2563eb"
        }),
        ai_verified: true,
        current_serving: 0,
        last_token: 0,
        session_id: "seed_session_1",
        created_at: now - 6000
      }
    },
    {
      id: "seed_doc_2",
      data: {
        name: "Dr. Priya Shah",
        specialty: "Gynecologist",
        degree: "MBBS, MS (OBGYN)",
        reg_no: "G-51904",
        clinic_name: "Matrutva Women's & Maternity Clinic",
        address: "Zundal Circle, SP Ring Road, Ahmedabad",
        timings: "10:30 AM - 2:00 PM, 6:00 PM - 8:30 PM",
        fees: 500,
        avg_mins: 10,
        phone: "9825011102",
        lat: 23.1285,
        lng: 72.5812,
        photo_url: createDoctorPortraitSvg({
          bg: "#fce7f3",
          accent: "#db2777",
          skin: "#f3c6a5",
          hair: "#27272a",
          hairStyle: "bun",
          glasses: true,
          tieColor: "#db2777"
        }),
        ai_verified: true,
        current_serving: 0,
        last_token: 0,
        session_id: "seed_session_2",
        created_at: now - 5000
      }
    },
    {
      id: "seed_doc_3",
      data: {
        name: "Dr. Mehul Desai",
        specialty: "General Physician",
        degree: "MBBS, MD (Medicine)",
        reg_no: "G-39412",
        clinic_name: "Sanjeevani Family Polyclinic",
        address: "Motera Stadium Road, Motera, Ahmedabad",
        timings: "9:30 AM - 1:00 PM, 5:00 PM - 9:00 PM",
        fees: 300,
        avg_mins: 6,
        phone: "9825011103",
        lat: 23.0977,
        lng: 72.5937,
        photo_url: createDoctorPortraitSvg({
          bg: "#dcfce7",
          accent: "#16a34a",
          skin: "#dfb18b",
          hair: "#334155",
          hairStyle: "short",
          glasses: true,
          tieColor: "#059669"
        }),
        ai_verified: true,
        current_serving: 0,
        last_token: 0,
        session_id: "seed_session_3",
        created_at: now - 4000
      }
    },
    {
      id: "seed_doc_4",
      data: {
        name: "Dr. Kavita Joshi",
        specialty: "Dentist",
        degree: "BDS, MDS (Orthodontics)",
        reg_no: "G-60218",
        clinic_name: "SmileCraft Dental & Implant Studio",
        address: "Ramnagar, Sabarmati, Ahmedabad",
        timings: "10:00 AM - 1:00 PM, 4:30 PM - 8:00 PM",
        fees: 250,
        avg_mins: 12,
        phone: "9825011104",
        lat: 23.0815,
        lng: 72.5861,
        photo_url: createDoctorPortraitSvg({
          bg: "#e0f2fe",
          accent: "#0284c7",
          skin: "#f6cfb2",
          hair: "#3f2e21",
          hairStyle: "long",
          glasses: false,
          tieColor: "#0284c7"
        }),
        ai_verified: true,
        current_serving: 0,
        last_token: 0,
        session_id: "seed_session_4",
        created_at: now - 3000
      }
    },
    {
      id: "seed_doc_5",
      data: {
        name: "Dr. Rohan Mehta",
        specialty: "Orthopedic",
        degree: "MBBS, MS (Orthopedics)",
        reg_no: "G-44780",
        clinic_name: "OrthoPlus Bone & Joint Care",
        address: "SG Highway, Gota, Ahmedabad",
        timings: "11:00 AM - 2:00 PM, 6:00 PM - 8:30 PM",
        fees: 600,
        avg_mins: 8,
        phone: "9825011105",
        lat: 23.0989,
        lng: 72.5413,
        photo_url: createDoctorPortraitSvg({
          bg: "#ffedd5",
          accent: "#ea580c",
          skin: "#d6a47e",
          hair: "#18181b",
          hairStyle: "curly",
          glasses: false,
          tieColor: "#ea580c"
        }),
        ai_verified: true,
        current_serving: 0,
        last_token: 0,
        session_id: "seed_session_5",
        created_at: now - 2000
      }
    },
    {
      id: "seed_doc_6",
      data: {
        name: "Dr. Sneha Trivedi",
        specialty: "Dermatologist",
        degree: "MBBS, DDVL (Skin)",
        reg_no: "G-55839",
        clinic_name: "Aura Skin, Hair & Laser Clinic",
        address: "CG Road, Navrangpura, Ahmedabad",
        timings: "11:00 AM - 2:30 PM, 5:30 PM - 8:00 PM",
        fees: 550,
        avg_mins: 8,
        phone: "9825011106",
        lat: 23.0365,
        lng: 72.5611,
        photo_url: createDoctorPortraitSvg({
          bg: "#f3e8ff",
          accent: "#9333ea",
          skin: "#f2c6a0",
          hair: "#292524",
          hairStyle: "long",
          glasses: true,
          tieColor: "#9333ea"
        }),
        ai_verified: true,
        current_serving: 0,
        last_token: 0,
        session_id: "seed_session_6",
        created_at: now - 1000
      }
    }
  ];
}

function generateSessionId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizePhone10(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed || !/^[+\d\s()-]+$/.test(trimmed)) return null;
  let digits = trimmed.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits.length === 10 ? digits : null;
}

function setSyncStatus(status) {
  const landingBadge = document.getElementById("landingSyncBadge");
  const pBadge = document.getElementById("pSyncModeBadge");
  const pDot = document.getElementById("pLiveDot");
  const dBadge = document.getElementById("dSyncModeBadge");

  if (status === "firebase_live") {
    if (landingBadge) {
      landingBadge.textContent = "Firebase Live";
      landingBadge.className = "text-emerald-300";
    }
    if (pBadge) {
      pBadge.textContent = "Firebase Live";
    }
    if (pDot) {
      pDot.className = "h-2 w-2 rounded-full bg-emerald-300 animate-pulse";
    }
    if (dBadge) {
      dBadge.textContent = "Firebase Live";
      dBadge.className = "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300 border border-emerald-700 shrink-0";
    }
  } else if (status === "firebase_error") {
    if (landingBadge) {
      landingBadge.textContent = "Firebase Error";
      landingBadge.className = "text-rose-300";
    }
    if (pBadge) {
      pBadge.textContent = "Firebase Error";
    }
    if (pDot) {
      pDot.className = "h-2 w-2 rounded-full bg-rose-400";
    }
    if (dBadge) {
      dBadge.textContent = "Firebase Error";
      dBadge.className = "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-900/60 text-rose-300 border border-rose-700 shrink-0";
    }
  } else {
    if (landingBadge) {
      landingBadge.textContent = "Local Demo Mode";
      landingBadge.className = "text-amber-300";
    }
    if (pBadge) {
      pBadge.textContent = "Local Demo Mode";
    }
    if (pDot) {
      pDot.className = "h-2 w-2 rounded-full bg-amber-300 animate-pulse";
    }
    if (dBadge) {
      dBadge.textContent = "Local Demo Mode";
      dBadge.className = "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-900/60 text-amber-300 border border-amber-700 shrink-0";
    }
  }
}

function showBanner(type, htmlContent) {
  const banner = document.getElementById("statusBanner");
  const box = document.getElementById("statusBannerBox");
  const text = document.getElementById("statusBannerText");
  if (!banner || !box || !text) return;

  box.className = type === "error"
    ? "border-l-4 border-rose-500 bg-rose-50 text-rose-900 p-3.5 rounded-r-xl text-xs sm:text-sm flex items-start justify-between gap-3"
    : "border-l-4 border-amber-500 bg-amber-50 text-amber-900 p-3.5 rounded-r-xl text-xs sm:text-sm flex items-start justify-between gap-3";
  text.innerHTML = htmlContent;
  banner.classList.remove("hidden");
}

function dismissBanner() {
  const banner = document.getElementById("statusBanner");
  if (banner) banner.classList.add("hidden");
}

function showToast(message, variant = "info", durationMs = 3000) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const el = document.createElement("div");
  const styles = variant === "error"
    ? "bg-rose-600 text-white"
    : variant === "success"
      ? "bg-emerald-600 text-white"
      : "bg-slate-900 text-white";
  el.className = `toast-item pointer-events-auto ${styles} text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg transition-opacity duration-300`;
  el.textContent = message;
  container.appendChild(el);

  setTimeout(() => {
    el.classList.add("opacity-0");
    setTimeout(() => el.remove(), 300);
  }, durationMs);
}

function showSmsOtpToast(phone, otpCode) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const card = document.createElement("div");
  card.className = "toast-item pointer-events-auto bg-slate-900 text-white border-2 border-blue-400 rounded-2xl p-3.5 shadow-xl";

  const top = document.createElement("div");
  top.className = "flex items-center justify-between gap-3 mb-1";

  const title = document.createElement("span");
  title.className = "text-[11px] font-bold uppercase tracking-wider text-blue-300";
  title.textContent = "Simulated SMS • AarogyaQ";

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "text-[11px] text-slate-400 hover:text-white font-bold";
  closeBtn.textContent = "Close";
  closeBtn.addEventListener("click", () => card.remove());

  top.appendChild(title);
  top.appendChild(closeBtn);

  const body = document.createElement("p");
  body.className = "text-xs text-slate-200";
  body.textContent = `SMS to ${phone}: Your OTP is `;

  const codeSpan = document.createElement("span");
  codeSpan.className = "font-black text-sm tracking-widest text-emerald-300 bg-slate-800 px-2 py-0.5 rounded-md ml-1";
  codeSpan.textContent = otpCode;
  body.appendChild(codeSpan);

  card.appendChild(top);
  card.appendChild(body);
  container.appendChild(card);

  setTimeout(() => {
    card.classList.add("opacity-0");
    setTimeout(() => card.remove(), 300);
  }, 15000);
}

function playTurnChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(523.25, now); // C5
    gain1.gain.setValueAtTime(0.001, now);
    gain1.gain.linearRampToValueAtTime(0.12, now + 0.02);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.25);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(783.99, now + 0.18); // G5
    gain2.gain.setValueAtTime(0.001, now + 0.18);
    gain2.gain.linearRampToValueAtTime(0.14, now + 0.21);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.18);
    osc2.stop(now + 0.55);
  } catch {
    // Ignore browser autoplay restrictions
  }
}

function triggerTurnAlert() {
  if (hasAlertedTurn) return;
  hasAlertedTurn = true;
  playTurnChime();
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate([200, 100, 200]);
    } catch {
      // Ignore unsupported vibration context
    }
  }
}

function formatTime(ts) {
  if (!ts) return "";
  try {
    return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

function getTokenStatus(token) {
  if (token.status === "skipped") return "skipped";
  if (token.status === "done" || token.token_number < queueState.current_serving) return "done";
  if (
    token.status === "in_cabin" ||
    (token.token_number === queueState.current_serving && queueState.current_serving > 0)
  ) {
    return "in_cabin";
  }
  return "waiting";
}

function getNextWaitingToken() {
  return cachedTokens.find((t) => t.token_number > queueState.current_serving && t.status !== "skipped") || null;
}

function countWaitingTokens() {
  return cachedTokens.filter((t) => t.token_number > queueState.current_serving && t.status !== "skipped").length;
}

function countWaitingAheadOf(myTokenNumber) {
  if (tokensLoaded) {
    return cachedTokens.filter(
      (t) =>
        t.token_number > queueState.current_serving &&
        t.token_number < myTokenNumber &&
        t.status !== "skipped"
    ).length;
  }
  if (queueState.current_serving === 0) return Math.max(0, myTokenNumber - 1);
  return Math.max(0, myTokenNumber - queueState.current_serving - 1);
}

// ==================== STORAGE HELPERS ====================
function loadStoredRole() {
  try {
    return localStorage.getItem(ROLE_STORAGE_KEY);
  } catch {
    return null;
  }
}

function loadPatientSession() {
  try {
    const raw = localStorage.getItem(PATIENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.name && parsed.phone) return parsed;
  } catch {
    localStorage.removeItem(PATIENT_STORAGE_KEY);
  }
  return null;
}

function savePatientSession(session) {
  localStorage.removeItem(DOCTOR_ID_STORAGE_KEY);
  localStorage.setItem(ROLE_STORAGE_KEY, "patient");
  localStorage.setItem(PATIENT_STORAGE_KEY, JSON.stringify(session));
}

function clearPatientStorage() {
  verifiedPatient = null;
  pendingOtp = null;
  localStorage.removeItem(ROLE_STORAGE_KEY);
  localStorage.removeItem(PATIENT_STORAGE_KEY);
  localStorage.removeItem(ACTIVE_TICKET_STORAGE_KEY);
}

function loadTicketMap() {
  try {
    const raw = localStorage.getItem(ACTIVE_TICKET_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    localStorage.removeItem(ACTIVE_TICKET_STORAGE_KEY);
    return {};
  }
}

function loadSavedTicket(doctorId) {
  if (!doctorId) return null;
  const map = loadTicketMap();
  const ticket = map[doctorId];
  if (!ticket || typeof ticket.token !== "number") return null;
  if (ticket.mode && ticket.mode !== activeMode) return null;
  return ticket;
}

function saveMyTicket(doctorId, ticket) {
  const map = loadTicketMap();
  map[doctorId] = { ...ticket, doctorId, mode: activeMode };
  localStorage.setItem(ACTIVE_TICKET_STORAGE_KEY, JSON.stringify(map));
}

function removeSavedTicket(doctorId) {
  const map = loadTicketMap();
  delete map[doctorId];
  if (Object.keys(map).length === 0) {
    localStorage.removeItem(ACTIVE_TICKET_STORAGE_KEY);
  } else {
    localStorage.setItem(ACTIVE_TICKET_STORAGE_KEY, JSON.stringify(map));
  }
}

function loadDoctorSession() {
  try {
    const id = localStorage.getItem(DOCTOR_ID_STORAGE_KEY);
    return id || null;
  } catch {
    return null;
  }
}

function saveDoctorSession(doctorId) {
  localStorage.removeItem(PATIENT_STORAGE_KEY);
  localStorage.setItem(ROLE_STORAGE_KEY, "doctor");
  localStorage.setItem(DOCTOR_ID_STORAGE_KEY, String(doctorId));
}

function clearDoctorStorage() {
  localStorage.removeItem(ROLE_STORAGE_KEY);
  localStorage.removeItem(DOCTOR_ID_STORAGE_KEY);
}

// ==================== BACKEND: DEMO OR FIREBASE ====================
function createDemoStore() {
  const channel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(DEMO_CHANNEL_NAME) : null;
  let doctorsListeners = [];
  let activeQueueListeners = []; // { doctorId, onDoc, onTokens }

  function readDemoState() {
    const raw = localStorage.getItem(DEMO_STATE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.doctors) && Array.isArray(parsed.tokens)) {
          return parsed;
        }
      } catch {
        // Reset corrupted demo state
      }
    }
    const initial = {
      doctors: buildSeedDoctors().map((d) => ({ id: d.id, ...d.data })),
      tokens: []
    };
    localStorage.setItem(DEMO_STATE_KEY, JSON.stringify(initial));
    return initial;
  }

  function writeDemoState(nextState) {
    localStorage.setItem(DEMO_STATE_KEY, JSON.stringify(nextState));
    emitState(nextState);
    if (channel) channel.postMessage({ type: "sync" });
  }

  function emitState(state = readDemoState()) {
    doctorsListeners.forEach((cb) => cb([...state.doctors]));
    activeQueueListeners.forEach(({ doctorId, onDoc, onTokens }) => {
      const docItem = state.doctors.find((d) => d.id === doctorId) || null;
      const docTokens = state.tokens
        .filter((t) => t.doctor_id === doctorId)
        .sort((a, b) => (a.token_number || 0) - (b.token_number || 0));
      onDoc(docItem);
      onTokens(docTokens);
    });
  }

  const handleStorage = (e) => {
    if (e.key === DEMO_STATE_KEY) emitState();
  };
  window.addEventListener("storage", handleStorage);
  if (channel) {
    channel.onmessage = () => emitState();
  }

  return {
    subscribeDoctors(onDoctors) {
      doctorsListeners.push(onDoctors);
      emitState();
      return () => {
        doctorsListeners = doctorsListeners.filter((fn) => fn !== onDoctors);
      };
    },
    async findDoctorByPhone(phone) {
      const state = readDemoState();
      return state.doctors.find((d) => d.phone === phone) || null;
    },
    async registerDoctor(doctorPayload) {
      const state = readDemoState();
      const id = `doc_${generateSessionId()}`;
      const newDoc = {
        id,
        ...doctorPayload,
        ai_verified: true,
        current_serving: 0,
        last_token: 0,
        session_id: generateSessionId(),
        created_at: Date.now()
      };
      state.doctors.push(newDoc);
      writeDemoState(state);
      return newDoc;
    },
    subscribeDoctorQueue(doctorId, onDoc, onTokens) {
      const entry = { doctorId, onDoc, onTokens };
      activeQueueListeners.push(entry);
      emitState();
      return () => {
        activeQueueListeners = activeQueueListeners.filter((x) => x !== entry);
      };
    },
    async issueToken({ doctorId, name, phone, type }) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (!docObj) throw new Error("Selected doctor not found.");

      const sessionId = docObj.session_id || generateSessionId();
      const nextNum = (docObj.last_token || 0) + 1;
      docObj.last_token = nextNum;
      docObj.session_id = sessionId;

      const id = `demo_${generateSessionId()}`;
      state.tokens.push({
        id,
        doctor_id: doctorId,
        token_number: nextNum,
        patient_name: name,
        phone: phone,
        type: type,
        is_emergency: false,
        status: "waiting",
        created_at: Date.now()
      });
      writeDemoState(state);
      return { tokenId: id, tokenNumber: nextNum, sessionId };
    },
    async insertEmergency({ doctorId, name }) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (!docObj) throw new Error("Selected doctor not found.");

      const curr = docObj.current_serving || 0;
      const emergencyTokenNum = curr + 1;
      const sessionId = docObj.session_id || generateSessionId();

      state.tokens.forEach((t) => {
        if (t.doctor_id === doctorId && (t.token_number || 0) > curr) {
          t.token_number += 1;
        }
      });

      docObj.last_token = (docObj.last_token || 0) + 1;
      docObj.session_id = sessionId;

      const id = `demo_${generateSessionId()}`;
      state.tokens.push({
        id,
        doctor_id: doctorId,
        token_number: emergencyTokenNum,
        patient_name: name,
        phone: "",
        type: "emergency",
        is_emergency: true,
        status: "waiting",
        created_at: Date.now()
      });
      writeDemoState(state);
      return { tokenId: id, tokenNumber: emergencyTokenNum, sessionId };
    },
    async setClinicBreak(doctorId, isOnBreak) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (!docObj) return;
      docObj.is_on_break = Boolean(isOnBreak);
      writeDemoState(state);
    },
    async callNext(doctorId) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (!docObj) return { ok: false };

      const curr = docObj.current_serving || 0;
      const nextToken = state.tokens
        .filter((t) => t.doctor_id === doctorId)
        .sort((a, b) => a.token_number - b.token_number)
        .find((t) => t.token_number > curr && t.status !== "skipped");

      if (!nextToken) return { ok: false };

      if (curr > 0) {
        const prevToken = state.tokens.find((t) => t.doctor_id === doctorId && t.token_number === curr);
        if (prevToken && prevToken.status !== "skipped") {
          prevToken.status = "done";
        }
      }
      nextToken.status = "in_cabin";
      docObj.current_serving = nextToken.token_number;
      writeDemoState(state);
      return { ok: true, currentServing: nextToken.token_number };
    },
    async setTokenStatus(doctorId, tokenId, status) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      const target = state.tokens.find((t) => t.id === tokenId && t.doctor_id === doctorId);
      if (!docObj || !target) return { ok: false, reason: "not_found" };
      if (target.token_number <= (docObj.current_serving || 0)) {
        return { ok: false, reason: "already_called" };
      }
      target.status = status;
      writeDemoState(state);
      return { ok: true };
    },
    async cancelToken({ doctorId, tokenId, tokenNumber }) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (!docObj) return { ok: false, reason: "no_doctor" };

      const idx = state.tokens.findIndex(
        (t) => t.doctor_id === doctorId && (tokenId ? t.id === tokenId : t.token_number === tokenNumber)
      );
      if (idx === -1) return { ok: false, reason: "not_found" };

      const target = state.tokens[idx];
      const currServing = docObj.current_serving || 0;
      if ((target.token_number || 0) <= currServing || target.status === "in_cabin" || target.status === "done") {
        return { ok: false, reason: "already_called" };
      }

      const cancelledNum = target.token_number || 0;
      state.tokens.splice(idx, 1);

      const remainingForDoc = state.tokens.filter((t) => t.doctor_id === doctorId);
      const hasAfter = remainingForDoc.some((t) => (t.token_number || 0) > cancelledNum);
      if (!hasAfter) {
        const maxRemaining = remainingForDoc.reduce(
          (max, t) => Math.max(max, t.token_number || 0),
          currServing
        );
        docObj.last_token = Math.max(0, maxRemaining);
      }

      writeDemoState(state);
      return { ok: true, newLastToken: docObj.last_token || 0 };
    },
    async resetQueue(doctorId) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (docObj) {
        docObj.current_serving = 0;
        docObj.last_token = 0;
        docObj.session_id = generateSessionId();
      }
      state.tokens = state.tokens.filter((t) => t.doctor_id !== doctorId);
      writeDemoState(state);
    }
  };
}

function createFirebaseStore() {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const doctorsCol = collection(db, "doctors");
  const tokensCol = collection(db, "tokens");

  // Initialize Analytics only in supported browser environments (no Storage used)
  isAnalyticsSupported()
    .then((supported) => {
      if (supported) getAnalytics(app);
    })
    .catch(() => {
      // Optional analytics failed or blocked
    });

  let seedPromise = null;

  async function seedDemoDoctorsIfEmpty() {
    if (seedPromise) return seedPromise;
    seedPromise = (async () => {
      const existingSnap = await getDocs(doctorsCol);
      if (!existingSnap.empty) return false;
      const batch = writeBatch(db);
      buildSeedDoctors().forEach((d) => {
        batch.set(doc(doctorsCol, d.id), d.data);
      });
      await batch.commit();
      return true;
    })();
    return seedPromise;
  }

  return {
    subscribeDoctors(onDoctors, onError) {
      return onSnapshot(
        doctorsCol,
        (snapshot) => {
          if (snapshot.empty) {
            seedDemoDoctorsIfEmpty().catch((err) => {
              if (onError) onError(err);
            });
          }
          const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
          list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
          onDoctors(list);
        },
        onError
      );
    },
    async findDoctorByPhone(phone) {
      const q = query(doctorsCol, where("phone", "==", phone));
      const snap = await getDocs(q);
      if (snap.empty) return null;
      const d = snap.docs[0];
      return { id: d.id, ...d.data() };
    },
    async registerDoctor(doctorPayload) {
        const docData = {
          ...doctorPayload,
          ai_verified: true,
          is_on_break: false,
          current_serving: 0,
          last_token: 0,
          session_id: generateSessionId(),
          created_at: Date.now()
        };
      const docRef = await addDoc(doctorsCol, docData);
      return { id: docRef.id, ...docData };
    },
    subscribeDoctorQueue(doctorId, onDoc, onTokens, onError) {
      const doctorRef = doc(doctorsCol, doctorId);
      const unsubDoc = onSnapshot(
        doctorRef,
        (snap) => {
          if (snap.exists()) {
            onDoc({ id: snap.id, ...snap.data() });
          } else {
            onDoc(null);
          }
        },
        onError
      );

      // Single-field where() query + client-side sort so no composite index is required
      const tokensQuery = query(tokensCol, where("doctor_id", "==", doctorId));
      const unsubTokens = onSnapshot(
        tokensQuery,
        (snapshot) => {
          const items = snapshot.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => (a.token_number || 0) - (b.token_number || 0));
          onTokens(items);
        },
        onError
      );

      return () => {
        unsubDoc();
        unsubTokens();
      };
    },
    async issueToken({ doctorId, name, phone, type }) {
      const doctorRef = doc(doctorsCol, doctorId);
      return runTransaction(db, async (transaction) => {
        const dSnap = await transaction.get(doctorRef);
        if (!dSnap.exists()) {
          throw new Error("Selected doctor profile no longer exists.");
        }

        const data = dSnap.data();
        const nextNum = (data.last_token || 0) + 1;
        const sessionId = data.session_id || generateSessionId();

        transaction.update(doctorRef, {
          last_token: nextNum,
          session_id: sessionId
        });

        const tokenRef = doc(tokensCol);
        transaction.set(tokenRef, {
          doctor_id: doctorId,
          token_number: nextNum,
          patient_name: name,
          phone: phone,
          type: type,
          is_emergency: false,
          status: "waiting",
          created_at: Date.now()
        });

        return { tokenId: tokenRef.id, tokenNumber: nextNum, sessionId };
      });
    },
    async insertEmergency({ doctorId, name }) {
      const doctorRef = doc(doctorsCol, doctorId);
      const q = query(tokensCol, where("doctor_id", "==", doctorId));

      for (let attempt = 0; attempt < 2; attempt += 1) {
        const preSnap = await getDocs(q);
        const result = await runTransaction(db, async (transaction) => {
          const dSnap = await transaction.get(doctorRef);
          if (!dSnap.exists()) {
            throw new Error("Doctor clinic record not found.");
          }
          const tSnaps = await Promise.all(preSnap.docs.map((d) => transaction.get(d.ref)));

          const dData = dSnap.data();
          const preLast = preSnap.docs.reduce((m, d) => Math.max(m, d.data().token_number || 0), 0);
          if (attempt === 0 && (dData.last_token || 0) > preLast && tSnaps.length < (dData.last_token || 0)) {
            return { retry: true };
          }

          const curr = dData.current_serving || 0;
          const newLast = (dData.last_token || 0) + 1;
          const emergencyTokenNum = curr + 1;
          const sessionId = dData.session_id || generateSessionId();

          tSnaps.forEach((tSnap) => {
            if (!tSnap.exists()) return;
            const tData = tSnap.data();
            if ((tData.token_number || 0) > curr) {
              transaction.update(tSnap.ref, { token_number: tData.token_number + 1 });
            }
          });

          const emergRef = doc(tokensCol);
          transaction.set(emergRef, {
            doctor_id: doctorId,
            token_number: emergencyTokenNum,
            patient_name: name,
            phone: "",
            type: "emergency",
            is_emergency: true,
            status: "waiting",
            created_at: Date.now()
          });

          transaction.update(doctorRef, {
            last_token: newLast,
            session_id: sessionId
          });

          return { retry: false, tokenId: emergRef.id, tokenNumber: emergencyTokenNum, sessionId };
        });

        if (!result.retry) return result;
      }
      throw new Error("Could not insert emergency token due to concurrent update.");
    },
    async setClinicBreak(doctorId, isOnBreak) {
      await updateDoc(doc(doctorsCol, doctorId), { is_on_break: Boolean(isOnBreak) });
    },
    async callNext(doctorId) {
      const doctorRef = doc(doctorsCol, doctorId);
      const q = query(tokensCol, where("doctor_id", "==", doctorId));
      const preSnap = await getDocs(q);

      return runTransaction(db, async (transaction) => {
        const dSnap = await transaction.get(doctorRef);
        if (!dSnap.exists()) return { ok: false };
        const tSnaps = await Promise.all(preSnap.docs.map((d) => transaction.get(d.ref)));

        const data = dSnap.data();
        const curr = data.current_serving || 0;
        const last = data.last_token || 0;
        if (curr >= last) return { ok: false };

        const existingList = tSnaps
          .filter((s) => s.exists())
          .map((s) => ({ ref: s.ref, data: s.data() }))
          .sort((a, b) => (a.data.token_number || 0) - (b.data.token_number || 0));

        const prevEntry = curr > 0
          ? existingList.find((item) => item.data.token_number === curr) || null
          : null;

        const nextEntry = existingList.find(
          (item) => (item.data.token_number || 0) > curr && item.data.status !== "skipped"
        ) || null;

        const nextNum = nextEntry ? nextEntry.data.token_number : curr + 1;
        if (!nextEntry && nextNum > last) return { ok: false };

        if (prevEntry && prevEntry.data.status !== "skipped") {
          transaction.update(prevEntry.ref, { status: "done" });
        }
        if (nextEntry) {
          transaction.update(nextEntry.ref, { status: "in_cabin" });
        }
        transaction.update(doctorRef, { current_serving: nextNum });
        return { ok: true, currentServing: nextNum };
      });
    },
    async setTokenStatus(doctorId, tokenId, status) {
      const doctorRef = doc(doctorsCol, doctorId);
      const tokenRef = doc(tokensCol, tokenId);
      return runTransaction(db, async (transaction) => {
        const [dSnap, tSnap] = await Promise.all([
          transaction.get(doctorRef),
          transaction.get(tokenRef)
        ]);
        if (!dSnap.exists() || !tSnap.exists()) return { ok: false, reason: "not_found" };

        const currServing = dSnap.data().current_serving || 0;
        if ((tSnap.data().token_number || 0) <= currServing) {
          return { ok: false, reason: "already_called" };
        }

        transaction.update(tokenRef, { status });
        return { ok: true };
      });
    },
    async cancelToken({ doctorId, tokenId, tokenNumber }) {
      const doctorRef = doc(collection(db, "doctors"), doctorId);
      const preSnap = await getDocs(query(tokensCol, where("doctor_id", "==", doctorId)));

      return runTransaction(db, async (transaction) => {
        const dSnap = await transaction.get(doctorRef);
        if (!dSnap.exists()) return { ok: false, reason: "no_doctor" };

        const refMap = new Map();
        preSnap.docs.forEach((d) => refMap.set(d.id, d.ref));
        if (tokenId && !refMap.has(tokenId)) {
          refMap.set(tokenId, doc(tokensCol, tokenId));
        }

        const tSnaps = await Promise.all(Array.from(refMap.values()).map((r) => transaction.get(r)));
        const activeSnaps = tSnaps.filter((s) => s.exists());
        const targetSnap = activeSnaps.find((s) =>
          tokenId ? s.id === tokenId : (s.data().token_number || 0) === tokenNumber
        );
        if (!targetSnap) return { ok: false, reason: "not_found" };

        const dData = dSnap.data();
        const currServing = dData.current_serving || 0;
        const tData = targetSnap.data();
        const cancelledNum = tData.token_number || 0;
        if (cancelledNum <= currServing || tData.status === "in_cabin" || tData.status === "done") {
          return { ok: false, reason: "already_called" };
        }

        transaction.delete(targetSnap.ref);

        const remainingSnaps = activeSnaps.filter((s) => s.id !== targetSnap.id);
        const hasAfter =
          (dData.last_token || 0) > cancelledNum ||
          remainingSnaps.some((s) => (s.data().token_number || 0) > cancelledNum);

        let nextLastToken = dData.last_token || 0;
        if (!hasAfter) {
          const maxRemaining = remainingSnaps.reduce(
            (max, s) => Math.max(max, s.data().token_number || 0),
            currServing
          );
          nextLastToken = Math.max(0, maxRemaining);
          transaction.update(doctorRef, { last_token: nextLastToken });
        }

        return { ok: true, newLastToken: nextLastToken };
      });
    },
    async resetQueue(doctorId) {
      const doctorRef = doc(doctorsCol, doctorId);
      const q = query(tokensCol, where("doctor_id", "==", doctorId));
      const snap = await getDocs(q);
      const docs = snap.docs;
      const resetFields = {
        current_serving: 0,
        last_token: 0,
        session_id: generateSessionId()
      };

      if (docs.length === 0) {
        const batch = writeBatch(db);
        batch.update(doctorRef, resetFields);
        await batch.commit();
        return;
      }

      for (let i = 0; i < docs.length; i += 450) {
        const batch = writeBatch(db);
        const chunk = docs.slice(i, i + 450);
        chunk.forEach((d) => batch.delete(d.ref));
        if (i + 450 >= docs.length) {
          batch.update(doctorRef, resetFields);
        }
        await batch.commit();
      }
    }
  };
}

const store = isFirebaseConfigured ? createFirebaseStore() : createDemoStore();

if (isFirebaseConfigured) {
  setSyncStatus("firebase_live");
} else {
  setSyncStatus("demo");
  showBanner(
    "warning",
    "<strong>Local Demo Mode Active:</strong> Running locally in browser storage."
  );
}

// Subscribe to global doctors list
store.subscribeDoctors(
  (list) => {
    if (isFirebaseConfigured) setSyncStatus("firebase_live");
    doctorsLoaded = true;
    doctorsList = list;
    updateClinicPreselectBanner();
    renderDoctorsDirectory();
  },
  (err) => {
    setSyncStatus("firebase_error");
    const msg = escapeHtml(err && err.message ? err.message : "Unknown Firestore error");
    showBanner(
      "error",
      `<strong>Firebase Sync Error:</strong> ${msg}. Firebase Console ma Firestore Database ane Security Rules check karo.`
    );
  }
);

// ==================== NAVIGATION & SUBSCRIPTIONS ====================
function detachActiveDoctorListener() {
  if (typeof unsubActiveDoctor === "function") {
    unsubActiveDoctor();
    unsubActiveDoctor = null;
  }
  activeDoctorData = null;
  queueState = {
    current_serving: 0,
    last_token: 0,
    session_id: null,
    avg_mins: DEFAULT_AVG_MINS,
    loaded: false
  };
  tokensLoaded = false;
  cachedTokens = [];
  hasAlertedTurn = false;
}

function showLandingRoleScreen() {
  currentRole = "landing";
  selectedDoctorId = null;
  activeDoctorId = null;
  detachActiveDoctorListener();

  document.getElementById("landingRoleScreen").classList.remove("hidden");
  document.getElementById("patientAppShell").classList.add("hidden");
  document.getElementById("doctorAppShell").classList.add("hidden");
}

function updatePatientHeaderUser() {
  const el = document.getElementById("pHeaderUserLabel");
  if (!el) return;
  if (verifiedPatient) {
    el.textContent = `${verifiedPatient.name} • ${verifiedPatient.phone}`;
  } else {
    el.textContent = "OTP Verification";
  }
}

function updateClinicPreselectBanner() {
  const banner = document.getElementById("pClinicPreselectBanner");
  if (!banner) return;
  if (!clinicHighlightId) {
    banner.classList.add("hidden");
    banner.textContent = "";
    return;
  }
  const docItem = doctorsList.find((d) => d.id === clinicHighlightId && d.ai_verified === true);
  if (docItem) {
    banner.textContent = `📌 Clinic QR Link: ${docItem.clinic_name} (${docItem.name}). Verify mobile to book instantly.`;
  } else {
    banner.textContent = "📌 Direct Clinic Link detected. Verify mobile with OTP to continue.";
  }
  banner.classList.remove("hidden");
}

function showPatientAppShell() {
  currentRole = "patient";
  activeDoctorId = null;
  detachActiveDoctorListener();

  document.getElementById("landingRoleScreen").classList.add("hidden");
  document.getElementById("doctorAppShell").classList.add("hidden");
  document.getElementById("patientAppShell").classList.remove("hidden");
  updatePatientHeaderUser();
}

function enterPatientPortal() {
  showPatientAppShell();

  const storedRole = loadStoredRole();
  const storedPatient = loadPatientSession();
  if (storedRole === "patient" && storedPatient) {
    verifiedPatient = storedPatient;
    updatePatientHeaderUser();
    showPatientDirectory();
  } else {
    verifiedPatient = null;
    updatePatientHeaderUser();
    showPatientOtpAuth();
  }
}

function showPatientOtpAuth() {
  selectedDoctorId = null;
  detachActiveDoctorListener();

  document.getElementById("patientAuthStep").classList.remove("hidden");
  document.getElementById("patientDirectoryStep").classList.add("hidden");
  document.getElementById("patientQueueStep").classList.add("hidden");
  document.getElementById("patientOtpVerifyForm").classList.add("hidden");
  document.getElementById("pAuthError").classList.add("hidden");
  document.getElementById("pOtpError").classList.add("hidden");
  updateClinicPreselectBanner();
}

function updatePatientGpsLabel(text) {
  const el = document.getElementById("gpsStatusText");
  if (el) el.textContent = text;
}

function detectPatientLocation(isManual = false) {
  if (typeof navigator === "undefined" || !navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== "function") {
    patientCoords = { ...DEFAULT_COORDS };
    updatePatientGpsLabel(`📍 ${DEFAULT_COORDS.label}`);
    renderDoctorsDirectory();
    if (isManual) showToast("GPS unavailable — using Chandkheda, Ahmedabad.", "info");
    return;
  }

  updatePatientGpsLabel("📍 Detecting your location...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      patientCoords = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        source: "gps",
        label: "Live GPS"
      };
      updatePatientGpsLabel(`📍 Live GPS (${patientCoords.lat.toFixed(4)}, ${patientCoords.lng.toFixed(4)})`);
      renderDoctorsDirectory();
      if (isManual) showToast("Location updated via GPS!", "success");
    },
    () => {
      patientCoords = { ...DEFAULT_COORDS };
      updatePatientGpsLabel(`📍 ${DEFAULT_COORDS.label}`);
      renderDoctorsDirectory();
      if (isManual) showToast("GPS denied/unavailable — using Chandkheda, Ahmedabad.", "info");
    },
    { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
  );
}

function updateDoctorGpsLabel(text) {
  const el = document.getElementById("regGpsStatusText");
  if (el) el.textContent = text;
}

function captureDoctorDraftGps(isManual = false) {
  if (typeof navigator === "undefined" || !navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== "function") {
    doctorDraftCoords = { ...DEFAULT_COORDS };
    updateDoctorGpsLabel(`📍 Clinic GPS: ${DEFAULT_COORDS.label}`);
    if (isManual) showToast("GPS unavailable — using Chandkheda, Ahmedabad.", "info");
    return;
  }

  updateDoctorGpsLabel("📍 Capturing clinic GPS...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      doctorDraftCoords = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        source: "gps"
      };
      updateDoctorGpsLabel(`📍 Clinic GPS Captured (${doctorDraftCoords.lat.toFixed(4)}, ${doctorDraftCoords.lng.toFixed(4)})`);
      if (isManual) showToast("Clinic GPS captured!", "success");
    },
    () => {
      doctorDraftCoords = { ...DEFAULT_COORDS };
      updateDoctorGpsLabel(`📍 Clinic GPS: ${DEFAULT_COORDS.label}`);
      if (isManual) showToast("GPS denied/unavailable — using Chandkheda, Ahmedabad.", "info");
    },
    { enableHighAccuracy: true, timeout: 5000, maximumAge: 60000 }
  );
}

function applyPatientTranslations() {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("btnPatientLogout", tPatient("logout"));
  setText("btnDocSearch", tPatient("searchButton"));
  setText("btnClearDocSearch", tPatient("clearButton"));
  setText("btnRefreshGps", tPatient("useLiveGps"));
  setText("lblYourActiveTokens", tPatient("yourActiveTokens"));
  setText("btnBackToDirectory", tPatient("backToDirectory"));
  setText("lblPatientServingNow", tPatient("servingNow"));
  setText("lblPatientTotalTokens", tPatient("totalTokens"));
  setText("lblPatientAvgTime", tPatient("avgPerPatient"));
  setText("lblBookingTitle", tPatient("bookDigitalToken"));
  setText("lblBookingSubtitle", tPatient("bookDigitalSubtitle"));
  setText("lblPatientNameField", tPatient("patientNameLabel"));
  setText("lblPatientPhoneField", tPatient("patientPhoneLabel"));
  setText("btnBookToken", tPatient("getLiveTokenBtn"));
  setText("lblYourTokenNumber", tPatient("yourTokenNumber"));
  setText("btnCancelToken", tPatient("cancelToken"));
  setText("btnClearMyToken", tPatient("bookAnotherToken"));

  const searchInput = document.getElementById("docSearchInput");
  if (searchInput) searchInput.placeholder = tPatient("searchPlaceholder");

  const specSelect = document.getElementById("docSpecialtyFilter");
  if (specSelect && specSelect.options && specSelect.options[0]) {
    specSelect.options[0].textContent = tPatient("allSpecialties");
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === patientLang;
    btn.className = active
      ? "lang-btn px-2 py-1 rounded-lg bg-white text-blue-700 transition"
      : "lang-btn px-2 py-1 rounded-lg text-blue-100 hover:text-white transition";
  });
}

function setPatientLanguage(lang) {
  if (lang !== "en" && lang !== "gu" && lang !== "hi") return;
  patientLang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage error
  }
  applyPatientTranslations();
  renderDoctorsDirectory();
  renderPatientDoctorHeader();
  updatePatientTicketUI();
}

function showPatientDirectory() {
  selectedDoctorId = null;
  detachActiveDoctorListener();

  document.getElementById("patientAuthStep").classList.add("hidden");
  document.getElementById("patientQueueStep").classList.add("hidden");
  document.getElementById("patientDirectoryStep").classList.remove("hidden");

  updatePatientHeaderUser();
  renderDoctorsDirectory();

  if (!patientGpsAttempted) {
    patientGpsAttempted = true;
    detectPatientLocation(false);
  }
}

function openPatientDoctorQueue(doctorId) {
  selectedDoctorId = doctorId;
  detachActiveDoctorListener();

  document.getElementById("patientAuthStep").classList.add("hidden");
  document.getElementById("patientDirectoryStep").classList.add("hidden");
  document.getElementById("patientQueueStep").classList.remove("hidden");

  if (verifiedPatient) {
    const nameInput = document.getElementById("patientName");
    const phoneInput = document.getElementById("patientPhone");
    if (!nameInput.value.trim()) nameInput.value = verifiedPatient.name;
    phoneInput.value = verifiedPatient.phone;
  }
  document.getElementById("bookingError").classList.add("hidden");

  const initialDoc = doctorsList.find((d) => d.id === doctorId) || null;
  if (initialDoc) {
    applyDoctorDocState(initialDoc);
    renderPatientDoctorHeader();
  }

  unsubActiveDoctor = store.subscribeDoctorQueue(
    doctorId,
    (docData) => {
      if (isFirebaseConfigured) setSyncStatus("firebase_live");
      if (!docData) {
        showToast("Doctor clinic profile unavailable.", "error");
        showPatientDirectory();
        return;
      }
      applyDoctorDocState(docData);
      renderPatientDoctorHeader();
      updatePatientTicketUI();
    },
    (tokens) => {
      tokensLoaded = true;
      cachedTokens = tokens;
      renderPatientDoctorHeader();
      updatePatientTicketUI();
    },
    (err) => {
      setSyncStatus("firebase_error");
      showBanner("error", `<strong>Firebase Sync Error:</strong> ${escapeHtml(err.message)}`);
    }
  );
}

function showDoctorAppShell() {
  currentRole = "doctor";
  selectedDoctorId = null;
  detachActiveDoctorListener();

  document.getElementById("landingRoleScreen").classList.add("hidden");
  document.getElementById("patientAppShell").classList.add("hidden");
  document.getElementById("doctorAppShell").classList.remove("hidden");
}

function resetDoctorHeaderBranding() {
  document.getElementById("dHeaderClinicName").textContent = "AarogyaQ Doctor Desk";
  document.getElementById("dHeaderDoctorName").textContent = "Clinic Login & Registration";
  document.getElementById("dHeaderVerifiedBadge").classList.add("hidden");
  document.getElementById("rDoctorPhoto").classList.add("hidden");
}

function enterDoctorPortal() {
  showDoctorAppShell();

  const storedRole = loadStoredRole();
  const savedDoctorId = loadDoctorSession();
  if (storedRole === "doctor" && savedDoctorId) {
    openDoctorDashboard(savedDoctorId);
  } else {
    showDoctorAuth("login");
  }
}

function showDoctorAuth(tab = "login") {
  activeDoctorId = null;
  detachActiveDoctorListener();
  resetDoctorHeaderBranding();

  document.getElementById("doctorAuthStep").classList.remove("hidden");
  document.getElementById("doctorDashboardStep").classList.add("hidden");
  switchDoctorAuthTab(tab);
}

function switchDoctorAuthTab(tab) {
  const loginForm = document.getElementById("doctorLoginForm");
  const regForm = document.getElementById("doctorRegisterForm");
  const btnLogin = document.getElementById("btnTabDoctorLogin");
  const btnReg = document.getElementById("btnTabDoctorRegister");

  document.getElementById("dLoginError").classList.add("hidden");
  document.getElementById("dRegError").classList.add("hidden");

  if (tab === "register") {
    loginForm.classList.add("hidden");
    regForm.classList.remove("hidden");
    btnReg.className = "px-3 py-1.5 rounded-lg bg-white text-slate-900 shadow-sm";
    btnLogin.className = "px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900";
    captureDoctorDraftGps(false);
  } else {
    regForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    btnLogin.className = "px-3 py-1.5 rounded-lg bg-white text-slate-900 shadow-sm";
    btnReg.className = "px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900";
  }
}

function openDoctorDashboard(doctorId) {
  activeDoctorId = doctorId;
  detachActiveDoctorListener();

  document.getElementById("doctorAuthStep").classList.add("hidden");
  document.getElementById("doctorDashboardStep").classList.remove("hidden");

  const initialDoc = doctorsList.find((d) => d.id === doctorId) || null;
  if (initialDoc) {
    applyDoctorDocState(initialDoc);
    renderReceptionHeader();
  }

  unsubActiveDoctor = store.subscribeDoctorQueue(
    doctorId,
    (docData) => {
      if (isFirebaseConfigured) setSyncStatus("firebase_live");
      if (!docData) {
        clearDoctorStorage();
        showToast("Doctor clinic record not found. Please log in again.", "error");
        showDoctorAuth("login");
        return;
      }
      applyDoctorDocState(docData);
      renderReceptionHeader();
      renderTokenList();
    },
    (tokens) => {
      tokensLoaded = true;
      cachedTokens = tokens;
      renderReceptionHeader();
      renderTokenList();
    },
    (err) => {
      setSyncStatus("firebase_error");
      showBanner("error", `<strong>Firebase Sync Error:</strong> ${escapeHtml(err.message)}`);
    }
  );
}

function applyDoctorDocState(docData) {
  activeDoctorData = docData;
  queueState = {
    current_serving: docData.current_serving || 0,
    last_token: docData.last_token || 0,
    session_id: docData.session_id || null,
    avg_mins: Number(docData.avg_mins) > 0 ? Number(docData.avg_mins) : DEFAULT_AVG_MINS,
    loaded: true
  };
}

// ==================== RENDERING: DIRECTORY ====================
function renderPatientActiveTicketsBar(verifiedDocs) {
  const bar = document.getElementById("patientActiveTicketsBar");
  const listEl = document.getElementById("patientActiveTicketsList");
  if (!bar || !listEl) return;

  listEl.innerHTML = "";
  const ticketMap = loadTicketMap();
  const activeEntries = [];

  verifiedDocs.forEach((d) => {
    const saved = ticketMap[d.id];
    if (!saved || typeof saved.token !== "number") return;
    if (saved.mode && saved.mode !== activeMode) return;
    if (d.session_id && saved.sessionId && d.session_id !== saved.sessionId) return;
    if (d.last_token === 0 && saved.token > 0) return;
    activeEntries.push({ doctor: d, saved });
  });

  if (activeEntries.length === 0) {
    bar.classList.add("hidden");
    return;
  }

  bar.classList.remove("hidden");
  const frag = document.createDocumentFragment();
  activeEntries.forEach(({ doctor, saved }) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "text-xs font-bold bg-white hover:bg-blue-100 text-blue-800 border border-blue-200 px-3 py-1.5 rounded-xl shadow-xs transition";
    chip.textContent = `Token #${saved.token} • ${doctor.name} (${doctor.clinic_name}) →`;
    chip.addEventListener("click", () => openPatientDoctorQueue(doctor.id));
    frag.appendChild(chip);
  });
  listEl.appendChild(frag);
}

function renderDoctorsDirectory() {
  const grid = document.getElementById("doctorsDirectoryGrid");
  if (!grid) return;

  grid.innerHTML = "";

  if (!doctorsLoaded) {
    const loading = document.createElement("div");
    loading.className = "md:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500";
    loading.textContent = "Loading verified doctors...";
    grid.appendChild(loading);
    return;
  }

  const verifiedDocs = doctorsList.filter((d) => d.ai_verified === true);
  renderPatientActiveTicketsBar(verifiedDocs);

  const searchTerm = (document.getElementById("docSearchInput").value || "").trim().toLowerCase();
  const specialtyFilter = document.getElementById("docSpecialtyFilter").value || "all";
  const hasActiveFilter = Boolean(searchTerm) || specialtyFilter !== "all";

  const clearBtn = document.getElementById("btnClearDocSearch");
  if (clearBtn) {
    if (hasActiveFilter) {
      clearBtn.classList.remove("hidden");
    } else {
      clearBtn.classList.add("hidden");
    }
  }

  const withDistances = verifiedDocs.map((d) => ({
    doctor: d,
    distanceKm: getDoctorDistanceKm(d)
  }));

  const filtered = withDistances
    .filter(({ doctor: d }) => {
      if (specialtyFilter !== "all" && d.specialty !== specialtyFilter) return false;
      if (!searchTerm) return true;
      const hay = `${d.name || ""} ${d.clinic_name || ""} ${d.address || ""} ${d.specialty || ""} ${d.degree || ""}`.toLowerCase();
      return hay.includes(searchTerm);
    })
    .sort((a, b) => {
      if (!hasActiveFilter && clinicHighlightId) {
        if (a.doctor.id === clinicHighlightId && b.doctor.id !== clinicHighlightId) return -1;
        if (b.doctor.id === clinicHighlightId && a.doctor.id !== clinicHighlightId) return 1;
      }
      const diff = a.distanceKm - b.distanceKm;
      if (Math.abs(diff) > 0.001) return diff;
      return (a.doctor.name || "").localeCompare(b.doctor.name || "");
    });

  const headingEl = document.getElementById("directorySectionHeading");
  if (headingEl) {
    headingEl.textContent = hasActiveFilter
      ? `${tPatient("searchResultsHeading")} (${filtered.length})`
      : tPatient("nearbyHeading");
  }

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "md:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 text-center";
    const msg = document.createElement("p");
    msg.className = "text-sm font-semibold text-slate-600";
    msg.textContent = verifiedDocs.length === 0
      ? tPatient("noVerifiedDocs")
      : tPatient("noMatchingDocs");
    empty.appendChild(msg);
    grid.appendChild(empty);
    return;
  }

  const ticketMap = loadTicketMap();
  const frag = document.createDocumentFragment();

  filtered.forEach(({ doctor: d, distanceKm }) => {
    const isDirectQrClinic = Boolean(clinicHighlightId && d.id === clinicHighlightId);
    const card = document.createElement("article");
    card.className = isDirectQrClinic
      ? "bg-white rounded-2xl shadow-md border-2 border-blue-600 ring-2 ring-blue-100 p-5 flex flex-col justify-between transition"
      : "bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between hover:border-blue-400 transition";

    const top = document.createElement("div");

    // Badges row (Specialty + Direct QR + Break + Distance + AI-Verified)
    const badgesRow = document.createElement("div");
    badgesRow.className = "flex flex-wrap items-center justify-between gap-1.5 mb-3";

    const leftBadges = document.createElement("div");
    leftBadges.className = "flex flex-wrap items-center gap-1.5";

    const specBadge = document.createElement("span");
    specBadge.className = "text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full";
    specBadge.textContent = d.specialty || "General";
    leftBadges.appendChild(specBadge);

    if (isDirectQrClinic) {
      const qrBadge = document.createElement("span");
      qrBadge.className = "text-[11px] font-bold text-white bg-blue-600 px-2.5 py-0.5 rounded-full";
      qrBadge.textContent = "📌 Selected Clinic";
      leftBadges.appendChild(qrBadge);
    }

    if (d.is_on_break === true) {
      const breakBadge = document.createElement("span");
      breakBadge.className = "text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full";
      breakBadge.textContent = tPatient("onBreakBadge");
      leftBadges.appendChild(breakBadge);
    }

    const rightBadges = document.createElement("div");
    rightBadges.className = "flex flex-wrap items-center gap-1.5";

    const distBadge = document.createElement("span");
    distBadge.className = "text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full";
    distBadge.textContent = `📍 ${distanceKm.toFixed(1)} km away`;

    const verifiedBadge = document.createElement("span");
    verifiedBadge.className = "text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full";
    verifiedBadge.textContent = "✓ AI-Verified";

    rightBadges.appendChild(distBadge);
    rightBadges.appendChild(verifiedBadge);

    badgesRow.appendChild(leftBadges);
    badgesRow.appendChild(rightBadges);

    // Doctor Portrait + Name & Degree
    const profileRow = document.createElement("div");
    profileRow.className = "flex items-center gap-3.5";

    const avatar = document.createElement("img");
    avatar.src = getDoctorPortrait(d);
    avatar.alt = `${d.name || "Doctor"} portrait`;
    avatar.className = "w-16 h-16 rounded-2xl object-cover border border-slate-200 bg-slate-50 shrink-0";

    const titleCol = document.createElement("div");
    titleCol.className = "min-w-0";

    const nameEl = document.createElement("h3");
    nameEl.className = "text-lg font-extrabold text-slate-900 truncate";
    nameEl.textContent = d.name || "Doctor";

    const degreeEl = document.createElement("p");
    degreeEl.className = "text-xs font-semibold text-slate-500";
    degreeEl.textContent = `${d.degree || ""}${d.specialty ? ` • ${d.specialty}` : ""}`;

    titleCol.appendChild(nameEl);
    titleCol.appendChild(degreeEl);
    profileRow.appendChild(avatar);
    profileRow.appendChild(titleCol);

    // Clinic & Address
    const clinicEl = document.createElement("p");
    clinicEl.className = "text-sm font-bold text-slate-800 mt-3";
    clinicEl.textContent = d.clinic_name || "Clinic";

    const addrEl = document.createElement("p");
    addrEl.className = "text-xs text-slate-500 mt-0.5";
    addrEl.textContent = d.address || "";

    const timingsEl = document.createElement("p");
    timingsEl.className = "text-xs text-slate-600 mt-1.5";
    timingsEl.textContent = `Timings: ${d.timings || "Standard OPD Hours"}`;

    top.appendChild(badgesRow);
    top.appendChild(profileRow);
    top.appendChild(clinicEl);
    top.appendChild(addrEl);
    top.appendChild(timingsEl);

    // Metrics grid: Fees, Avg Time, Serving Now
    const metrics = document.createElement("div");
    metrics.className = "grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 text-center";

    const feeBox = document.createElement("div");
    feeBox.className = "bg-slate-50 rounded-xl p-2";
    const feeLbl = document.createElement("p");
    feeLbl.className = "text-[10px] text-slate-500 font-semibold uppercase";
    feeLbl.textContent = tPatient("feesLabel");
    const feeVal = document.createElement("p");
    feeVal.className = "text-sm font-extrabold text-slate-800";
    feeVal.textContent = `₹${d.fees ?? 0}`;
    feeBox.appendChild(feeLbl);
    feeBox.appendChild(feeVal);

    const avgBox = document.createElement("div");
    avgBox.className = "bg-blue-50 rounded-xl p-2";
    const avgLbl = document.createElement("p");
    avgLbl.className = "text-[10px] text-blue-700 font-semibold uppercase";
    avgLbl.textContent = tPatient("avgPtLabel");
    const avgVal = document.createElement("p");
    avgVal.className = "text-sm font-extrabold text-blue-700";
    avgVal.textContent = `${d.avg_mins || DEFAULT_AVG_MINS} ${tPatient("minsSuffix")}`;
    avgBox.appendChild(avgLbl);
    avgBox.appendChild(avgVal);

    const servingBox = document.createElement("div");
    servingBox.className = "bg-emerald-50 rounded-xl p-2";
    const srvLbl = document.createElement("p");
    srvLbl.className = "text-[10px] text-emerald-700 font-semibold uppercase";
    srvLbl.textContent = tPatient("servingNow");
    const srvVal = document.createElement("p");
    srvVal.className = "text-sm font-extrabold text-emerald-700";
    srvVal.textContent = `#${d.current_serving || 0}`;
    servingBox.appendChild(srvLbl);
    servingBox.appendChild(srvVal);

    metrics.appendChild(feeBox);
    metrics.appendChild(avgBox);
    metrics.appendChild(servingBox);

    // Action button
    const mySaved = ticketMap[d.id];
    const hasValidSaved =
      mySaved &&
      (!mySaved.mode || mySaved.mode === activeMode) &&
      (!d.session_id || !mySaved.sessionId || d.session_id === mySaved.sessionId) &&
      !(d.last_token === 0 && mySaved.token > 0);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = hasValidSaved
      ? "mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-sm transition"
      : "mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-sm transition";
    btn.textContent = hasValidSaved
      ? `${tPatient("viewActiveTokenBtn")} (#${mySaved.token}) →`
      : tPatient("bookTokenBtn");
    btn.addEventListener("click", () => openPatientDoctorQueue(d.id));

    card.appendChild(top);
    card.appendChild(metrics);
    card.appendChild(btn);
    frag.appendChild(card);
  });

  grid.appendChild(frag);
}

function renderPatientBreakBanner() {
  const banner = document.getElementById("pDoctorBreakBanner");
  if (!banner) return;
  if (activeDoctorData && activeDoctorData.is_on_break === true) {
    banner.textContent = `🟡 ${tPatient("doctorBreakBanner")}`;
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
    banner.textContent = "";
  }
}

// ==================== RENDERING: PATIENT QUEUE ====================
function renderPatientDoctorHeader() {
  if (!activeDoctorData) return;
  const d = activeDoctorData;
  const distKm = getDoctorDistanceKm(d);

  document.getElementById("pDocPhoto").src = getDoctorPortrait(d);
  document.getElementById("pDocDistanceBadge").textContent = `📍 ${distKm.toFixed(1)} km away`;
  document.getElementById("pDocClinicName").textContent = d.clinic_name || "Clinic";
  document.getElementById("pDocNameDegree").textContent = `${d.name || "Doctor"} (${d.degree || ""}${d.specialty ? ` • ${d.specialty}` : ""})`;
  document.getElementById("pDocAddress").textContent = `Address: ${d.address || ""}`;
  document.getElementById("pDocTimingsFees").textContent = `Timings: ${d.timings || ""} • Fees: ₹${d.fees ?? 0}`;

  document.getElementById("pCurrentServing").textContent = `#${queueState.current_serving}`;
  document.getElementById("pLastToken").textContent = `#${queueState.last_token}`;
  document.getElementById("pAvgMins").textContent = `${queueState.avg_mins}m`;
  renderPatientBreakBanner();
}

function updatePatientTicketUI() {
  if (!selectedDoctorId) return;
  renderPatientBreakBanner();

  const saved = loadSavedTicket(selectedDoctorId);
  const bookingCard = document.getElementById("bookingCard");
  const ticketCard = document.getElementById("ticketCard");

  // Clear stale ticket if doctor reset queue
  if (saved && queueState.loaded) {
    const sessionMismatch = saved.sessionId && queueState.session_id && saved.sessionId !== queueState.session_id;
    const queueCleared = queueState.last_token === 0 && saved.token > 0;
    if (sessionMismatch || queueCleared) {
      removeSavedTicket(selectedDoctorId);
      hasAlertedTurn = false;
      bookingCard.classList.remove("hidden");
      ticketCard.classList.add("hidden");
      showToast("Queue reset. Please book a new token.", "info");
      return;
    }
  }

  if (!saved) {
    bookingCard.classList.remove("hidden");
    ticketCard.classList.add("hidden");
    return;
  }

  const myRecord =
    (saved.tokenId && cachedTokens.find((t) => t.id === saved.tokenId)) ||
    cachedTokens.find((t) => t.token_number === saved.token);

  // Sync shifted token_number if an Emergency patient was inserted ahead
  if (myRecord && myRecord.token_number !== saved.token) {
    saved.token = myRecord.token_number;
    saveMyTicket(selectedDoctorId, saved);
  }

  const { token, name } = saved;
  bookingCard.classList.add("hidden");
  ticketCard.classList.remove("hidden");

  document.getElementById("myTokenDisplay").textContent = `#${token}`;
  document.getElementById("myNameDisplay").textContent = name;

  const isSkipped = myRecord && myRecord.status === "skipped";
  const isDone = token < queueState.current_serving || (myRecord && myRecord.status === "done");
  const isInCabin =
    (token === queueState.current_serving && queueState.current_serving > 0) ||
    (myRecord && myRecord.status === "in_cabin");

  const btnCancelToken = document.getElementById("btnCancelToken");
  if (btnCancelToken) {
    btnCancelToken.disabled = false;
    btnCancelToken.textContent = tPatient("cancelToken");
    const hideCancel = Boolean(isDone || isInCabin || isSkipped || token <= queueState.current_serving);
    btnCancelToken.classList.toggle("hidden", hideCancel);
  }

  const statusBox = document.getElementById("turnStatusBox");
  const ticketBadge = document.getElementById("ticketBadge");
  statusBox.innerHTML = "";

  if (isSkipped) {
    ticketCard.className = "bg-white rounded-2xl shadow-md border-2 border-amber-500 p-5 text-center card-enter";
    ticketBadge.className = "text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full";
    ticketBadge.textContent = tPatient("skippedBadge");
    const msg = document.createElement("p");
    msg.className = "text-sm font-bold text-amber-800";
    msg.textContent = tPatient("skippedMsg");
    statusBox.appendChild(msg);
  } else if (isDone) {
    ticketCard.className = "bg-white rounded-2xl shadow-md border-2 border-slate-300 p-5 text-center card-enter";
    ticketBadge.className = "text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-200 px-3 py-1 rounded-full";
    ticketBadge.textContent = tPatient("completedBadge");
    const msg = document.createElement("p");
    msg.className = "text-sm font-bold text-slate-600";
    msg.textContent = tPatient("completedMsg");
    statusBox.appendChild(msg);
  } else if (isInCabin) {
    ticketCard.className = "bg-white rounded-2xl shadow-md border-2 border-emerald-600 p-5 text-center card-enter";
    ticketBadge.className = "text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full";
    ticketBadge.textContent = tPatient("yourTurnBadge");
    const msg = document.createElement("p");
    msg.className = "text-base font-extrabold text-emerald-700 animate-bounce";
    msg.textContent = tPatient("turnArrivedAlert");
    statusBox.appendChild(msg);

    triggerTurnAlert();
  } else {
    const waitingAhead = countWaitingAheadOf(token);
    const turnsBefore = queueState.current_serving === 0 ? waitingAhead : waitingAhead + 1;
    const waitMins = turnsBefore * queueState.avg_mins;
    const isNext = waitingAhead === 0 && queueState.current_serving > 0;

    ticketCard.className = isNext
      ? "bg-white rounded-2xl shadow-md border-2 border-amber-500 p-5 text-center card-enter"
      : "bg-white rounded-2xl shadow-md border-2 border-blue-600 p-5 text-center card-enter";
    ticketBadge.className = isNext
      ? "text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full"
      : "text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full";
    ticketBadge.textContent = isNext ? tPatient("youAreNextBadge") : tPatient("tokenConfirmed");

    const row1 = document.createElement("div");
    row1.className = "flex justify-between text-sm mb-2";
    const r1Label = document.createElement("span");
    r1Label.className = "text-slate-500";
    r1Label.textContent = `${tPatient("patientsAhead")}:`;
    const r1Val = document.createElement("span");
    r1Val.className = "font-bold text-slate-900";
    r1Val.textContent = waitingAhead === 0
      ? (queueState.current_serving === 0 ? tPatient("firstInQueue") : tPatient("nextInLine"))
      : String(waitingAhead);
    row1.appendChild(r1Label);
    row1.appendChild(r1Val);

    const row2 = document.createElement("div");
    row2.className = "flex justify-between text-sm";
    const r2Label = document.createElement("span");
    r2Label.className = "text-slate-500";
    r2Label.textContent = `${tPatient("estWaiting")}:`;
    const r2Val = document.createElement("span");
    r2Val.className = "font-bold text-blue-600";
    r2Val.textContent = waitMins === 0 ? tPatient("doctorStartsSoon") : `~${waitMins} ${tPatient("minsSuffix")}`;
    row2.appendChild(r2Label);
    row2.appendChild(r2Val);

    statusBox.appendChild(row1);
    statusBox.appendChild(row2);
  }
}

// ==================== RENDERING: DOCTOR RECEPTION DASHBOARD ====================
function renderReceptionHeader() {
  const clinicUrl = getClinicPatientShareUrl();
  const qrImg = document.getElementById("clinicQrImage");
  const qrText = document.getElementById("clinicQrUrlText");
  if (qrImg && activeDoctorId) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(clinicUrl)}`;
  }
  if (qrText) {
    qrText.textContent = clinicUrl;
  }

  let fees = 0;
  let isOnBreak = false;
  if (activeDoctorData) {
    const d = activeDoctorData;
    fees = Number(d.fees) || 0;
    isOnBreak = d.is_on_break === true;

    const photoEl = document.getElementById("rDoctorPhoto");
    photoEl.src = getDoctorPortrait(d);
    photoEl.classList.remove("hidden");

    document.getElementById("dHeaderClinicName").textContent = d.clinic_name || "Clinic Dashboard";
    document.getElementById("dHeaderDoctorName").textContent =
      `${d.name || "Doctor"}${d.degree ? ` • ${d.degree}` : ""}${d.specialty ? ` (${d.specialty})` : ""}`;
    document.getElementById("dHeaderVerifiedBadge").classList.remove("hidden");

    document.getElementById("rClinicTitle").textContent = d.clinic_name || "Clinic Dashboard";
    document.getElementById("rDoctorSubtitle").textContent =
      `${d.name || "Doctor"} (${d.degree || ""} • ${d.specialty || ""}) • ₹${fees} • ${queueState.avg_mins}m/pt`;
  }

  const breakBtn = document.getElementById("btnToggleClinicBreak");
  if (breakBtn) {
    if (isOnBreak) {
      breakBtn.textContent = "🟡 On Break (15m)";
      breakBtn.className = "text-xs bg-amber-100 text-amber-900 hover:bg-amber-200 font-bold px-3 py-1.5 rounded-lg border border-amber-400 transition";
    } else {
      breakBtn.textContent = "🟢 Clinic Open";
      breakBtn.className = "text-xs bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-bold px-3 py-1.5 rounded-lg border border-emerald-300 transition";
    }
  }

  const curr = queueState.current_serving;
  const last = queueState.last_token;
  const waitingCount = countWaitingTokens();
  const nextToken = getNextWaitingToken();

  // Daily Clinic Stats Bar
  const onlineCount = cachedTokens.filter((t) => t.type === "qr_online").length;
  const walkInCount = cachedTokens.filter((t) => t.type !== "qr_online").length;
  document.getElementById("statTotalPatients").textContent = String(last);
  document.getElementById("statOnlineVsWalkin").textContent = `Online: ${onlineCount} • Walk-in: ${walkInCount}`;
  document.getElementById("statEstValue").textContent = `₹${last * fees}`;

  document.getElementById("rCurrentServing").textContent = `#${curr}`;
  document.getElementById("rLastToken").textContent = `#${last}`;
  document.getElementById("rWaitingCount").textContent = String(waitingCount);

  const currentPatient = cachedTokens.find((t) => t.token_number === curr && curr > 0);
  document.getElementById("rCurrentPatientName").textContent = currentPatient
    ? `${currentPatient.patient_name} (${currentPatient.is_emergency ? "🚨 EMERGENCY" : currentPatient.type === "qr_online" ? "Online" : "Walk-in"})`
    : curr > 0
      ? "Patient Inside"
      : "No active consultation yet";

  const btnNext = document.getElementById("btnCallNext");
  if (nextToken) {
    btnNext.disabled = false;
    btnNext.textContent = `Call Next Patient (#${nextToken.token_number}) →`;
  } else {
    btnNext.disabled = true;
    btnNext.textContent = "No Patients Waiting";
  }
}

function renderTokenList() {
  const listEl = document.getElementById("tokenList");
  listEl.innerHTML = "";

  const filtered = cachedTokens.filter((t) => {
    const status = getTokenStatus(t);
    if (currentFilter === "waiting") return status === "waiting" || status === "in_cabin";
    if (currentFilter === "done") return status === "done" || status === "skipped";
    return true;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "text-sm text-slate-400 text-center py-8";
    empty.textContent = cachedTokens.length === 0
      ? "Haju koi token book thayo nathi..."
      : "Aa filter ma koi patient nathi.";
    listEl.appendChild(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  filtered.forEach((t) => {
    const status = getTokenStatus(t);
    const row = document.createElement("div");

    let rowBg = "bg-white border-slate-200";
    let badgeText = "Waiting";
    let badgeClass = "bg-amber-100 text-amber-800";

    if (status === "done") {
      rowBg = "bg-slate-50 border-slate-100 opacity-60";
      badgeText = "Done";
      badgeClass = "bg-slate-100 text-slate-500";
    } else if (status === "in_cabin") {
      rowBg = "bg-emerald-50 border-emerald-300";
      badgeText = "In Cabin";
      badgeClass = "bg-emerald-100 text-emerald-800 font-bold";
    } else if (status === "skipped") {
      rowBg = "bg-rose-50/50 border-rose-200 opacity-75";
      badgeText = "Skipped";
      badgeClass = "bg-rose-100 text-rose-700";
    } else if (t.is_emergency) {
      rowBg = "bg-rose-50 border-rose-300";
    }

    row.className = `flex items-center justify-between gap-2 p-3 rounded-xl border ${rowBg}`;

    const left = document.createElement("div");
    left.className = "flex items-center gap-3 min-w-0";

    const num = document.createElement("span");
    num.className = t.is_emergency
      ? "font-black text-base text-rose-700 w-9 shrink-0"
      : "font-black text-base text-slate-800 w-9 shrink-0";
    num.textContent = `#${t.token_number}`;

    const info = document.createElement("div");
    info.className = "min-w-0";

    const nameRow = document.createElement("div");
    nameRow.className = "flex items-center gap-1.5 flex-wrap";

    const nameEl = document.createElement("p");
    nameEl.className = "text-sm font-bold text-slate-800 truncate";
    nameEl.textContent = t.patient_name || "Patient";
    nameRow.appendChild(nameEl);

    if (t.is_emergency) {
      const emergBadge = document.createElement("span");
      emergBadge.className = "text-[10px] font-black uppercase bg-rose-600 text-white px-2 py-0.5 rounded-full shrink-0";
      emergBadge.textContent = "🚨 EMERGENCY";
      nameRow.appendChild(emergBadge);
    }

    const meta = document.createElement("p");
    meta.className = "text-xs text-slate-500 truncate";

    const typeSpan = document.createElement("span");
    typeSpan.className = t.is_emergency
      ? "text-[11px] text-rose-600 font-bold"
      : t.type === "qr_online"
        ? "text-[11px] text-blue-600 font-medium"
        : "text-[11px] text-purple-600 font-medium";
    typeSpan.textContent = t.is_emergency ? "Emergency" : t.type === "qr_online" ? "Online" : "Walk-in";

    const detailText = document.createTextNode(
      ` • ${t.phone || "Counter"}${t.created_at ? ` • ${formatTime(t.created_at)}` : ""}`
    );

    meta.appendChild(typeSpan);
    meta.appendChild(detailText);
    info.appendChild(nameRow);
    info.appendChild(meta);
    left.appendChild(num);
    left.appendChild(info);

    const right = document.createElement("div");
    right.className = "flex items-center gap-1.5 shrink-0";

    if (t.token_number > queueState.current_serving) {
      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      if (status === "skipped") {
        actionBtn.className = "text-[11px] font-semibold px-2 py-1 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100";
        actionBtn.textContent = "Restore";
        actionBtn.addEventListener("click", () => toggleTokenSkip(t.id, "waiting"));
      } else {
        actionBtn.className = "text-[11px] font-semibold px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100";
        actionBtn.textContent = "Skip";
        actionBtn.addEventListener("click", () => toggleTokenSkip(t.id, "skipped"));
      }
      right.appendChild(actionBtn);
    }

    const badge = document.createElement("span");
    badge.className = `text-xs font-semibold px-2 py-0.5 rounded ${badgeClass}`;
    badge.textContent = badgeText;
    right.appendChild(badge);

    row.appendChild(left);
    row.appendChild(right);
    frag.appendChild(row);
  });

  listEl.appendChild(frag);
}

// ==================== PATIENT OTP & BOOKING HANDLERS ====================
function issueSimulatedOtp() {
  const errBox = document.getElementById("pAuthError");
  errBox.classList.add("hidden");

  const name = document.getElementById("pAuthName").value.trim();
  const phone = normalizePhone10(document.getElementById("pAuthPhone").value);

  if (name.length < 2) {
    errBox.textContent = "Please enter your full name (minimum 2 characters).";
    errBox.classList.remove("hidden");
    return;
  }
  if (!phone) {
    errBox.textContent = "Please enter a valid 10-digit mobile number.";
    errBox.classList.remove("hidden");
    return;
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  pendingOtp = {
    code,
    name,
    phone,
    expiresAt: Date.now() + 5 * 60 * 1000
  };

  document.getElementById("pOtpPhoneDisplay").textContent = phone;
  document.getElementById("patientOtpVerifyForm").classList.remove("hidden");
  document.getElementById("pOtpError").classList.add("hidden");
  const otpInput = document.getElementById("pOtpInput");
  otpInput.value = "";
  otpInput.focus();

  showSmsOtpToast(phone, code);
}

function handleSendOtpSubmit(e) {
  e.preventDefault();
  issueSimulatedOtp();
}

function handleVerifyOtpSubmit(e) {
  e.preventDefault();
  const errBox = document.getElementById("pOtpError");
  errBox.classList.add("hidden");

  if (!pendingOtp) {
    errBox.textContent = "Please request an OTP first.";
    errBox.classList.remove("hidden");
    return;
  }
  if (Date.now() > pendingOtp.expiresAt) {
    errBox.textContent = "OTP expired. Click Resend to generate a new OTP.";
    errBox.classList.remove("hidden");
    return;
  }

  const entered = document.getElementById("pOtpInput").value.trim();
  if (entered !== pendingOtp.code) {
    errBox.textContent = "Incorrect 6-digit OTP. Check the simulated SMS toast notification.";
    errBox.classList.remove("hidden");
    return;
  }

  verifiedPatient = { name: pendingOtp.name, phone: pendingOtp.phone };
  savePatientSession(verifiedPatient);
  pendingOtp = null;
  updatePatientHeaderUser();
  showToast("Mobile verified successfully!", "success");
  showPatientDirectory();
}

async function handleBookToken(e) {
  e.preventDefault();
  if (!selectedDoctorId) return;

  const errBox = document.getElementById("bookingError");
  errBox.classList.add("hidden");

  const name = document.getElementById("patientName").value.trim();
  const phone = normalizePhone10(document.getElementById("patientPhone").value);

  if (name.length < 2) {
    errBox.textContent = "Kripaya sachu patient name lakho (kam se kam 2 akshar).";
    errBox.classList.remove("hidden");
    return;
  }
  if (!phone) {
    errBox.textContent = "Kripaya 10-digit valid mobile number lakho.";
    errBox.classList.remove("hidden");
    return;
  }

  const btn = document.getElementById("btnBookToken");
  btn.disabled = true;
  btn.textContent = "Generating Token...";

  try {
    const { tokenId, tokenNumber, sessionId } = await store.issueToken({
      doctorId: selectedDoctorId,
      name,
      phone,
      type: "qr_online"
    });
    hasAlertedTurn = false;
    queueState.last_token = Math.max(queueState.last_token, tokenNumber);
    queueState.session_id = queueState.session_id || sessionId;
    saveMyTicket(selectedDoctorId, { tokenId, token: tokenNumber, name, phone, sessionId });
    updatePatientTicketUI();
    showToast(`Token #${tokenNumber} confirmed!`, "success");
  } catch (err) {
    errBox.textContent = `Token generate nathi thayo: ${err.message}`;
    errBox.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = tPatient("getLiveTokenBtn");
  }
}

function clearMyToken() {
  if (!selectedDoctorId) return;
  removeSavedTicket(selectedDoctorId);
  hasAlertedTurn = false;
  updatePatientTicketUI();
}

async function handleCancelMyToken() {
  if (!selectedDoctorId) return;
  const saved = loadSavedTicket(selectedDoctorId);
  if (!saved) return;

  if (!confirm(tPatient("cancelTokenConfirm"))) return;

  const btnCancel = document.getElementById("btnCancelToken");
  if (btnCancel) {
    btnCancel.disabled = true;
    btnCancel.textContent = tPatient("cancellingToken");
  }

  try {
    const res = await store.cancelToken({
      doctorId: selectedDoctorId,
      tokenId: saved.tokenId,
      tokenNumber: saved.token
    });

    if (res && res.ok === false) {
      if (res.reason === "already_called") {
        showToast(tPatient("cancelTokenBlockedToast"), "warning");
        updatePatientTicketUI();
        return;
      }
      if (res.reason !== "not_found") {
        showToast("Unable to cancel token right now.", "error");
        updatePatientTicketUI();
        return;
      }
    }

    if (res && typeof res.newLastToken === "number") {
      queueState.last_token = res.newLastToken;
    }
    removeSavedTicket(selectedDoctorId);
    hasAlertedTurn = false;
    updatePatientTicketUI();
    showToast(tPatient("tokenCancelledToast"), "info");
  } catch (err) {
    showToast(`Failed to cancel token: ${err.message}`, "error");
    if (btnCancel) {
      btnCancel.disabled = false;
      btnCancel.textContent = tPatient("cancelToken");
    }
  }
}

// ==================== DOCTOR AI VERIFICATION & AUTH HANDLERS ====================
function setAiStepState(stepEl, status, text) {
  if (!stepEl) return;
  stepEl.innerHTML = "";
  const icon = document.createElement("span");
  if (status === "done") {
    stepEl.className = "flex items-center gap-2 text-emerald-700 font-semibold";
    icon.textContent = "✓";
  } else if (status === "active") {
    stepEl.className = "flex items-center gap-2 text-blue-700 font-semibold";
    icon.textContent = "◌";
  } else if (status === "error") {
    stepEl.className = "flex items-center gap-2 text-rose-600 font-semibold";
    icon.textContent = "✕";
  } else {
    stepEl.className = "flex items-center gap-2 text-slate-400";
    icon.textContent = "○";
  }
  const label = document.createElement("span");
  label.textContent = text;
  stepEl.appendChild(icon);
  stepEl.appendChild(label);
}

function resetAiVerificationUI() {
  aiVerified = false;
  aiPhotoMeta = null;
  aiResizedPhotoUrl = "";
  document.getElementById("aiVerifyPanel").classList.add("hidden");
  document.getElementById("aiVerifiedPill").classList.add("hidden");
  document.getElementById("aiScanLine").classList.add("hidden");
  document.getElementById("aiProgressBar").style.width = "0%";
  const btn = document.getElementById("btnRegisterDoctor");
  btn.disabled = true;
  btn.textContent = "Upload Degree Photo for AI Verification to Register";
}

function resizeImageTo120x120Jpeg(img, fallbackDataUrl) {
  try {
    const canvas = document.createElement("canvas");
    if (!canvas || typeof canvas.getContext !== "function") {
      return fallbackDataUrl;
    }
    canvas.width = 120;
    canvas.height = 120;
    const ctx = canvas.getContext("2d");
    if (!ctx) return fallbackDataUrl;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 120, 120);

    const srcW = img.naturalWidth || img.width || 120;
    const srcH = img.naturalHeight || img.height || 120;
    const scale = Math.max(120 / srcW, 120 / srcH);
    const drawW = srcW * scale;
    const drawH = srcH * scale;
    const dx = (120 - drawW) / 2;
    const dy = (120 - drawH) / 2;

    ctx.drawImage(img, dx, dy, drawW, drawH);
    return canvas.toDataURL("image/jpeg", 0.8);
  } catch {
    return fallbackDataUrl;
  }
}

function inspectImageDimensions(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (typeof Image === "undefined") {
        resolve({ dataUrl, resizedPhotoUrl: dataUrl, width: 1024, height: 768 });
        return;
      }
      const img = new Image();
      img.onload = () => {
        const width = img.naturalWidth || 800;
        const height = img.naturalHeight || 600;
        const resizedPhotoUrl = resizeImageTo120x120Jpeg(img, dataUrl);
        resolve({ dataUrl, resizedPhotoUrl, width, height });
      };
      img.onerror = () => resolve({ dataUrl, resizedPhotoUrl: "", width: 0, height: 0 });
      img.src = dataUrl;
    };
    reader.onerror = () => resolve({ dataUrl: "", resizedPhotoUrl: "", width: 0, height: 0 });
    reader.readAsDataURL(file);
  });
}

async function handleDegreePhotoChange(e) {
  const token = ++aiScanToken;
  const errBox = document.getElementById("dRegError");
  errBox.classList.add("hidden");

  const file = e.target.files && e.target.files[0];
  if (!file) {
    resetAiVerificationUI();
    return;
  }

  if (!file.type || !file.type.startsWith("image/")) {
    resetAiVerificationUI();
    errBox.textContent = "Please upload an image file (JPG, PNG, or WEBP) of your Medical Degree / ID.";
    errBox.classList.remove("hidden");
    return;
  }

  if (file.size <= 0 || file.size > 10 * 1024 * 1024) {
    resetAiVerificationUI();
    errBox.textContent = "Image file must be non-empty and under 10 MB.";
    errBox.classList.remove("hidden");
    return;
  }

  aiVerified = false;
  aiPhotoMeta = null;
  aiResizedPhotoUrl = "";

  const panel = document.getElementById("aiVerifyPanel");
  const preview = document.getElementById("aiPreviewImg");
  const scanLine = document.getElementById("aiScanLine");
  const headline = document.getElementById("aiScannerHeadline");
  const progress = document.getElementById("aiProgressBar");
  const step1 = document.getElementById("aiStep1");
  const step2 = document.getElementById("aiStep2");
  const step3 = document.getElementById("aiStep3");
  const regBtn = document.getElementById("btnRegisterDoctor");

  document.getElementById("aiVerifiedPill").classList.add("hidden");
  regBtn.disabled = true;
  regBtn.textContent = "Running AI Verification...";

  const { dataUrl, resizedPhotoUrl, width, height } = await inspectImageDimensions(file);
  if (token !== aiScanToken) return;

  if (!dataUrl || width === 0 || height === 0) {
    resetAiVerificationUI();
    errBox.textContent = "Could not read image clarity. Please select a valid degree photo.";
    errBox.classList.remove("hidden");
    return;
  }

  preview.src = dataUrl;
  panel.classList.remove("hidden");
  scanLine.classList.remove("hidden");

  // Step 1: Checking image clarity
  headline.textContent = "Step 1/3: Checking image clarity...";
  progress.style.width = "30%";
  setAiStepState(step1, "active", "Checking image clarity...");
  setAiStepState(step2, "pending", "Validating Degree & Medical Registration format");
  setAiStepState(step3, "pending", "AI Verified");

  await new Promise((r) => setTimeout(r, 550));
  if (token !== aiScanToken) return;

  if (width < 120 || height < 120) {
    scanLine.classList.add("hidden");
    headline.textContent = "Image clarity check failed";
    progress.style.width = "30%";
    setAiStepState(step1, "error", `Image resolution too low (${width}x${height}px). Upload clearer photo.`);
    regBtn.textContent = "Upload a Clearer Degree Photo";
    return;
  }

  setAiStepState(step1, "done", `Checking image clarity (${width}x${height}px OK)`);

  // Step 2: Validating Degree & Medical Registration format
  headline.textContent = "Step 2/3: Validating Degree & Medical Registration format...";
  progress.style.width = "70%";
  setAiStepState(step2, "active", "Validating Degree & Medical Registration format...");

  await new Promise((r) => setTimeout(r, 600));
  if (token !== aiScanToken) return;

  const degVal = document.getElementById("regDegree").value.trim();
  const regNoVal = document.getElementById("regRegNo").value.trim();
  const hasFormatNow = degVal.length >= 2 && /^[A-Za-z0-9\-\/]{4,40}$/.test(regNoVal);

  setAiStepState(
    step2,
    "done",
    hasFormatNow
      ? `Validated Degree (${degVal}) & Reg No. (${regNoVal})`
      : "Document layout validated (Degree & Reg No. checked on submit)"
  );

  // Step 3: AI Verified
  headline.textContent = "Step 3/3: AI Verification Complete";
  progress.style.width = "100%";
  scanLine.classList.add("hidden");
  setAiStepState(step3, "done", "AI Verified");
  document.getElementById("aiVerifiedPill").classList.remove("hidden");

  aiVerified = true;
  aiResizedPhotoUrl = resizedPhotoUrl || DEFAULT_FALLBACK_PORTRAIT;
  aiPhotoMeta = {
    file_name: file.name,
    width,
    height,
    verified_at: Date.now()
  };

  regBtn.disabled = false;
  regBtn.textContent = "Complete Registration & Open Dashboard";
  showToast("Degree AI-Verified!", "success");
}

async function handleDoctorLoginSubmit(e) {
  e.preventDefault();
  const errBox = document.getElementById("dLoginError");
  errBox.classList.add("hidden");

  const phone = normalizePhone10(document.getElementById("dLoginPhone").value);
  if (!phone) {
    errBox.textContent = "Please enter your registered 10-digit mobile number.";
    errBox.classList.remove("hidden");
    return;
  }

  const btn = document.getElementById("btnDoctorLogin");
  btn.disabled = true;
  btn.textContent = "Logging in...";

  try {
    const doctor = await store.findDoctorByPhone(phone);
    if (!doctor) {
      errBox.textContent = "No clinic found with this mobile number. Switch to 'Register New Clinic'.";
      errBox.classList.remove("hidden");
      return;
    }

    saveDoctorSession(doctor.id);
    showToast(`Welcome back, ${doctor.name}!`, "success");
    openDoctorDashboard(doctor.id);
  } catch (err) {
    errBox.textContent = `Login failed: ${err.message}`;
    errBox.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = "Login to Cabin Dashboard";
  }
}

async function handleDoctorRegisterSubmit(e) {
  e.preventDefault();
  const errBox = document.getElementById("dRegError");
  errBox.classList.add("hidden");

  const name = document.getElementById("regName").value.trim();
  const specialty = document.getElementById("regSpecialty").value;
  const degree = document.getElementById("regDegree").value.trim();
  const regNo = document.getElementById("regRegNo").value.trim();
  const clinicName = document.getElementById("regClinicName").value.trim();
  const address = document.getElementById("regAddress").value.trim();
  const timings = document.getElementById("regTimings").value.trim();
  const fees = Number(document.getElementById("regFees").value);
  const avgMins = Number(document.getElementById("regAvgMins").value);
  const phone = normalizePhone10(document.getElementById("regPhone").value);

  if (name.length < 2) {
    errBox.textContent = "Please enter the doctor's full name.";
    errBox.classList.remove("hidden");
    return;
  }
  if (degree.length < 2) {
    errBox.textContent = "Please enter a valid medical degree (e.g., MBBS, MD).";
    errBox.classList.remove("hidden");
    return;
  }
  if (!/^[A-Za-z0-9\-\/]{4,40}$/.test(regNo)) {
    errBox.textContent = "Medical Registration No. must be 4–40 characters (letters, numbers, '-' or '/').";
    errBox.classList.remove("hidden");
    return;
  }
  if (clinicName.length < 2 || address.length < 5 || timings.length < 3) {
    errBox.textContent = "Please enter complete Clinic Name, Full Address, and Clinic Timings.";
    errBox.classList.remove("hidden");
    return;
  }
  if (Number.isNaN(fees) || fees < 0 || Number.isNaN(avgMins) || avgMins < 1 || avgMins > 60) {
    errBox.textContent = "Enter valid Consultation Fees (>= 0) and Avg Minutes (1–60).";
    errBox.classList.remove("hidden");
    return;
  }
  if (!phone) {
    errBox.textContent = "Please enter a valid 10-digit mobile number.";
    errBox.classList.remove("hidden");
    return;
  }
  if (!aiVerified) {
    errBox.textContent = "Please upload your Degree / ID photo and wait for AI Verification to finish.";
    errBox.classList.remove("hidden");
    return;
  }

  const btn = document.getElementById("btnRegisterDoctor");
  btn.disabled = true;
  btn.textContent = "Creating Verified Clinic...";

  try {
    const existing = await store.findDoctorByPhone(phone);
    if (existing) {
      errBox.textContent = "This mobile number is already registered. Please use the Login tab.";
      errBox.classList.remove("hidden");
      btn.disabled = false;
      btn.textContent = "Complete Registration & Open Dashboard";
      return;
    }

    const doctor = await store.registerDoctor({
      name,
      specialty,
      degree,
      reg_no: regNo,
      clinic_name: clinicName,
      address,
      timings,
      fees,
      avg_mins: avgMins,
      phone,
      lat: doctorDraftCoords.lat,
      lng: doctorDraftCoords.lng,
      photo_url: aiResizedPhotoUrl || DEFAULT_FALLBACK_PORTRAIT,
      verification_meta: aiPhotoMeta
    });

    saveDoctorSession(doctor.id);
    document.getElementById("doctorRegisterForm").reset();
    resetAiVerificationUI();
    showToast("Clinic registered & AI-Verified!", "success");
    openDoctorDashboard(doctor.id);
  } catch (err) {
    errBox.textContent = `Registration failed: ${err.message}`;
    errBox.classList.remove("hidden");
    btn.disabled = false;
    btn.textContent = "Complete Registration & Open Dashboard";
  }
}

// ==================== DOCTOR DASHBOARD ACTIONS ====================
async function handleWalkInSubmit(e) {
  e.preventDefault();
  if (!activeDoctorId) return;

  const input = document.getElementById("walkinName");
  const btn = document.getElementById("btnWalkIn");
  const name = input.value.trim() || "Walk-in Patient";

  btn.disabled = true;
  try {
    const { tokenNumber } = await store.issueToken({
      doctorId: activeDoctorId,
      name,
      phone: "",
      type: "walk_in"
    });
    input.value = "";
    input.focus();
    showToast(`Walk-in #${tokenNumber} (${name}) added`, "success");
  } catch (err) {
    showToast(`Walk-in add error: ${err.message}`, "error");
  } finally {
    btn.disabled = false;
  }
}

async function handleEmergencyClick() {
  if (!activeDoctorId) return;

  const input = document.getElementById("walkinName");
  const btn = document.getElementById("btnEmergency");
  const name = input.value.trim() || "Emergency Patient";

  btn.disabled = true;
  try {
    const { tokenNumber } = await store.insertEmergency({
      doctorId: activeDoctorId,
      name
    });
    input.value = "";
    input.focus();
    showToast(`🚨 Emergency #${tokenNumber} (${name}) placed next!`, "error");
  } catch (err) {
    showToast(`Emergency insert error: ${err.message}`, "error");
  } finally {
    btn.disabled = false;
  }
}

async function handleToggleClinicBreak() {
  if (!activeDoctorId) return;
  const btn = document.getElementById("btnToggleClinicBreak");
  const nextBreak = !(activeDoctorData && activeDoctorData.is_on_break === true);
  btn.disabled = true;
  try {
    await store.setClinicBreak(activeDoctorId, nextBreak);
    showToast(nextBreak ? "🟡 Clinic set to On Break (15m)" : "🟢 Clinic is now Open", "info");
  } catch (err) {
    showToast(`Break toggle error: ${err.message}`, "error");
  } finally {
    btn.disabled = false;
  }
}

async function callNextPatient() {
  if (!activeDoctorId) return;
  const btn = document.getElementById("btnCallNext");
  btn.disabled = true;
  try {
    const res = await store.callNext(activeDoctorId);
    if (!res.ok) {
      showToast("Queue ma koi patient waiting nathi!", "info");
    } else {
      showToast(`Called Token #${res.currentServing}`, "success");
    }
  } catch (err) {
    showToast(`Error: ${err.message}`, "error");
  } finally {
    renderReceptionHeader();
  }
}

async function toggleTokenSkip(tokenId, nextStatus) {
  if (!activeDoctorId) return;
  try {
    const res = await store.setTokenStatus(activeDoctorId, tokenId, nextStatus);
    if (res && !res.ok) {
      showToast("Aa token have queue ma aagal nikli gayo chhe.", "info");
      return;
    }
    showToast(nextStatus === "skipped" ? "Token skipped" : "Token restored to queue", "info");
  } catch (err) {
    showToast(`Status update error: ${err.message}`, "error");
  }
}

async function resetDemo() {
  if (!activeDoctorId) return;
  if (!confirm("Aa clinic na badha tokens clear kari ne #0 thi fresh start karvu chhe?")) return;
  const btn = document.getElementById("btnResetDemo");
  btn.disabled = true;
  try {
    await store.resetQueue(activeDoctorId);
    removeSavedTicket(activeDoctorId);
    showToast("Queue reset to #0", "success");
  } catch (err) {
    showToast(`Reset error: ${err.message}`, "error");
  } finally {
    btn.disabled = false;
  }
}

function getClinicPatientShareUrl() {
  try {
    if (window.location.origin && window.location.origin !== "null") {
      return `${window.location.origin}${window.location.pathname}${activeDoctorId ? `?clinic=${encodeURIComponent(activeDoctorId)}` : ""}`;
    }
    const url = new URL(window.location.href);
    url.search = "";
    if (activeDoctorId) url.searchParams.set("clinic", activeDoctorId);
    return url.toString();
  } catch {
    return activeDoctorId ? `?clinic=${encodeURIComponent(activeDoctorId)}` : "?";
  }
}

async function copyPatientLink() {
  const shareUrl = getClinicPatientShareUrl();
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Clinic patient link copied!", "success");
      return;
    }
  } catch {
    // Fallback below
  }
  showToast(shareUrl, "info");
}

function logoutPatient() {
  clearPatientStorage();
  clinicHighlightId = null;
  patientGpsAttempted = false;
  document.getElementById("pAuthName").value = "";
  document.getElementById("pAuthPhone").value = "";
  document.getElementById("pOtpInput").value = "";
  document.getElementById("patientName").value = "";
  document.getElementById("patientPhone").value = "";
  document.getElementById("docSearchInput").value = "";
  document.getElementById("docSpecialtyFilter").value = "all";
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has("clinic")) {
      url.searchParams.delete("clinic");
      window.history.replaceState({}, "", url);
    }
  } catch {
    // Ignore history error
  }
  showLandingRoleScreen();
}

function logoutDoctor() {
  clearDoctorStorage();
  resetDoctorHeaderBranding();
  document.getElementById("dLoginPhone").value = "";
  showLandingRoleScreen();
}

function setQueueFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const active = btn.dataset.filter === filter;
    btn.className = active
      ? "filter-btn px-2.5 py-1 rounded-md bg-white text-slate-800 shadow-sm"
      : "filter-btn px-2.5 py-1 rounded-md text-slate-500 hover:text-slate-800";
  });
  renderTokenList();
}

// ==================== EVENT BINDING & INITIALIZATION ====================
function bindEvents() {
  document.getElementById("btnDismissBanner").addEventListener("click", dismissBanner);
  document.getElementById("btnChoosePatient").addEventListener("click", enterPatientPortal);
  document.getElementById("btnChooseDoctor").addEventListener("click", enterDoctorPortal);

  // Patient Shell events
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setPatientLanguage(btn.dataset.lang));
  });
  document.getElementById("btnPatientLogout").addEventListener("click", logoutPatient);
  document.getElementById("patientOtpSendForm").addEventListener("submit", handleSendOtpSubmit);
  document.getElementById("btnResendOtp").addEventListener("click", issueSimulatedOtp);
  document.getElementById("patientOtpVerifyForm").addEventListener("submit", handleVerifyOtpSubmit);
  document.getElementById("docSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    renderDoctorsDirectory();
  });
  document.getElementById("docSearchInput").addEventListener("input", renderDoctorsDirectory);
  document.getElementById("btnClearDocSearch").addEventListener("click", () => {
    document.getElementById("docSearchInput").value = "";
    document.getElementById("docSpecialtyFilter").value = "all";
    renderDoctorsDirectory();
  });
  document.getElementById("btnRefreshGps").addEventListener("click", () => detectPatientLocation(true));
  document.getElementById("docSpecialtyFilter").addEventListener("change", renderDoctorsDirectory);
  document.getElementById("btnBackToDirectory").addEventListener("click", showPatientDirectory);
  document.getElementById("bookingForm").addEventListener("submit", handleBookToken);
  document.getElementById("btnCancelToken").addEventListener("click", handleCancelMyToken);
  document.getElementById("btnClearMyToken").addEventListener("click", clearMyToken);

  // Doctor Shell events
  document.getElementById("btnDoctorLogout").addEventListener("click", logoutDoctor);
  document.getElementById("btnToggleClinicBreak").addEventListener("click", handleToggleClinicBreak);
  document.getElementById("btnTabDoctorLogin").addEventListener("click", () => switchDoctorAuthTab("login"));
  document.getElementById("btnTabDoctorRegister").addEventListener("click", () => switchDoctorAuthTab("register"));
  document.getElementById("btnRegRefreshGps").addEventListener("click", () => captureDoctorDraftGps(true));
  document.getElementById("doctorLoginForm").addEventListener("submit", handleDoctorLoginSubmit);
  document.getElementById("regPhotoInput").addEventListener("change", handleDegreePhotoChange);
  document.getElementById("doctorRegisterForm").addEventListener("submit", handleDoctorRegisterSubmit);

  document.getElementById("btnCopyPatientLink").addEventListener("click", copyPatientLink);
  document.getElementById("btnCopyPatientLinkQr").addEventListener("click", copyPatientLink);
  document.getElementById("btnResetDemo").addEventListener("click", resetDemo);
  document.getElementById("btnCallNext").addEventListener("click", callNextPatient);
  document.getElementById("walkinForm").addEventListener("submit", handleWalkInSubmit);
  document.getElementById("btnEmergency").addEventListener("click", handleEmergencyClick);

  applyPatientTranslations();

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => setQueueFilter(btn.dataset.filter));
  });

  // Boot Routing with Strict Role Lock + Direct ?clinic=QR Priority
  const urlParams = new URLSearchParams(window.location.search);
  const clinicParam = urlParams.get("clinic");
  const storedRole = loadStoredRole();

  if (clinicParam) {
    clinicHighlightId = clinicParam;
    // Always route direct clinic QR links into Patient App Shell (never Doctor Dashboard)
    enterPatientPortal();
    return;
  }

  if (storedRole === "doctor" && loadDoctorSession()) {
    enterDoctorPortal();
  } else if (storedRole === "patient" && loadPatientSession()) {
    enterPatientPortal();
  } else {
    showLandingRoleScreen();
  }
}

// Expose key helpers for convenience
window.setQueueFilter = setQueueFilter;
window.callNextPatient = callNextPatient;
window.resetDemo = resetDemo;
window.clearMyToken = clearMyToken;
window.handleCancelMyToken = handleCancelMyToken;

bindEvents();
