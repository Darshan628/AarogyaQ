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

const APP_I18N = {
  en: {
    dismiss: "Dismiss",
    connecting: "Connecting...",
    syncFirebaseLive: "Firebase Live",
    syncFirebaseError: "Firebase Error",
    syncDemoMode: "Local Demo Mode",
    landingTitle: "Smart Clinic Queue Platform",
    landingSubtitle: "Choose your portal to continue. Patient and Doctor workspaces are strictly isolated once signed in.",
    patientRoleTitle: "I am a Patient",
    patientRoleDesc: "Verify via OTP, search nearby AI-verified clinics by GPS distance, book a digital token, and track your turn live.",
    patientRoleCta: "Enter Patient Portal",
    doctorRoleTitle: "I am a Doctor",
    doctorRoleDesc: "Register your clinic with AI Degree Verification or log in with your registered mobile to manage your live cabin queue.",
    doctorRoleCta: "Enter Doctor Portal",
    patientBrandTag: "Patient",
    otpVerificationLabel: "OTP Verification",
    patientVerifBadge: "Patient Verification",
    verifyMobileTitle: "Verify Your Mobile Number",
    verifyMobileSubtitle: "Enter your name and 10-digit phone number to receive a 6-digit OTP (simulated SMS toast popup).",
    fullNameLabel: "Full Name *",
    fullNamePlaceholder: "e.g., Rohan Shah",
    mobile10Label: "10-Digit Mobile Number *",
    mobilePlaceholder: "e.g., 9876543210",
    sendOtpBtn: "Send OTP",
    otpSentPrefix: "OTP sent to",
    resendOtpBtn: "Resend",
    enterOtpLabel: "Enter 6-Digit OTP *",
    otpPlaceholder: "e.g., 123456",
    verifyOtpBtn: "Verify OTP & View Doctors",
    simSmsTitle: "Simulated SMS • AarogyaQ",
    simSmsClose: "Close",
    simSmsPrefix: "SMS to",
    simSmsOtpText: "Your OTP is",
    errEnterFullName: "Please enter your full name (minimum 2 characters).",
    errEnterMobile: "Please enter a valid 10-digit mobile number.",
    errRequestOtpFirst: "Please request an OTP first.",
    errOtpExpired: "OTP expired. Click Resend to generate a new OTP.",
    errOtpIncorrect: "Incorrect 6-digit OTP. Check the simulated SMS toast notification.",
    toastMobileVerified: "Mobile verified successfully!",
    clinicQrLinkPrefix: "Clinic QR Link:",
    clinicQrLinkSuffix: "Verify mobile to book instantly.",
    directClinicBanner: "📌 Direct Clinic Link detected. Verify mobile with OTP to continue.",
    verifiedDirBadge: "Verified Doctors Directory",
    loadingDoctors: "Loading verified doctors...",
    gpsDetecting: "📍 Detecting your location...",
    gpsDefaultCity: "Chandkheda, Ahmedabad (Default)",
    gpsLiveLabel: "Live GPS",
    toastGpsUpdated: "Location updated via GPS!",
    toastGpsUnavailable: "GPS unavailable — using Chandkheda, Ahmedabad.",
    toastGpsDenied: "GPS denied/unavailable — using Chandkheda, Ahmedabad.",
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
    selectedClinicBadge: "📌 Selected Clinic",
    aiVerifiedBadge: "✓ AI-Verified",
    distanceAwaySuffix: "km away",
    timingsLabel: "Timings",
    addressLabel: "Address",
    standardOpdHours: "Standard OPD Hours",
    liveStatusPill: "AarogyaQ • Live Status",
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
    generatingTokenBtn: "Generating Token...",
    errBookingName: "Please enter a valid patient name (at least 2 characters).",
    errBookingPhone: "Please enter a valid 10-digit mobile number.",
    errBookingFailedPrefix: "Could not generate token:",
    toastTokenConfirmed: "Token confirmed!",
    toastQueueResetRebook: "Queue reset. Please book a new token.",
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
    errCancelFailed: "Unable to cancel token right now.",
    firstInQueue: "0 (First in Queue)",
    nextInLine: "0 (Next!)",
    doctorStartsSoon: "Doctor starts soon",
    minsSuffix: "mins",
    feesLabel: "Fees",
    navoFeeLabel: "Navo Fee",
    junoFeeLabel: "Juno Fee",
    junoShortTag: "Juno",
    avgPtLabel: "Avg / Pt",
    onBreakBadge: "🟡 On Break",
    noVerifiedDocs: "No verified doctors registered yet.",
    noMatchingDocs: "No doctors match your search or specialty filter.",
    caseTypeLabel: "Case Type *",
    navoCaseTitle: "Navo Case (New Case)",
    junoCaseTitle: "Juno Case (Old Case)",
    navoCaseShort: "Navo Case",
    junoCaseShort: "Juno Case",
    standardVisit: "Standard Visit",
    bookingSummaryLabel: "Summary",
    consultationFeeLabel: "Consultation Fee",
    junoNotePrefix: "Note: Juno Case is valid only within",
    junoNoteSuffix: "from your last visit.",
    monthSingular: "month",
    monthPlural: "months",
    // Doctor Portal & Dashboard
    docDeskDefaultClinic: "AarogyaQ Doctor Desk",
    docDeskDefaultSub: "Clinic Login & Registration",
    docVerifiedHeaderBadge: "✓ AI Verified",
    docPortalBadge: "Doctor Portal",
    docAuthTitle: "Clinic Login & Registration",
    tabDoctorLogin: "Login",
    tabDoctorRegister: "Register New Clinic",
    docLoginHint: "Enter your registered 10-digit clinic mobile number (demo clinics: 9825011101–9825011106) to open your Cabin Dashboard.",
    dLoginPhoneLabel: "Registered Mobile Number *",
    dLoginPhonePlaceholder: "e.g., 9825011101",
    btnDoctorLogin: "Login to Cabin Dashboard",
    btnDoctorLoggingIn: "Logging in...",
    errDocLoginPhone: "Please enter your registered 10-digit mobile number.",
    errDocNotFound: "No clinic found with this mobile number. Switch to 'Register New Clinic'.",
    errDocLoginFailed: "Login failed:",
    toastDocWelcomeBack: "Welcome back,",
    regNameLabel: "Full Name *",
    regNamePlaceholder: "e.g., Dr. Aarav Patel",
    regSpecialtyLabel: "Specialty *",
    regDegreeLabel: "Degree *",
    regDegreePlaceholder: "e.g., MBBS, MD",
    regRegNoLabel: "Medical Registration No. *",
    regRegNoPlaceholder: "e.g., G-48291",
    regClinicNameLabel: "Clinic Name *",
    regClinicNamePlaceholder: "e.g., City Care Clinic",
    regPhoneLabel: "10-Digit Mobile Number *",
    regAddressLabel: "Full Address *",
    regAddressPlaceholder: "e.g., 204 Silver Plaza, CG Road, Ahmedabad",
    regTimingsLabel: "Clinic Timings *",
    regTimingsPlaceholder: "e.g., 9:00 AM - 1:00 PM, 5:00 PM - 8:00 PM",
    regAvgMinsLabel: "Avg Mins / Patient *",
    regFeesLabel: "Navo Case Fee (₹) *",
    regOldCaseFeesLabel: "Juno Case Fee (₹)",
    regOldCaseFeesPlaceholder: "Optional (same if blank)",
    regValidityMonthsLabel: "Juno Validity (Months)",
    regValidityHint: "0 = Hide Navo/Juno rule",
    clinicGpsPrefix: "Clinic GPS:",
    clinicGpsCapturing: "📍 Capturing clinic GPS...",
    clinicGpsCaptured: "📍 Clinic GPS Captured",
    toastClinicGpsCaptured: "Clinic GPS captured!",
    btnCaptureGps: "Capture Current GPS",
    regPhotoTitle: "Doctor Photo / Degree ID Upload (AI Verification) *",
    regPhotoSub: "Verified locally and resized to 120x120 JPEG (no Firebase Storage required).",
    aiVerifyInitial: "Running AI Verification...",
    aiStep1Default: "Checking image clarity",
    aiStep2Default: "Validating Degree & Medical Registration format",
    aiStep3Default: "AI Verified",
    btnRegUploadPrompt: "Upload Degree Photo for AI Verification to Register",
    btnRegVerifying: "Running AI Verification...",
    btnRegClearerPhoto: "Upload a Clearer Degree Photo",
    btnRegSubmitReady: "Complete Registration & Open Dashboard",
    btnRegCreating: "Creating Verified Clinic...",
    errPhotoType: "Please upload an image file (JPG, PNG, or WEBP) of your Medical Degree / ID.",
    errPhotoSize: "Image file must be non-empty and under 10 MB.",
    errPhotoUnreadable: "Could not read image clarity. Please select a valid degree photo.",
    aiStep1Head: "Step 1/3: Checking image clarity...",
    aiStep1Active: "Checking image clarity...",
    aiStep1FailHead: "Image clarity check failed",
    aiStep1LowRes: "Image resolution too low. Upload clearer photo.",
    aiStep2Head: "Step 2/3: Validating Degree & Medical Registration format...",
    aiStep2Active: "Validating Degree & Medical Registration format...",
    aiStep2Validated: "Validated Degree & Reg No.",
    aiStep2Fallback: "Document layout validated (Degree & Reg No. checked on submit)",
    aiStep3Head: "Step 3/3: AI Verification Complete",
    toastDegreeVerified: "Degree AI-Verified!",
    errRegName: "Please enter the doctor's full name.",
    errRegDegree: "Please enter a valid medical degree (e.g., MBBS, MD).",
    errRegNo: "Medical Registration No. must be 4–40 characters (letters, numbers, '-' or '/').",
    errRegClinicDetails: "Please enter complete Clinic Name, Full Address, and Clinic Timings.",
    errRegNumbers: "Enter valid Consultation Fees (>= 0), Juno Validity (0–24 months), and Avg Minutes (1–60).",
    errRegPhone: "Please enter a valid 10-digit mobile number.",
    errRegAiPhoto: "Please upload your Degree / ID photo and wait for AI Verification to finish.",
    errRegDuplicatePhone: "This mobile number is already registered. Please use the Login tab.",
    toastClinicRegistered: "Clinic registered & AI-Verified!",
    errRegFailed: "Registration failed:",
    statTotalPatientsLabel: "Total Patients Today",
    statOnlineVsWalkinLabel: "Online vs Walk-in",
    statEstValueLabel: "Est. Consultation Value",
    statOnlineShort: "Online",
    statWalkinShort: "Walk-in",
    clinicOpenBtn: "🟢 Clinic Open",
    clinicBreakBtn: "🟡 On Break (15m)",
    copyClinicLinkBtn: "Copy Clinic Patient Link",
    resetQueueBtn: "Reset Queue",
    cabinControlTitle: "Doctor Cabin Control",
    currentlyInsideCabinLabel: "Currently Inside Cabin",
    totalIssuedLabel: "Total Issued:",
    waitingStatLabel: "Waiting:",
    patientInsideFallback: "Patient Inside",
    noActiveConsultation: "No active consultation yet",
    callNextPrefix: "Call Next Patient",
    noPatientsWaitingBtn: "No Patients Waiting",
    walkinCounterTitle: "Walk-In & Emergency Counter",
    walkinPlaceholder: "Walk-in / Emergency Patient Name",
    btnWalkIn: "+ Walk-in",
    btnEmergency: "+ Emergency",
    receptionQrTitle: "Clinic Reception QR",
    receptionQrDesc: "Patients can scan this QR code at reception to open your clinic booking page directly.",
    copyPatientLinkQrBtn: "Copy Patient Link",
    liveQueueTitle: "Live Patient Queue",
    liveQueueSubtitle: "Online OTP & Walk-in tokens sync live",
    filterAll: "All",
    filterWaiting: "Waiting",
    filterDone: "Done",
    emptyQueueMsg: "No tokens booked yet...",
    emptyFilterMsg: "No patients in this filter.",
    statusWaiting: "Waiting",
    statusInCabin: "In Cabin",
    statusDone: "Done",
    statusSkipped: "Skipped",
    emergencyBadge: "🚨 EMERGENCY",
    typeEmergency: "Emergency",
    typeOnline: "Online",
    typeWalkin: "Walk-in",
    counterLabel: "Counter",
    btnRestore: "Restore",
    btnSkip: "Skip",
    toastNoWaiting: "No patients waiting in queue!",
    toastCalledToken: "Called Token",
    toastAlreadyMoved: "This token has already passed in the queue.",
    toastTokenSkipped: "Token skipped",
    toastTokenRestored: "Token restored to queue",
    confirmResetQueue: "Clear all tokens for this clinic and reset to #0?",
    toastQueueResetDone: "Queue reset to #0",
    toastLinkCopied: "Clinic patient link copied!",
    toastBreakOn: "🟡 Clinic set to On Break (15m)",
    toastBreakOff: "🟢 Clinic is now Open",
    walkinDefaultName: "Walk-in Patient",
    emergencyDefaultName: "Emergency Patient",
    toastWalkinAdded: "Walk-in added",
    toastEmergencyPlaced: "placed next in queue!",
    opdCardTitle: "Doctor Arrival & OPD Status",
    opdNotArrivedBadge: "⏳ Doctor Not Arrived Yet",
    opdLiveBadge: "🟢 OPD Live - Checking Started",
    opdWaitingDesc: "Scheduled shift timings do not start wait countdown until you click Start OPD.",
    opdArrivedAtLabel: "Arrived at",
    btnStartOpd: "Start OPD / I Have Arrived",
    btnEndOpd: "End OPD / Mark Break",
    patientOpdWaitingBanner: "⏳ Doctor hasn't arrived yet. Checking will start soon.",
    patientOpdLiveBanner: "🟢 Doctor has arrived! Patient checking is now in progress.",
    patientOpdStartedAtPrefix: "Started",
    dirOpdLiveBadge: "🟢 OPD Live",
    dirOpdPendingBadge: "⏳ Awaiting Doctor",
    waitPendingArrival: "Waiting for doctor arrival",
    etaPrefix: "Est.",
    toastOpdStarted: "🟢 OPD Live! Checking started & wait times activated.",
    toastOpdEnded: "🟡 OPD paused / marked on break.",
    bookingWindowTitle: "Daily Booking Window",
    bookingWindowOpenBadge: "● Open",
    bookingWindowClosedBadge: "● Closed",
    bookingWindowPausedBadge: "⏸ Paused Today",
    dailyBookingOpenPrefix: "Daily Booking Open:",
    bookingWindowRepeatNote: "Repeats automatically every day until modified.",
    editTimingBtn: "Edit Timing",
    pauseBookingTodayBtn: "Pause Booking Today",
    reopenBookingTodayBtn: "Reopen Booking Today",
    bookingStartTimeLabel: "Start Time *",
    bookingEndTimeLabel: "End Time *",
    saveTimingBtn: "Save Timing",
    cancelBtn: "Cancel",
    errBookingWindowInvalid: "Please enter valid Start and End times (Start Time must be earlier than End Time).",
    bookingWindowSavedToast: "Daily booking window saved!",
    bookingPausedToast: "Booking paused for today.",
    bookingReopenedToast: "Daily booking reopened.",
    bookingOpenPrefix: "Booking open from",
    bookingOpenMid: "to",
    bookingClosedPrefix: "Online booking is open daily from",
    bookingClosedPausedSuffix: "(Paused by doctor for today)",
    btnBookingClosed: "Booking Closed",
    pageTitle: "AarogyaQ — Multi-Doctor Live Clinic Queue",
    tokenLabel: "Token",
    minsShortUnit: "m",
    perPatientShortUnit: "m/pt",
    doctorFallback: "Doctor",
    clinicFallback: "Clinic",
    patientFallback: "Patient",
    demoBannerTitle: "Local Demo Mode Active:",
    demoBannerDesc: "Running locally in browser storage.",
    firebaseSyncErrTitle: "Firebase Sync Error:",
    firebaseSyncErrHint: "Check Cloud Firestore database & security rules in Firebase Console.",
    errDocProfileUnavailable: "Doctor clinic profile unavailable.",
    errDocRecordNotFoundLogin: "Doctor clinic record not found. Please log in again.",
    errStoreDocNotFound: "Selected doctor not found.",
    errStoreDocNoLongerExists: "Selected doctor profile no longer exists.",
    upcomingTurnBadge: "🔔 Upcoming Turn",
    whatsappAlertBtn: "📲 WhatsApp Alert",
    alertSentBadge: "✅ Alert Sent",
    whatsappNoPhoneTitle: "Mobile number not available for this walk-in",
    toastWhatsAppOpened: "WhatsApp alert opened for"
  },
  hi: {
    dismiss: "बंद करें",
    connecting: "कनेक्ट हो रहा है...",
    syncFirebaseLive: "Firebase लाइव",
    syncFirebaseError: "Firebase त्रुटि",
    syncDemoMode: "लोकल डेमो मोड",
    landingTitle: "स्मार्ट क्लिनिक कतार प्लेटफॉर्म",
    landingSubtitle: "आगे बढ़ने के लिए अपना पोर्टल चुनें। लॉगिन के बाद मरीज़ और डॉक्टर स्क्रीन पूरी तरह अलग रहते हैं।",
    patientRoleTitle: "मैं एक मरीज़ हूँ",
    patientRoleDesc: "OTP से सत्यापन करें, GPS दूरी से नज़दीकी AI-सत्यापित क्लिनिक खोजें, डिजिटल टोकन बुक करें और अपनी बारी लाइव देखें।",
    patientRoleCta: "मरीज़ पोर्टल खोलें",
    doctorRoleTitle: "मैं एक डॉक्टर हूँ",
    doctorRoleDesc: "AI डिग्री सत्यापन के साथ अपना क्लिनिक रजिस्टर करें या अपने रजिस्टर्ड मोबाइल से लॉगिन कर केबिन कतार संभालें।",
    doctorRoleCta: "डॉक्टर पोर्टल खोलें",
    patientBrandTag: "मरीज़",
    otpVerificationLabel: "OTP सत्यापन",
    patientVerifBadge: "मरीज़ सत्यापन",
    verifyMobileTitle: "अपना मोबाइल नंबर सत्यापित करें",
    verifyMobileSubtitle: "6-अंकीय OTP (सिम्युलेटेड SMS पॉपअप) पाने के लिए अपना नाम और 10-अंकीय मोबाइल नंबर दर्ज करें।",
    fullNameLabel: "पूरा नाम *",
    fullNamePlaceholder: "उदा., रोहन शाह",
    mobile10Label: "10-अंकीय मोबाइल नंबर *",
    mobilePlaceholder: "उदा., 9876543210",
    sendOtpBtn: "OTP भेजें",
    otpSentPrefix: "OTP भेजा गया:",
    resendOtpBtn: "फिर से भेजें",
    enterOtpLabel: "6-अंकीय OTP दर्ज करें *",
    otpPlaceholder: "उदा., 123456",
    verifyOtpBtn: "OTP सत्यापित करें और डॉक्टर देखें",
    simSmsTitle: "सिम्युलेटेड SMS • आरोग्यQ",
    simSmsClose: "बंद करें",
    simSmsPrefix: "SMS नंबर",
    simSmsOtpText: "आपका OTP है",
    errEnterFullName: "कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।",
    errEnterMobile: "कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।",
    errRequestOtpFirst: "कृपया पहले OTP का अनुरोध करें।",
    errOtpExpired: "OTP समाप्त हो गया। नया OTP पाने के लिए 'फिर से भेजें' दबाएं।",
    errOtpIncorrect: "गलत 6-अंकीय OTP। कृपया SMS पॉपअप देखें।",
    toastMobileVerified: "मोबाइल सफलतापूर्वक सत्यापित हो गया!",
    clinicQrLinkPrefix: "क्लिनिक QR लिंक:",
    clinicQrLinkSuffix: "तुरंत टोकन बुक करने के लिए मोबाइल सत्यापित करें।",
    directClinicBanner: "📌 डायरेक्ट क्लिनिक लिंक मिला। आगे बढ़ने के लिए OTP से मोबाइल सत्यापित करें।",
    verifiedDirBadge: "सत्यापित डॉक्टर निर्देशिका",
    loadingDoctors: "सत्यापित डॉक्टर लोड हो रहे हैं...",
    gpsDetecting: "📍 आपकी लोकेशन खोजी जा रही है...",
    gpsDefaultCity: "चांदखेड़ा, अहमदाबाद (डिफ़ॉल्ट)",
    gpsLiveLabel: "लाइव GPS",
    toastGpsUpdated: "GPS द्वारा लोकेशन अपडेट हो गई!",
    toastGpsUnavailable: "GPS उपलब्ध नहीं — चांदखेड़ा, अहमदाबाद उपयोग हो रहा है।",
    toastGpsDenied: "GPS अनुमति नहीं मिली — चांदखेड़ा, अहमदाबाद उपयोग हो रहा है।",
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
    selectedClinicBadge: "📌 चयनित क्लिनिक",
    aiVerifiedBadge: "✓ AI-सत्यापित",
    distanceAwaySuffix: "किमी दूर",
    timingsLabel: "समय",
    addressLabel: "पता",
    standardOpdHours: "नियमित OPD समय",
    liveStatusPill: "आरोग्यQ • लाइव स्थिति",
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
    generatingTokenBtn: "टोकन बन रहा है...",
    errBookingName: "कृपया सही मरीज़ का नाम लिखें (कम से कम 2 अक्षर)।",
    errBookingPhone: "कृपया 10-अंकीय मान्य मोबाइल नंबर लिखें।",
    errBookingFailedPrefix: "टोकन नहीं बन सका:",
    toastTokenConfirmed: "टोकन कन्फर्म हो गया!",
    toastQueueResetRebook: "कतार रीसेट हुई। कृपया नया टोकन बुक करें।",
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
    errCancelFailed: "अभी टोकन रद्द नहीं किया जा सकता।",
    firstInQueue: "0 (सबसे पहले)",
    nextInLine: "0 (अगली बारी!)",
    doctorStartsSoon: "डॉक्टर जल्द शुरू करेंगे",
    minsSuffix: "मिनट",
    feesLabel: "फीस",
    navoFeeLabel: "नया केस फीस",
    junoFeeLabel: "पुराना केस फीस",
    junoShortTag: "पुराना केस",
    avgPtLabel: "औसत",
    onBreakBadge: "🟡 ब्रेक पर",
    noVerifiedDocs: "अभी तक कोई सत्यापित डॉक्टर पंजीकृत नहीं है।",
    noMatchingDocs: "आपकी खोज से मेल खाने वाला कोई डॉक्टर नहीं मिला।",
    caseTypeLabel: "केस का प्रकार *",
    navoCaseTitle: "नया केस",
    junoCaseTitle: "पुराना केस",
    navoCaseShort: "नया केस",
    junoCaseShort: "पुराना केस",
    standardVisit: "सामान्य विज़िट",
    bookingSummaryLabel: "विवरण",
    consultationFeeLabel: "परामर्श शुल्क",
    junoNotePrefix: "नोट: पुराना केस आपकी पिछली विज़िट से केवल",
    junoNoteSuffix: "तक ही मान्य है।",
    monthSingular: "महीने",
    monthPlural: "महीनों",
    // Doctor Portal & Dashboard
    docDeskDefaultClinic: "आरोग्यQ डॉक्टर डेस्क",
    docDeskDefaultSub: "क्लिनिक लॉगिन और पंजीकरण",
    docVerifiedHeaderBadge: "✓ AI सत्यापित",
    docPortalBadge: "डॉक्टर पोर्टल",
    docAuthTitle: "क्लिनिक लॉगिन और पंजीकरण",
    tabDoctorLogin: "लॉगिन",
    tabDoctorRegister: "नया क्लिनिक रजिस्टर करें",
    docLoginHint: "अपना केबिन डैशबोर्ड खोलने के लिए रजिस्टर्ड 10-अंकीय क्लिनिक मोबाइल नंबर दर्ज करें (डेमो क्लिनिक: 9825011101–9825011106)।",
    dLoginPhoneLabel: "रजिस्टर्ड मोबाइल नंबर *",
    dLoginPhonePlaceholder: "उदा., 9825011101",
    btnDoctorLogin: "केबिन डैशबोर्ड में लॉगिन करें",
    btnDoctorLoggingIn: "लॉगिन हो रहा है...",
    errDocLoginPhone: "कृपया अपना रजिस्टर्ड 10-अंकीय मोबाइल नंबर लिखें।",
    errDocNotFound: "इस मोबाइल नंबर से कोई क्लिनिक नहीं मिला। 'नया क्लिनिक रजिस्टर करें' चुनें।",
    errDocLoginFailed: "लॉगिन विफल:",
    toastDocWelcomeBack: "वापसी पर स्वागत है,",
    regNameLabel: "पूरा नाम *",
    regNamePlaceholder: "उदा., डॉ. आरव पटेल",
    regSpecialtyLabel: "विशेषज्ञता *",
    regDegreeLabel: "डिग्री *",
    regDegreePlaceholder: "उदा., MBBS, MD",
    regRegNoLabel: "मेडिकल रजिस्ट्रेशन नं. *",
    regRegNoPlaceholder: "उदा., G-48291",
    regClinicNameLabel: "क्लिनिक का नाम *",
    regClinicNamePlaceholder: "उदा., सिटी केयर क्लिनिक",
    regPhoneLabel: "10-अंकीय मोबाइल नंबर *",
    regAddressLabel: "पूरा पता *",
    regAddressPlaceholder: "उदा., 204 सिल्वर प्लाज़ा, सीजी रोड, अहमदाबाद",
    regTimingsLabel: "क्लिनिक समय *",
    regTimingsPlaceholder: "उदा., 9:00 AM - 1:00 PM, 5:00 PM - 8:00 PM",
    regAvgMinsLabel: "औसत मिनट / मरीज़ *",
    regFeesLabel: "नया केस फीस (₹) *",
    regOldCaseFeesLabel: "पुराना केस फीस (₹)",
    regOldCaseFeesPlaceholder: "वैकल्पिक (खाली रहने पर समान)",
    regValidityMonthsLabel: "पुराना केस वैधता (महीने)",
    regValidityHint: "0 = नया/पुराना नियम छुपाएं",
    clinicGpsPrefix: "क्लिनिक GPS:",
    clinicGpsCapturing: "📍 क्लिनिक GPS लिया जा रहा है...",
    clinicGpsCaptured: "📍 क्लिनिक GPS कैप्चर हो गया",
    toastClinicGpsCaptured: "क्लिनिक GPS कैप्चर हो गया!",
    btnCaptureGps: "वर्तमान GPS लें",
    regPhotoTitle: "डॉक्टर फोटो / डिग्री ID अपलोड (AI सत्यापन) *",
    regPhotoSub: "स्थानीय रूप से सत्यापित और 120x120 JPEG में रीसाइज़ (Firebase Storage की आवश्यकता नहीं)।",
    aiVerifyInitial: "AI सत्यापन चल रहा है...",
    aiStep1Default: "छवि की स्पष्टता जांचना",
    aiStep2Default: "डिग्री और मेडिकल रजिस्ट्रेशन प्रारूप जांचना",
    aiStep3Default: "AI सत्यापित",
    btnRegUploadPrompt: "पंजीकरण के लिए डिग्री फोटो अपलोड कर AI सत्यापन पूरा करें",
    btnRegVerifying: "AI सत्यापन चल रहा है...",
    btnRegClearerPhoto: "साफ़ डिग्री फोटो अपलोड करें",
    btnRegSubmitReady: "पंजीकरण पूरा करें और डैशबोर्ड खोलें",
    btnRegCreating: "सत्यापित क्लिनिक बन रहा है...",
    errPhotoType: "कृपया अपनी मेडिकल डिग्री / ID की छवि फ़ाइल (JPG, PNG, या WEBP) अपलोड करें।",
    errPhotoSize: "छवि फ़ाइल खाली नहीं होनी चाहिए और 10 MB से कम होनी चाहिए।",
    errPhotoUnreadable: "छवि स्पष्टता नहीं पढ़ी जा सकी। कृपया मान्य डिग्री फोटो चुनें।",
    aiStep1Head: "चरण 1/3: छवि की स्पष्टता जांच रहा है...",
    aiStep1Active: "छवि की स्पष्टता जांच रहा है...",
    aiStep1FailHead: "छवि स्पष्टता जांच विफल",
    aiStep1LowRes: "छवि का रिज़ॉल्यूशन बहुत कम है। कृपया साफ़ फोटो अपलोड करें।",
    aiStep2Head: "चरण 2/3: डिग्री और मेडिकल रजिस्ट्रेशन प्रारूप जांच रहा है...",
    aiStep2Active: "डिग्री और मेडिकल रजिस्ट्रेशन प्रारूप जांच रहा है...",
    aiStep2Validated: "डिग्री और रजि. नं. सत्यापित",
    aiStep2Fallback: "दस्तावेज़ लेआउट मान्य (सबमिट पर डिग्री और रजि. नं. जांच होगी)",
    aiStep3Head: "चरण 3/3: AI सत्यापन पूर्ण",
    toastDegreeVerified: "डिग्री AI-सत्यापित हो गई!",
    errRegName: "कृपया डॉक्टर का पूरा नाम लिखें।",
    errRegDegree: "कृपया मान्य मेडिकल डिग्री लिखें (उदा., MBBS, MD)।",
    errRegNo: "मेडिकल रजिस्ट्रेशन नं. 4–40 अक्षरों का होना चाहिए (अक्षर, अंक, '-' या '/')।",
    errRegClinicDetails: "कृपया क्लिनिक का नाम, पूरा पता और समय भरें।",
    errRegNumbers: "कृपया मान्य फीस (>= 0), पुराना केस वैधता (0–24 महीने), और औसत मिनट (1–60) भरें।",
    errRegPhone: "कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।",
    errRegAiPhoto: "कृपया अपनी डिग्री / ID फोटो अपलोड करें और AI सत्यापन पूरा होने दें।",
    errRegDuplicatePhone: "यह मोबाइल नंबर पहले से पंजीकृत है। कृपया लॉगिन टैब का उपयोग करें।",
    toastClinicRegistered: "क्लिनिक पंजीकृत और AI-सत्यापित हो गया!",
    errRegFailed: "पंजीकरण विफल:",
    statTotalPatientsLabel: "आज के कुल मरीज़",
    statOnlineVsWalkinLabel: "ऑनलाइन बनाम वॉक-इन",
    statEstValueLabel: "अनुमानित परामर्श राशि",
    statOnlineShort: "ऑनलाइन",
    statWalkinShort: "वॉक-इन",
    clinicOpenBtn: "🟢 क्लिनिक खुला है",
    clinicBreakBtn: "🟡 ब्रेक पर (15 मि.)",
    copyClinicLinkBtn: "क्लिनिक लिंक कॉपी करें",
    resetQueueBtn: "कतार रीसेट करें",
    cabinControlTitle: "डॉक्टर केबिन नियंत्रण",
    currentlyInsideCabinLabel: "अभी केबिन के अंदर",
    totalIssuedLabel: "कुल जारी:",
    waitingStatLabel: "प्रतीक्षारत:",
    patientInsideFallback: "मरीज़ अंदर हैं",
    noActiveConsultation: "अभी कोई सक्रिय परामर्श नहीं",
    callNextPrefix: "अगले मरीज़ को बुलाएं",
    noPatientsWaitingBtn: "कोई मरीज़ प्रतीक्षा में नहीं",
    walkinCounterTitle: "वॉक-इन और इमरजेंसी काउंटर",
    walkinPlaceholder: "वॉक-इन / इमरजेंसी मरीज़ का नाम",
    btnWalkIn: "+ वॉक-इन",
    btnEmergency: "+ इमरजेंसी",
    receptionQrTitle: "क्लिनिक रिसेप्शन QR",
    receptionQrDesc: "मरीज़ सीधे आपका बुकिंग पेज खोलने के लिए रिसेप्शन पर यह QR स्कैन कर सकते हैं।",
    copyPatientLinkQrBtn: "मरीज़ लिंक कॉपी करें",
    liveQueueTitle: "लाइव मरीज़ कतार",
    liveQueueSubtitle: "ऑनलाइन OTP और वॉक-इन टोकन लाइव सिंक होते हैं",
    filterAll: "सभी",
    filterWaiting: "प्रतीक्षारत",
    filterDone: "पूर्ण",
    emptyQueueMsg: "अभी तक कोई टोकन बुक नहीं हुआ है...",
    emptyFilterMsg: "इस फ़िल्टर में कोई मरीज़ नहीं है।",
    statusWaiting: "प्रतीक्षारत",
    statusInCabin: "केबिन में",
    statusDone: "पूर्ण",
    statusSkipped: "स्किप",
    emergencyBadge: "🚨 इमरजेंसी",
    typeEmergency: "इमरजेंसी",
    typeOnline: "ऑनलाइन",
    typeWalkin: "वॉक-इन",
    counterLabel: "काउंटर",
    btnRestore: "वापस लें",
    btnSkip: "स्किप",
    toastNoWaiting: "कतार में कोई मरीज़ प्रतीक्षारत नहीं है!",
    toastCalledToken: "बुलाया गया टोकन",
    toastAlreadyMoved: "यह टोकन कतार में पहले ही आगे निकल चुका है।",
    toastTokenSkipped: "टोकन स्किप किया गया",
    toastTokenRestored: "टोकन वापस कतार में जोड़ा गया",
    confirmResetQueue: "क्या आप इस क्लिनिक के सभी टोकन हटाकर #0 से फिर शुरू करना चाहते हैं?",
    toastQueueResetDone: "कतार #0 पर रीसेट हो गई",
    toastLinkCopied: "क्लिनिक मरीज़ लिंक कॉपी हो गया!",
    toastBreakOn: "🟡 क्लिनिक ब्रेक पर सेट (15 मिनट)",
    toastBreakOff: "🟢 क्लिनिक अब खुला है",
    walkinDefaultName: "वॉक-इन मरीज़",
    emergencyDefaultName: "इमरजेंसी मरीज़",
    toastWalkinAdded: "वॉक-इन जोड़ा गया",
    toastEmergencyPlaced: "को कतार में सबसे आगे रखा गया!",
    opdCardTitle: "डॉक्टर आगमन और OPD स्थिति",
    opdNotArrivedBadge: "⏳ डॉक्टर अभी नहीं आए हैं",
    opdLiveBadge: "🟢 OPD लाइव - जांच शुरू",
    opdWaitingDesc: "जब तक आप OPD शुरू नहीं करते, तब तक प्रतीक्षा समय की गिनती शुरू नहीं होगी।",
    opdArrivedAtLabel: "आगमन समय:",
    btnStartOpd: "OPD शुरू करें / मैं आ गया हूँ",
    btnEndOpd: "OPD समाप्त करें / ब्रेक लें",
    patientOpdWaitingBanner: "⏳ डॉक्टर अभी नहीं आए हैं। जांच जल्द ही शुरू होगी।",
    patientOpdLiveBanner: "🟢 डॉक्टर आ गए हैं! मरीज़ों की जांच अब शुरू हो चुकी है।",
    patientOpdStartedAtPrefix: "शुरू:",
    dirOpdLiveBadge: "🟢 OPD लाइव",
    dirOpdPendingBadge: "⏳ डॉक्टर का इंतज़ार",
    waitPendingArrival: "डॉक्टर के आने के बाद शुरू होगा",
    etaPrefix: "लगभग",
    toastOpdStarted: "🟢 OPD शुरू हो गई! लाइव प्रतीक्षा समय अब सक्रिय है।",
    toastOpdEnded: "🟡 OPD समाप्त / ब्रेक पर चिह्नित की गई।",
    bookingWindowTitle: "दैनिक बुकिंग समय",
    bookingWindowOpenBadge: "● खुली है",
    bookingWindowClosedBadge: "● बंद है",
    bookingWindowPausedBadge: "⏸ आज बंद",
    dailyBookingOpenPrefix: "दैनिक बुकिंग खुली:",
    bookingWindowRepeatNote: "बदलने तक यह समय रोज़ाना अपने आप लागू रहेगा।",
    editTimingBtn: "समय बदलें",
    pauseBookingTodayBtn: "आज की बुकिंग बंद करें",
    reopenBookingTodayBtn: "आज की बुकिंग शुरू करें",
    bookingStartTimeLabel: "शुरुआती समय *",
    bookingEndTimeLabel: "समाप्ति समय *",
    saveTimingBtn: "समय सहेजें",
    cancelBtn: "रद्द करें",
    errBookingWindowInvalid: "कृपया मान्य शुरुआती और समाप्ति समय चुनें (शुरुआती समय समाप्ति समय से पहले होना चाहिए)।",
    bookingWindowSavedToast: "दैनिक बुकिंग समय सहेजा गया!",
    bookingPausedToast: "आज के लिए बुकिंग बंद कर दी गई है।",
    bookingReopenedToast: "दैनिक बुकिंग फिर से शुरू हो गई है।",
    bookingOpenPrefix: "बुकिंग रोज़ाना",
    bookingOpenMid: "से",
    bookingOpenSuffix: "तक खुली रहेगी",
    bookingClosedPrefix: "बुकिंग रोज़ाना",
    bookingClosedPausedSuffix: "(डॉक्टर द्वारा आज के लिए बंद)",
    btnBookingClosed: "बुकिंग बंद है",
    pageTitle: "AarogyaQ — मल्टी-डॉक्टर लाइव क्लिनिक कतार",
    tokenLabel: "टोकन",
    minsShortUnit: " मि.",
    perPatientShortUnit: " मि./मरीज़",
    doctorFallback: "डॉक्टर",
    clinicFallback: "क्लिनिक",
    patientFallback: "मरीज़",
    demoBannerTitle: "लोकल डेमो मोड सक्रिय:",
    demoBannerDesc: "ब्राउज़र स्टोरेज में स्थानीय रूप से चल रहा है।",
    firebaseSyncErrTitle: "Firebase सिंक त्रुटि:",
    firebaseSyncErrHint: "Firebase Console में Firestore डेटाबेस और नियम जांचें।",
    errDocProfileUnavailable: "डॉक्टर क्लिनिक प्रोफ़ाइल उपलब्ध नहीं है।",
    errDocRecordNotFoundLogin: "डॉक्टर क्लिनिक रिकॉर्ड नहीं मिला। कृपया फिर से लॉगिन करें।",
    errStoreDocNotFound: "चयनित डॉक्टर नहीं मिला।",
    errStoreDocNoLongerExists: "चयनित डॉक्टर प्रोफ़ाइल अब मौजूद नहीं है।",
    upcomingTurnBadge: "🔔 आने वाली बारी",
    whatsappAlertBtn: "📲 WhatsApp अलर्ट",
    alertSentBadge: "✅ अलर्ट भेजा गया",
    whatsappNoPhoneTitle: "इस वॉक-इन मरीज़ का मोबाइल नंबर उपलब्ध नहीं है",
    toastWhatsAppOpened: "WhatsApp अलर्ट खोला गया:"
  },
  gu: {
    dismiss: "બંધ કરો",
    connecting: "કનેક્ટ થઈ રહ્યું છે...",
    syncFirebaseLive: "Firebase લાઇવ",
    syncFirebaseError: "Firebase ભૂલ",
    syncDemoMode: "લોકલ ડેમો મોડ",
    landingTitle: "સ્માર્ટ ક્લિનિક કતાર પ્લેટફોર્મ",
    landingSubtitle: "આગળ વધવા માટે તમારું પોર્ટલ પસંદ કરો. લૉગિન કર્યા પછી દર્દી અને ડૉક્ટર સ્ક્રીન સંપૂર્ણપણે અલગ રહે છે.",
    patientRoleTitle: "હું દર્દી છું",
    patientRoleDesc: "OTP થી વેરિફાય કરો, GPS અંતર મુજબ નજીકના AI-વેરિફાઇડ ક્લિનિક શોધો, ડિજિટલ ટોકન બુક કરો અને લાઇવ વારો જુઓ.",
    patientRoleCta: "દર્દી પોર્ટલ ખોલો",
    doctorRoleTitle: "હું ડૉક્ટર છું",
    doctorRoleDesc: "AI ડિગ્રી વેરિફિકેશન સાથે તમારું ક્લિનિક રજીસ્ટર કરો અથવા રજીસ્ટર્ડ મોબાઇલથી લૉગિન કરી કેબિન કતાર સંભાળો.",
    doctorRoleCta: "ડૉક્ટર પોર્ટલ ખોલો",
    patientBrandTag: "દર્દી",
    otpVerificationLabel: "OTP વેરિફિકેશન",
    patientVerifBadge: "દર્દી વેરિફિકેશન",
    verifyMobileTitle: "તમારો મોબાઇલ નંબર વેરિફાય કરો",
    verifyMobileSubtitle: "6-અંકનો OTP (સિમ્યુલેટેડ SMS પોપઅપ) મેળવવા તમારું નામ અને 10-અંકનો મોબાઇલ નંબર દાખલ કરો.",
    fullNameLabel: "પૂરું નામ *",
    fullNamePlaceholder: "દા.ત., રોહન શાહ",
    mobile10Label: "10-અંકનો મોબાઇલ નંબર *",
    mobilePlaceholder: "દા.ત., 9876543210",
    sendOtpBtn: "OTP મોકલો",
    otpSentPrefix: "OTP મોકલ્યો:",
    resendOtpBtn: "ફરી મોકલો",
    enterOtpLabel: "6-અંકનો OTP દાખલ કરો *",
    otpPlaceholder: "દા.ત., 123456",
    verifyOtpBtn: "OTP વેરિફાય કરો અને ડૉક્ટર જુઓ",
    simSmsTitle: "સિમ્યુલેટેડ SMS • આરોગ્યQ",
    simSmsClose: "બંધ કરો",
    simSmsPrefix: "SMS નંબર",
    simSmsOtpText: "તમારો OTP છે",
    errEnterFullName: "કૃપા કરીને તમારું પૂરું નામ લખો (ઓછામાં ઓછા 2 અક્ષર).",
    errEnterMobile: "કૃપા કરીને માન્ય 10-અંકનો મોબાઇલ નંબર દાખલ કરો.",
    errRequestOtpFirst: "કૃપા કરીને પહેલા OTP ની વિનંતી કરો.",
    errOtpExpired: "OTP સમય સમાપ્ત થયો. નવો OTP મેળવવા 'ફરી મોકલો' દબાવો.",
    errOtpIncorrect: "ખોટો 6-અંકનો OTP. કૃપા કરીને SMS પોપઅપ જુઓ.",
    toastMobileVerified: "મોબાઇલ સફળતાપૂર્વક વેરિફાય થઈ ગયો!",
    clinicQrLinkPrefix: "ક્લિનિક QR લિંક:",
    clinicQrLinkSuffix: "તરત બુક કરવા માટે મોબાઇલ વેરિફાય કરો.",
    directClinicBanner: "📌 ડાયરેક્ટ ક્લિનિક લિંક મળી. આગળ વધવા OTP થી મોબાઇલ વેરિફાય કરો.",
    verifiedDirBadge: "વેરિફાઇડ ડૉક્ટર ડિરેક્ટરી",
    loadingDoctors: "વેરિફાઇડ ડૉક્ટર્સ લોડ થઈ રહ્યા છે...",
    gpsDetecting: "📍 તમારું લોકેશન શોધાઈ રહ્યું છે...",
    gpsDefaultCity: "ચાંદખેડા, અમદાવાદ (ડિફોલ્ટ)",
    gpsLiveLabel: "લાઇવ GPS",
    toastGpsUpdated: "GPS દ્વારા લોકેશન અપડેટ થઈ ગયું!",
    toastGpsUnavailable: "GPS ઉપલબ્ધ નથી — ચાંદખેડા, અમદાવાદ વપરાઈ રહ્યું છે.",
    toastGpsDenied: "GPS મંજૂરી નથી — ચાંદખેડા, અમદાવાદ વપરાઈ રહ્યું છે.",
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
    selectedClinicBadge: "📌 પસંદ કરેલ ક્લિનિક",
    aiVerifiedBadge: "✓ AI-વેરિફાઇડ",
    distanceAwaySuffix: "કિમી દૂર",
    timingsLabel: "સમય",
    addressLabel: "સરનામું",
    standardOpdHours: "નિયમિત OPD સમય",
    liveStatusPill: "આરોગ્યQ • લાઇવ સ્થિતિ",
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
    generatingTokenBtn: "ટોકન બની રહ્યું છે...",
    errBookingName: "કૃપા કરીને સાચું દર્દીનું નામ લખો (ઓછામાં ઓછા 2 અક્ષર).",
    errBookingPhone: "કૃપા કરીને 10-અંકનો માન્ય મોબાઇલ નંબર લખો.",
    errBookingFailedPrefix: "ટોકન બની શક્યું નહીં:",
    toastTokenConfirmed: "ટોકન કન્ફર્મ થયું!",
    toastQueueResetRebook: "કતાર રીસેટ થઈ. કૃપા કરીને નવું ટોકન બુક કરો.",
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
    errCancelFailed: "હાલમાં ટોકન રદ થઈ શક્યો નહીં.",
    firstInQueue: "0 (પહેલા નંબરે)",
    nextInLine: "0 (હવે તમારો વારો!)",
    doctorStartsSoon: "ડૉક્ટર થોડી વારમાં શરૂ કરશે",
    minsSuffix: "મિનિટ",
    feesLabel: "ફી",
    navoFeeLabel: "નવો કેસ ફી",
    junoFeeLabel: "જૂનો કેસ ફી",
    junoShortTag: "જૂનો કેસ",
    avgPtLabel: "સરેરાશ",
    onBreakBadge: "🟡 બ્રેક પર",
    noVerifiedDocs: "હજુ સુધી કોઈ વેરિફાઇડ ડૉક્ટર નોંધાયેલ નથી.",
    noMatchingDocs: "તમારી શોધ મુજબ કોઈ ડૉક્ટર મળ્યા નથી.",
    caseTypeLabel: "કેસનો પ્રકાર *",
    navoCaseTitle: "નવો કેસ",
    junoCaseTitle: "જૂનો કેસ",
    navoCaseShort: "નવો કેસ",
    junoCaseShort: "જૂનો કેસ",
    standardVisit: "સામાન્ય મુલાકાત",
    bookingSummaryLabel: "વિગત",
    consultationFeeLabel: "કન્સલ્ટેશન ફી",
    junoNotePrefix: "નોંધ: જૂનો કેસ તમારી છેલ્લી મુલાકાતથી માત્ર",
    junoNoteSuffix: "સુધી જ માન્ય રહેશે.",
    monthSingular: "મહિના",
    monthPlural: "મહિના",
    // Doctor Portal & Dashboard
    docDeskDefaultClinic: "આરોગ્યQ ડૉક્ટર ડેસ્ક",
    docDeskDefaultSub: "ક્લિનિક લૉગિન અને રજીસ્ટ્રેશન",
    docVerifiedHeaderBadge: "✓ AI વેરિફાઇડ",
    docPortalBadge: "ડૉક્ટર પોર્ટલ",
    docAuthTitle: "ક્લિનિક લૉગિન અને રજીસ્ટ્રેશન",
    tabDoctorLogin: "લૉગિન",
    tabDoctorRegister: "નવું ક્લિનિક રજીસ્ટર કરો",
    docLoginHint: "તમારું કેબિન ડેશબોર્ડ ખોલવા માટે રજીસ્ટર્ડ 10-અંકનો ક્લિનિક મોબાઇલ નંબર દાખલ કરો (ડેમો ક્લિનિક: 9825011101–9825011106).",
    dLoginPhoneLabel: "રજીસ્ટર્ડ મોબાઇલ નંબર *",
    dLoginPhonePlaceholder: "દા.ત., 9825011101",
    btnDoctorLogin: "કેબિન ડેશબોર્ડમાં લૉગિન કરો",
    btnDoctorLoggingIn: "લૉગિન થઈ રહ્યું છે...",
    errDocLoginPhone: "કૃપા કરીને તમારો રજીસ્ટર્ડ 10-અંકનો મોબાઇલ નંબર દાખલ કરો.",
    errDocNotFound: "આ મોબાઇલ નંબર પર કોઈ ક્લિનિક મળ્યું નથી. 'નવું ક્લિનિક રજીસ્ટર કરો' પસંદ કરો.",
    errDocLoginFailed: "લૉગિન નિષ્ફળ:",
    toastDocWelcomeBack: "ફરી સ્વાગત છે,",
    regNameLabel: "પૂરું નામ *",
    regNamePlaceholder: "દા.ત., ડૉ. આરવ પટેલ",
    regSpecialtyLabel: "સ્પેશિયાલિટી *",
    regDegreeLabel: "ડિગ્રી *",
    regDegreePlaceholder: "દા.ત., MBBS, MD",
    regRegNoLabel: "મેડિકલ રજીસ્ટ્રેશન નં. *",
    regRegNoPlaceholder: "દા.ત., G-48291",
    regClinicNameLabel: "ક્લિનિકનું નામ *",
    regClinicNamePlaceholder: "દા.ત., સિટી કેર ક્લિનિક",
    regPhoneLabel: "10-અંકનો મોબાઇલ નંબર *",
    regAddressLabel: "પૂરું સરનામું *",
    regAddressPlaceholder: "દા.ત., 204 સિલ્વર પ્લાઝા, સીજી રોડ, અમદાવાદ",
    regTimingsLabel: "ક્લિનિક સમય *",
    regTimingsPlaceholder: "દા.ત., 9:00 AM - 1:00 PM, 5:00 PM - 8:00 PM",
    regAvgMinsLabel: "સરેરાશ મિનિટ / દર્દી *",
    regFeesLabel: "નવો કેસ ફી (₹) *",
    regOldCaseFeesLabel: "જૂનો કેસ ફી (₹)",
    regOldCaseFeesPlaceholder: "વૈકલ્પિક (ખાલી હોય તો સરખી)",
    regValidityMonthsLabel: "જૂનો કેસ માન્યતા (મહિના)",
    regValidityHint: "0 = નવો/જૂનો નિયમ છુપાવો",
    clinicGpsPrefix: "ક્લિનિક GPS:",
    clinicGpsCapturing: "📍 ક્લિનિક GPS લેવાઈ રહ્યું છે...",
    clinicGpsCaptured: "📍 ક્લિનિક GPS લેવાઈ ગયું",
    toastClinicGpsCaptured: "ક્લિનિક GPS લેવાઈ ગયું!",
    btnCaptureGps: "હાલનું GPS લો",
    regPhotoTitle: "ડૉક્ટર ફોટો / ડિગ્રી ID અપલોડ (AI વેરિફિકેશન) *",
    regPhotoSub: "લોકલ વેરિફાય થઈ 120x120 JPEG માં રિસાઇઝ થાય છે (Firebase Storage વગર).",
    aiVerifyInitial: "AI વેરિફિકેશન ચાલુ છે...",
    aiStep1Default: "ઇમેજની સ્પષ્ટતા તપાસવી",
    aiStep2Default: "ડિગ્રી અને મેડિકલ રજીસ્ટ્રેશન ફોર્મેટ તપાસવું",
    aiStep3Default: "AI વેરિફાઇડ",
    btnRegUploadPrompt: "રજીસ્ટર કરવા માટે ડિગ્રી ફોટો અપલોડ કરી AI વેરિફિકેશન કરો",
    btnRegVerifying: "AI વેરિફિકેશન ચાલુ છે...",
    btnRegClearerPhoto: "વધુ સ્પષ્ટ ડિગ્રી ફોટો અપલોડ કરો",
    btnRegSubmitReady: "રજીસ્ટ્રેશન પૂર્ણ કરો અને ડેશબોર્ડ ખોલો",
    btnRegCreating: "વેરિફાઇડ ક્લિનિક બની રહ્યું છે...",
    errPhotoType: "કૃપા કરીને તમારી મેડિકલ ડિગ્રી / ID નો ફોટો (JPG, PNG, અથવા WEBP) અપલોડ કરો.",
    errPhotoSize: "ફોટો ફાઇલ ખાલી ન હોવી જોઈએ અને 10 MB થી નાની હોવી જોઈએ.",
    errPhotoUnreadable: "ફોટોની સ્પષ્ટતા વંચાઈ શકી નહીં. કૃપા કરીને સાચો ડિગ્રી ફોટો પસંદ કરો.",
    aiStep1Head: "સ્ટેપ 1/3: ઇમેજની સ્પષ્ટતા તપાસી રહ્યું છે...",
    aiStep1Active: "ઇમેજની સ્પષ્ટતા તપાસી રહ્યું છે...",
    aiStep1FailHead: "ઇમેજ સ્પષ્ટતા તપાસ નિષ્ફળ",
    aiStep1LowRes: "ઇમેજ રિઝોલ્યુશન ખૂબ ઓછું છે. વધુ સ્પષ્ટ ફોટો અપલોડ કરો.",
    aiStep2Head: "સ્ટેપ 2/3: ડિગ્રી અને મેડિકલ રજીસ્ટ્રેશન ફોર્મેટ તપાસી રહ્યું છે...",
    aiStep2Active: "ડિગ્રી અને મેડિકલ રજીસ્ટ્રેશન ફોર્મેટ તપાસી રહ્યું છે...",
    aiStep2Validated: "ડિગ્રી અને રજી. નં. વેરિફાઇડ",
    aiStep2Fallback: "ડોક્યુમેન્ટ લેઆઉટ માન્ય (સબમિટ સમયે ડિગ્રી અને રજી. નં. તપાસાશે)",
    aiStep3Head: "સ્ટેપ 3/3: AI વેરિફિકેશન પૂર્ણ",
    toastDegreeVerified: "ડિગ્રી AI-વેરિફાઇડ થઈ ગઈ!",
    errRegName: "કૃપા કરીને ડૉક્ટરનું પૂરું નામ લખો.",
    errRegDegree: "કૃપા કરીને માન્ય મેડિકલ ડિગ્રી લખો (દા.ત., MBBS, MD).",
    errRegNo: "મેડિકલ રજીસ્ટ્રેશન નં. 4–40 અક્ષરનો હોવો જોઈએ (અક્ષરો, અંકો, '-' અથવા '/').",
    errRegClinicDetails: "કૃપા કરીને ક્લિનિકનું નામ, પૂરું સરનામું અને સમય ભરો.",
    errRegNumbers: "કૃપા કરીને માન્ય ફી (>= 0), જૂનો કેસ માન્યતા (0–24 મહિના) અને સરેરાશ મિનિટ (1–60) લખો.",
    errRegPhone: "કૃપા કરીને માન્ય 10-અંકનો મોબાઇલ નંબર દાખલ કરો.",
    errRegAiPhoto: "કૃપા કરીને ડિગ્રી / ID ફોટો અપલોડ કરો અને AI વેરિફિકેશન પૂર્ણ થવા દો.",
    errRegDuplicatePhone: "આ મોબાઇલ નંબર પહેલેથી રજીસ્ટર છે. કૃપા કરીને લૉગિન ટેબ વાપરો.",
    toastClinicRegistered: "ક્લિનિક રજીસ્ટર અને AI-વેરિફાઇડ થઈ ગયું!",
    errRegFailed: "રજીસ્ટ્રેશન નિષ્ફળ:",
    statTotalPatientsLabel: "આજના કુલ દર્દીઓ",
    statOnlineVsWalkinLabel: "ઓનલાઇન વિરુદ્ધ વૉક-ઇન",
    statEstValueLabel: "અંદાજિત કન્સલ્ટેશન રકમ",
    statOnlineShort: "ઓનલાઇન",
    statWalkinShort: "વૉક-ઇન",
    clinicOpenBtn: "🟢 ક્લિનિક ખુલ્લું છે",
    clinicBreakBtn: "🟡 બ્રેક પર (15 મિ.)",
    copyClinicLinkBtn: "ક્લિનિક લિંક કોપી કરો",
    resetQueueBtn: "કતાર રીસેટ કરો",
    cabinControlTitle: "ડૉક્ટર કેબિન કંટ્રોલ",
    currentlyInsideCabinLabel: "હાલ કેબિનની અંદર",
    totalIssuedLabel: "કુલ જારી:",
    waitingStatLabel: "પ્રતીક્ષામાં:",
    patientInsideFallback: "દર્દી અંદર છે",
    noActiveConsultation: "હજુ સુધી કોઈ સક્રિય તપાસ નથી",
    callNextPrefix: "આગળના દર્દીને બોલાવો",
    noPatientsWaitingBtn: "કોઈ દર્દી પ્રતીક્ષામાં નથી",
    walkinCounterTitle: "વૉક-ઇન અને ઇમરજન્સી કાઉન્ટર",
    walkinPlaceholder: "વૉક-ઇન / ઇમરજન્સી દર્દીનું નામ",
    btnWalkIn: "+ વૉક-ઇન",
    btnEmergency: "+ ઇમરજન્સી",
    receptionQrTitle: "ક્લિનિક રિસેપ્શન QR",
    receptionQrDesc: "દર્દીઓ સીધું તમારું બુકિંગ પેજ ખોલવા રિસેપ્શન પર આ QR સ્કેન કરી શકે છે.",
    copyPatientLinkQrBtn: "દર્દી લિંક કોપી કરો",
    liveQueueTitle: "લાઇવ દર્દી કતાર",
    liveQueueSubtitle: "ઓનલાઇન OTP અને વૉક-ઇન ટોકન લાઇવ સિંક થાય છે",
    filterAll: "બધા",
    filterWaiting: "પ્રતીક્ષામાં",
    filterDone: "પૂર્ણ",
    emptyQueueMsg: "હજુ સુધી કોઈ ટોકન બુક થયો નથી...",
    emptyFilterMsg: "આ ફિલ્ટરમાં કોઈ દર્દી નથી.",
    statusWaiting: "પ્રતીક્ષામાં",
    statusInCabin: "કેબિનમાં",
    statusDone: "પૂર્ણ",
    statusSkipped: "સ્કિપ",
    emergencyBadge: "🚨 ઇમરજન્સી",
    typeEmergency: "ઇમરજન્સી",
    typeOnline: "ઓનલાઇન",
    typeWalkin: "વૉક-ઇન",
    counterLabel: "કાઉન્ટર",
    btnRestore: "પાછા લો",
    btnSkip: "સ્કિપ",
    toastNoWaiting: "કતારમાં કોઈ દર્દી બાકી નથી!",
    toastCalledToken: "બોલાવેલ ટોકન",
    toastAlreadyMoved: "આ ટોકન કતારમાં પહેલેથી આગળ નીકળી ગયો છે.",
    toastTokenSkipped: "ટોકન સ્કિપ થયું",
    toastTokenRestored: "ટોકન ફરી કતારમાં લેવાયું",
    confirmResetQueue: "શું તમે આ ક્લિનિકના બધા ટોકન સાફ કરીને #0 થી ફરી શરૂ કરવા માંગો છો?",
    toastQueueResetDone: "કતાર #0 પર રીસેટ થઈ",
    toastLinkCopied: "ક્લિનિક દર્દી લિંક કોપી થઈ ગઈ!",
    toastBreakOn: "🟡 ક્લિનિક બ્રેક પર સેટ થયું (15 મિ.)",
    toastBreakOff: "🟢 ક્લિનિક હવે ખુલ્લું છે",
    walkinDefaultName: "વૉક-ઇન દર્દી",
    emergencyDefaultName: "ઇમરજન્સી દર્દી",
    toastWalkinAdded: "વૉક-ઇન ઉમેરાયું",
    toastEmergencyPlaced: "કતારમાં સૌથી આગળ મૂકાયું!",
    opdCardTitle: "ડૉક્ટર આગમન અને OPD સ્થિતિ",
    opdNotArrivedBadge: "⏳ ડૉક્ટર હજુ આવ્યા નથી",
    opdLiveBadge: "🟢 OPD લાઇવ - તપાસ શરૂ થઈ",
    opdWaitingDesc: "તમે OPD શરૂ ન કરો ત્યાં સુધી દર્દીઓનો રાહ જોવાનો ટાઈમર શરૂ થશે નહીં.",
    opdArrivedAtLabel: "આગમન સમય:",
    btnStartOpd: "OPD શરુ કરો / હું આવી ગયો છું",
    btnEndOpd: "OPD પૂર્ણ કરો / બ્રેક લો",
    patientOpdWaitingBanner: "⏳ ડૉક્ટર હજુ આવ્યા નથી. તપાસ થોડી વારમાં શરૂ થશે.",
    patientOpdLiveBanner: "🟢 ડૉક્ટર આવી ગયા છે! દર્દીઓની તપાસ હાલ ચાલુ છે.",
    patientOpdStartedAtPrefix: "શરૂ:",
    dirOpdLiveBadge: "🟢 OPD લાઇવ",
    dirOpdPendingBadge: "⏳ ડૉક્ટરની રાહમાં",
    waitPendingArrival: "ડૉક્ટર આવ્યા બાદ શરૂ થશે",
    etaPrefix: "અંદાજે",
    toastOpdStarted: "🟢 OPD શરૂ થયું! દર્દીઓનો લાઇવ સમય હવે ચાલુ છે.",
    toastOpdEnded: "🟡 OPD બંધ / બ્રેક પર રાખવામાં આવ્યું છે.",
    bookingWindowTitle: "દૈનિક બુકિંગ સમય",
    bookingWindowOpenBadge: "● ખુલ્લું છે",
    bookingWindowClosedBadge: "● બંધ છે",
    bookingWindowPausedBadge: "⏸ આજ માટે બંધ",
    dailyBookingOpenPrefix: "દૈનિક બુકિંગ ખુલ્લું:",
    bookingWindowRepeatNote: "તમે બદલો નહીં ત્યાં સુધી આ સમય દરરોજ આપમેળે લાગુ રહેશે.",
    editTimingBtn: "સમય બદલો",
    pauseBookingTodayBtn: "આજનું બુકિંગ બંધ કરો",
    reopenBookingTodayBtn: "આજનું બુકિંગ શરૂ કરો",
    bookingStartTimeLabel: "શરૂઆતનો સમય *",
    bookingEndTimeLabel: "સમાપ્તિ સમય *",
    saveTimingBtn: "સમય સાચવો",
    cancelBtn: "રદ કરો",
    errBookingWindowInvalid: "કૃપા કરીને સાચો શરૂઆત અને સમાપ્તિ સમય પસંદ કરો (શરૂઆતનો સમય સમાપ્તિ સમય પહેલાં હોવો જોઈએ).",
    bookingWindowSavedToast: "દૈનિક બુકિંગ સમય સાચવાઈ ગયો!",
    bookingPausedToast: "આજ માટે બુકિંગ બંધ કરવામાં આવ્યું છે.",
    bookingReopenedToast: "દૈનિક બુકિંગ ફરી શરૂ થઈ ગયું છે.",
    bookingOpenPrefix: "બુકિંગ દરરોજ",
    bookingOpenMid: "થી",
    bookingOpenSuffix: "સુધી ખુલ્લું રહેશે",
    bookingClosedPrefix: "બુકિંગ દરરોજ",
    bookingClosedPausedSuffix: "(ડૉક્ટર દ્વારા આજ માટે બંધ)",
    btnBookingClosed: "બુકિંગ બંધ છે",
    pageTitle: "AarogyaQ — મલ્ટી-ડૉક્ટર લાઇવ ક્લિનિક કતાર",
    tokenLabel: "ટોકન",
    minsShortUnit: " મિ.",
    perPatientShortUnit: " મિ./દર્દી",
    doctorFallback: "ડૉક્ટર",
    clinicFallback: "ક્લિનિક",
    patientFallback: "દર્દી",
    demoBannerTitle: "લોકલ ડેમો મોડ સક્રિય:",
    demoBannerDesc: "બ્રાઉઝર સ્ટોરેજમાં લોકલ ચાલી રહ્યું છે.",
    firebaseSyncErrTitle: "Firebase સિંક ભૂલ:",
    firebaseSyncErrHint: "Firebase Console માં Firestore ડેટાબેઝ અને નિયમો તપાસો.",
    errDocProfileUnavailable: "ડૉક્ટર ક્લિનિક પ્રોફાઇલ ઉપલબ્ધ નથી.",
    errDocRecordNotFoundLogin: "ડૉક્ટર ક્લિનિક રેકોર્ડ મળ્યો નહીં. કૃપા કરીને ફરી લૉગિન કરો.",
    errStoreDocNotFound: "પસંદ કરેલ ડૉક્ટર મળ્યા નથી.",
    errStoreDocNoLongerExists: "પસંદ કરેલ ડૉક્ટર પ્રોફાઇલ હવે ઉપલબ્ધ નથી.",
    upcomingTurnBadge: "🔔 આવનારો વારો",
    whatsappAlertBtn: "📲 WhatsApp એલર્ટ",
    alertSentBadge: "✅ એલર્ટ મોકલાયું",
    whatsappNoPhoneTitle: "આ વૉક-ઇન દર્દીનો મોબાઇલ નંબર ઉપલબ્ધ નથી",
    toastWhatsAppOpened: "WhatsApp એલર્ટ ખોલાયું:"
  }
};

const PATIENT_I18N = APP_I18N;

const SPECIALTY_I18N = {
  Pediatrician: { en: "Pediatrician", hi: "बाल रोग विशेषज्ञ", gu: "બાળ રોગ નિષ્ણાત" },
  Gynecologist: { en: "Gynecologist", hi: "स्त्री रोग विशेषज्ञ", gu: "સ્ત્રી રોગ નિષ્ણાત" },
  "General Physician": { en: "General Physician", hi: "सामान्य चिकित्सक", gu: "જનરલ ફિઝિશિયન" },
  Dentist: { en: "Dentist", hi: "दंत चिकित्सक", gu: "ડેન્ટિસ્ટ" },
  Orthopedic: { en: "Orthopedic", hi: "हड्डी रोग विशेषज्ञ", gu: "હાડકાના નિષ્ણાત" },
  Dermatologist: { en: "Dermatologist", hi: "त्वचा विशेषज्ञ", gu: "ચામડીના નિષ્ણાત" },
  ENT: { en: "ENT", hi: "ईएनटी विशेषज्ञ", gu: "ઇએનટી નિષ્ણાત" },
  Cardiologist: { en: "Cardiologist", hi: "हृदय रोग विशेषज्ञ", gu: "હૃદય રોગ નિષ્ણાત" }
};

function loadAppLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "gu" || saved === "hi" || saved === "en" ? saved : "en";
  } catch {
    return "en";
  }
}

let patientLang = loadAppLanguage();
let currentSyncStatus = "connecting";

function t(key) {
  const dict = APP_I18N[patientLang] || APP_I18N.en;
  return dict[key] !== undefined ? dict[key] : APP_I18N.en[key] || key;
}

const tPatient = t;

function tSpecialty(specialty) {
  if (!specialty) return "";
  const entry = SPECIALTY_I18N[specialty];
  if (!entry) return specialty;
  return entry[patientLang] || entry.en || specialty;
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
let selectedCaseType = "navo"; // "navo" | "juno"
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
let waitTimerInterval = null;
let activeBannerState = null; // { type, mode, rawErrorMessage }

function showFieldErrorKey(elId, msgKey) {
  const el = document.getElementById(elId);
  if (!el) return;
  if (el.dataset) el.dataset.errKey = msgKey;
  el.textContent = t(msgKey);
  el.classList.remove("hidden");
}

function hideFieldError(elId) {
  const el = document.getElementById(elId);
  if (!el) return;
  if (el.dataset) delete el.dataset.errKey;
  el.classList.add("hidden");
}

function refreshVisibleFieldErrors() {
  ["pAuthError", "pOtpError", "bookingError", "bookingWindowError", "dLoginError", "dRegError"].forEach((id) => {
    const el = document.getElementById(id);
    if (el && !el.classList.contains("hidden") && el.dataset && el.dataset.errKey) {
      el.textContent = t(el.dataset.errKey);
    }
  });
}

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

function getDoctorCaseValidityMonths(doctor) {
  if (!doctor || doctor.caseValidityMonths === null || doctor.caseValidityMonths === undefined) {
    return 0;
  }
  const months = Number(doctor.caseValidityMonths);
  return Number.isFinite(months) && months > 0 ? Math.floor(months) : 0;
}

function doctorHasCaseTypeRule(doctor) {
  return getDoctorCaseValidityMonths(doctor) > 0;
}

function getCaseFeeAmount(doctor, caseType = "navo") {
  const baseFee = Number(doctor && doctor.fees) || 0;
  if (!doctorHasCaseTypeRule(doctor) || caseType !== "juno") {
    return baseFee;
  }
  if (doctor.old_case_fees !== undefined && doctor.old_case_fees !== null && doctor.old_case_fees !== "") {
    const oldFee = Number(doctor.old_case_fees);
    if (Number.isFinite(oldFee) && oldFee >= 0) return oldFee;
  }
  return baseFee;
}

function formatJunoValidityNote(months) {
  const unit = months === 1 ? tPatient("monthSingular") : tPatient("monthPlural");
  return `${tPatient("junoNotePrefix")} ${months} ${unit} ${tPatient("junoNoteSuffix")}`;
}

function getLocalTodayIso(nowDate = new Date()) {
  const y = nowDate.getFullYear();
  const m = String(nowDate.getMonth() + 1).padStart(2, "0");
  const d = String(nowDate.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseTimeToMinutes(hhmm) {
  if (typeof hhmm !== "string" || !/^\d{2}:\d{2}$/.test(hhmm)) return null;
  const [hStr, mStr] = hhmm.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isInteger(h) || !Number.isInteger(m) || h < 0 || h > 23 || m < 0 || m > 59) {
    return null;
  }
  return h * 60 + m;
}

function formatHHMM12Hour(hhmm) {
  const mins = parseTimeToMinutes(hhmm);
  if (mins === null) return hhmm || "";
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
}

function getBookingWindowStatus(doctor, nowDate = new Date()) {
  const rawStart = doctor && parseTimeToMinutes(doctor.bookingStartTime) !== null
    ? doctor.bookingStartTime
    : "00:00";
  const rawEnd = doctor && parseTimeToMinutes(doctor.bookingEndTime) !== null
    ? doctor.bookingEndTime
    : "23:59";
  const startMins = parseTimeToMinutes(rawStart);
  const endMins = parseTimeToMinutes(rawEnd);
  const nowMins = nowDate.getHours() * 60 + nowDate.getMinutes();

  const isPausedToday = Boolean(doctor && doctor.bookingPausedDate === getLocalTodayIso(nowDate));
  const inTimeWindow = startMins <= endMins
    ? nowMins >= startMins && nowMins <= endMins
    : nowMins >= startMins || nowMins <= endMins;

  return {
    allowed: !isPausedToday && inTimeWindow,
    isPausedToday,
    inTimeWindow,
    startTime: rawStart,
    endTime: rawEnd,
    startFormatted: formatHHMM12Hour(rawStart),
    endFormatted: formatHHMM12Hour(rawEnd)
  };
}

function formatBookingWindowOpenText(winStatus) {
  const suffix = APP_I18N[patientLang] && APP_I18N[patientLang].bookingOpenSuffix
    ? ` ${t("bookingOpenSuffix")}`
    : "";
  return `${t("bookingOpenPrefix")} ${winStatus.startFormatted} ${t("bookingOpenMid")} ${winStatus.endFormatted}${suffix}`;
}

function formatBookingWindowClosedText(winStatus) {
  const suffix = APP_I18N[patientLang] && APP_I18N[patientLang].bookingOpenSuffix
    ? ` ${t("bookingOpenSuffix")}`
    : ".";
  const base = `${t("bookingClosedPrefix")} ${winStatus.startFormatted} ${t("bookingOpenMid")} ${winStatus.endFormatted}${suffix}`;
  return winStatus.isPausedToday ? `${base} ${t("bookingClosedPausedSuffix")}` : base;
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
        old_case_fees: 250,
        caseValidityMonths: 1,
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
        is_on_break: false,
        opd_started: false,
        opd_arrived_at: null,
        current_called_at: null,
        bookingStartTime: "00:00",
        bookingEndTime: "23:59",
        bookingPausedDate: null,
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
        old_case_fees: 350,
        caseValidityMonths: 3,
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
        is_on_break: false,
        opd_started: false,
        opd_arrived_at: null,
        current_called_at: null,
        bookingStartTime: "00:00",
        bookingEndTime: "23:59",
        bookingPausedDate: null,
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
        old_case_fees: 200,
        caseValidityMonths: 1,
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
        is_on_break: false,
        opd_started: false,
        opd_arrived_at: null,
        current_called_at: null,
        bookingStartTime: "00:00",
        bookingEndTime: "23:59",
        bookingPausedDate: null,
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
        old_case_fees: 250,
        caseValidityMonths: 0,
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
        is_on_break: false,
        opd_started: false,
        opd_arrived_at: null,
        current_called_at: null,
        bookingStartTime: "00:00",
        bookingEndTime: "23:59",
        bookingPausedDate: null,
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
        old_case_fees: 400,
        caseValidityMonths: 2,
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
        is_on_break: false,
        opd_started: false,
        opd_arrived_at: null,
        current_called_at: null,
        bookingStartTime: "00:00",
        bookingEndTime: "23:59",
        bookingPausedDate: null,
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
        old_case_fees: 350,
        caseValidityMonths: 2,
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
        is_on_break: false,
        opd_started: false,
        opd_arrived_at: null,
        current_called_at: null,
        bookingStartTime: "00:00",
        bookingEndTime: "23:59",
        bookingPausedDate: null,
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

function formatIndiaWhatsAppNumber(rawPhone) {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return `91${digits.slice(1)}`;
  }
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits.startsWith("91") ? digits : `91${digits}`;
}

function buildWhatsAppAlertMessage({ token, doctorData, aheadCount, lang = patientLang }) {
  const patientName = (token && token.patient_name) || t("patientFallback");
  const clinicName = (doctorData && doctorData.clinic_name) || t("clinicFallback");
  const tokenNum = token && token.token_number ? token.token_number : "--";
  const avgMins = (doctorData && Number(doctorData.avg_mins) > 0)
    ? Number(doctorData.avg_mins)
    : (queueState.avg_mins || DEFAULT_AVG_MINS);
  const safeAhead = Number.isFinite(aheadCount) && aheadCount >= 0 ? aheadCount : 3;
  const estMins = Math.max(avgMins, safeAhead * avgMins);

  if (lang === "gu") {
    return `નમસ્તે ${patientName}, ${clinicName} ખાતે તમારો નંબર (ટોકન #${tokenNum}) લગભગ ${estMins} મિનિટમાં આવશે (${safeAhead} દર્દી બાકી છે). કૃપા કરીને ક્લિનિક પર પહોંચો.`;
  }
  if (lang === "hi") {
    const aheadPhrase = safeAhead === 1 ? "1 मरीज़ बाकी है" : `${safeAhead} मरीज़ बाकी हैं`;
    return `नमस्ते ${patientName}, ${clinicName} में आपका नंबर (टोकन #${tokenNum}) लगभग ${estMins} मिनट में आएगा (${aheadPhrase})। कृपया क्लिनिक पहुँचें।`;
  }
  const patientWord = safeAhead === 1 ? "patient" : "patients";
  return `Hello ${patientName}, your turn at ${clinicName} (Token #${tokenNum}) will come in about ${estMins} minutes (${safeAhead} ${patientWord} ahead). Please reach the clinic soon.`;
}

function setSyncStatus(status) {
  currentSyncStatus = status || "connecting";
  const landingBadge = document.getElementById("landingSyncBadge");
  const pBadge = document.getElementById("pSyncModeBadge");
  const pDot = document.getElementById("pLiveDot");
  const dBadge = document.getElementById("dSyncModeBadge");

  if (status === "firebase_live") {
    const label = t("syncFirebaseLive");
    if (landingBadge) {
      landingBadge.textContent = label;
      landingBadge.className = "text-emerald-300";
    }
    if (pBadge) {
      pBadge.textContent = label;
    }
    if (pDot) {
      pDot.className = "h-2 w-2 rounded-full bg-emerald-300 animate-pulse";
    }
    if (dBadge) {
      dBadge.textContent = label;
      dBadge.className = "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300 border border-emerald-700 shrink-0";
    }
  } else if (status === "firebase_error") {
    const label = t("syncFirebaseError");
    if (landingBadge) {
      landingBadge.textContent = label;
      landingBadge.className = "text-rose-300";
    }
    if (pBadge) {
      pBadge.textContent = label;
    }
    if (pDot) {
      pDot.className = "h-2 w-2 rounded-full bg-rose-400";
    }
    if (dBadge) {
      dBadge.textContent = label;
      dBadge.className = "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-900/60 text-rose-300 border border-rose-700 shrink-0";
    }
  } else if (status === "demo") {
    const label = t("syncDemoMode");
    if (landingBadge) {
      landingBadge.textContent = label;
      landingBadge.className = "text-amber-300";
    }
    if (pBadge) {
      pBadge.textContent = label;
    }
    if (pDot) {
      pDot.className = "h-2 w-2 rounded-full bg-amber-300 animate-pulse";
    }
    if (dBadge) {
      dBadge.textContent = label;
      dBadge.className = "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-900/60 text-amber-300 border border-amber-700 shrink-0";
    }
  } else {
    const label = t("connecting");
    if (landingBadge) {
      landingBadge.textContent = label;
      landingBadge.className = "text-slate-300";
    }
    if (pBadge) pBadge.textContent = label;
    if (dBadge) dBadge.textContent = label;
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
  activeBannerState = null;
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
  title.textContent = t("simSmsTitle");

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "text-[11px] text-slate-400 hover:text-white font-bold";
  closeBtn.textContent = t("simSmsClose");
  closeBtn.addEventListener("click", () => card.remove());

  top.appendChild(title);
  top.appendChild(closeBtn);

  const body = document.createElement("p");
  body.className = "text-xs text-slate-200";
  body.textContent = `${t("simSmsPrefix")} ${phone}: ${t("simSmsOtpText")} `;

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

function calculateDynamicWaitEstimate({ turnsBefore, avgMins, doctorData }) {
  if (!doctorData || doctorData.opd_started !== true || !doctorData.opd_arrived_at) {
    return { started: false, mins: null, etaText: "" };
  }
  const arrivedAt = Number(doctorData.opd_arrived_at) || Date.now();
  const anchorAt = Math.max(arrivedAt, Number(doctorData.current_called_at) || arrivedAt);
  const safeAvg = Number(avgMins) > 0 ? Number(avgMins) : DEFAULT_AVG_MINS;

  if (turnsBefore <= 0) {
    const readyTs = Math.max(Date.now(), anchorAt);
    return { started: true, mins: 0, etaText: formatTime(readyTs) };
  }

  const totalSlotMins = turnsBefore * safeAvg;
  const elapsedMins = Math.max(0, Math.floor((Date.now() - anchorAt) / 60000));
  const remainingMins = Math.max(1, totalSlotMins - elapsedMins);
  const etaTs = Date.now() + remainingMins * 60000;
  return { started: true, mins: remainingMins, etaText: formatTime(etaTs) };
}

function syncWaitTimerInterval() {
  const shouldTick = Boolean(
    currentRole === "patient" &&
    selectedDoctorId &&
    activeDoctorData &&
    activeDoctorData.opd_started === true &&
    activeDoctorData.is_on_break !== true
  );
  if (shouldTick && !waitTimerInterval) {
    waitTimerInterval = setInterval(() => {
      if (
        currentRole !== "patient" ||
        !selectedDoctorId ||
        !activeDoctorData ||
        activeDoctorData.opd_started !== true
      ) {
        clearInterval(waitTimerInterval);
        waitTimerInterval = null;
        return;
      }
      updatePatientTicketUI();
    }, 15000);
  } else if (!shouldTick && waitTimerInterval) {
    clearInterval(waitTimerInterval);
    waitTimerInterval = null;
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
          const seedMap = new Map(buildSeedDoctors().map((d) => [d.id, d.data]));
          let patched = false;
          parsed.doctors.forEach((docObj) => {
            const seed = seedMap.get(docObj.id);
            if (!seed) return;
            if (docObj.caseValidityMonths === undefined) {
              docObj.caseValidityMonths = seed.caseValidityMonths;
              patched = true;
            }
            if (docObj.old_case_fees === undefined && seed.old_case_fees !== undefined) {
              docObj.old_case_fees = seed.old_case_fees;
              patched = true;
            }
          });
          if (patched) {
            localStorage.setItem(DEMO_STATE_KEY, JSON.stringify(parsed));
          }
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
        is_on_break: false,
        opd_started: false,
        opd_arrived_at: null,
        current_called_at: null,
        bookingStartTime: "00:00",
        bookingEndTime: "23:59",
        bookingPausedDate: null,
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
    async issueToken({ doctorId, name, phone, type, caseType = null }) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (!docObj) throw new Error(t("errStoreDocNotFound"));

      if (type === "qr_online") {
        const winStatus = getBookingWindowStatus(docObj);
        if (!winStatus.allowed) {
          throw new Error(formatBookingWindowClosedText(winStatus));
        }
      }

      const sessionId = docObj.session_id || generateSessionId();
      const nextNum = (docObj.last_token || 0) + 1;
      docObj.last_token = nextNum;
      docObj.session_id = sessionId;

      const hasCaseRule = doctorHasCaseTypeRule(docObj);
      const caseTypeKey = hasCaseRule ? (caseType === "juno" ? "juno" : "navo") : null;
      const caseTypeLabel = caseTypeKey ? (caseTypeKey === "juno" ? "Juno Case" : "Navo Case") : null;
      const consultationFee = getCaseFeeAmount(docObj, caseTypeKey || "navo");

      const id = `demo_${generateSessionId()}`;
      state.tokens.push({
        id,
        doctor_id: doctorId,
        token_number: nextNum,
        patient_name: name,
        phone: phone,
        type: type,
        case_type: caseTypeLabel,
        case_type_key: caseTypeKey,
        consultation_fee: consultationFee,
        is_emergency: false,
        status: "waiting",
        created_at: Date.now()
      });
      writeDemoState(state);
      return { tokenId: id, tokenNumber: nextNum, sessionId, caseType: caseTypeLabel, caseTypeKey, consultationFee };
    },
    async insertEmergency({ doctorId, name }) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (!docObj) throw new Error(t("errStoreDocNotFound"));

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
    async setOpdStatus(doctorId, started) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (!docObj) return null;
      if (started) {
        docObj.opd_started = true;
        docObj.opd_arrived_at = Date.now();
        docObj.is_on_break = false;
      } else {
        docObj.opd_started = false;
        docObj.opd_arrived_at = null;
        docObj.current_called_at = null;
        docObj.is_on_break = false;
      }
      writeDemoState(state);
      return {
        opd_started: docObj.opd_started,
        opd_arrived_at: docObj.opd_arrived_at
      };
    },
    async setBookingWindow(doctorId, { bookingStartTime, bookingEndTime, bookingPausedDate }) {
      const state = readDemoState();
      const docObj = state.doctors.find((d) => d.id === doctorId);
      if (!docObj) return null;
      if (bookingStartTime !== undefined) docObj.bookingStartTime = bookingStartTime;
      if (bookingEndTime !== undefined) docObj.bookingEndTime = bookingEndTime;
      if (bookingPausedDate !== undefined) docObj.bookingPausedDate = bookingPausedDate;
      writeDemoState(state);
      return {
        bookingStartTime: docObj.bookingStartTime,
        bookingEndTime: docObj.bookingEndTime,
        bookingPausedDate: docObj.bookingPausedDate
      };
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
      docObj.current_called_at = docObj.opd_started ? Date.now() : null;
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
    async markWhatsAppAlertSent(doctorId, tokenId) {
      const state = readDemoState();
      const target = state.tokens.find((t) => t.id === tokenId && t.doctor_id === doctorId);
      if (!target) return { ok: false };
      target.whatsapp_alert_sent = true;
      target.whatsapp_alert_sent_at = Date.now();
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
        docObj.is_on_break = false;
        docObj.opd_started = false;
        docObj.opd_arrived_at = null;
        docObj.current_called_at = null;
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
  let seedBackfillDone = false;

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

  async function backfillSeedDoctorCaseConfig(snapshot) {
    if (seedBackfillDone || snapshot.empty) return;
    seedBackfillDone = true;
    const seedMap = new Map(buildSeedDoctors().map((d) => [d.id, d.data]));
    const batch = writeBatch(db);
    let updatesCount = 0;
    snapshot.docs.forEach((docSnap) => {
      const seed = seedMap.get(docSnap.id);
      if (!seed) return;
      const data = docSnap.data();
      const patch = {};
      if (data.caseValidityMonths === undefined) {
        patch.caseValidityMonths = seed.caseValidityMonths;
      }
      if (data.old_case_fees === undefined && seed.old_case_fees !== undefined) {
        patch.old_case_fees = seed.old_case_fees;
      }
      if (Object.keys(patch).length > 0) {
        batch.update(docSnap.ref, patch);
        updatesCount += 1;
      }
    });
    if (updatesCount > 0) {
      await batch.commit();
    }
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
          } else {
            backfillSeedDoctorCaseConfig(snapshot).catch(() => {
              // Ignore optional backfill errors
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
          opd_started: false,
          opd_arrived_at: null,
          current_called_at: null,
          bookingStartTime: "00:00",
          bookingEndTime: "23:59",
          bookingPausedDate: null,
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
    async issueToken({ doctorId, name, phone, type, caseType = null }) {
      const doctorRef = doc(doctorsCol, doctorId);
      return runTransaction(db, async (transaction) => {
        const dSnap = await transaction.get(doctorRef);
        if (!dSnap.exists()) {
          throw new Error(t("errStoreDocNoLongerExists"));
        }

        const data = dSnap.data();
        if (type === "qr_online") {
          const winStatus = getBookingWindowStatus(data);
          if (!winStatus.allowed) {
            throw new Error(formatBookingWindowClosedText(winStatus));
          }
        }
        const nextNum = (data.last_token || 0) + 1;
        const sessionId = data.session_id || generateSessionId();

        const hasCaseRule = doctorHasCaseTypeRule(data);
        const caseTypeKey = hasCaseRule ? (caseType === "juno" ? "juno" : "navo") : null;
        const caseTypeLabel = caseTypeKey ? (caseTypeKey === "juno" ? "Juno Case" : "Navo Case") : null;
        const consultationFee = getCaseFeeAmount(data, caseTypeKey || "navo");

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
          case_type: caseTypeLabel,
          case_type_key: caseTypeKey,
          consultation_fee: consultationFee,
          is_emergency: false,
          status: "waiting",
          created_at: Date.now()
        });

        return { tokenId: tokenRef.id, tokenNumber: nextNum, sessionId, caseType: caseTypeLabel, caseTypeKey, consultationFee };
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
    async setOpdStatus(doctorId, started) {
      const patch = started
        ? { opd_started: true, opd_arrived_at: Date.now(), is_on_break: false }
        : { opd_started: false, opd_arrived_at: null, current_called_at: null, is_on_break: false };
      await updateDoc(doc(doctorsCol, doctorId), patch);
      return patch;
    },
    async setBookingWindow(doctorId, { bookingStartTime, bookingEndTime, bookingPausedDate }) {
      const patch = {};
      if (bookingStartTime !== undefined) patch.bookingStartTime = bookingStartTime;
      if (bookingEndTime !== undefined) patch.bookingEndTime = bookingEndTime;
      if (bookingPausedDate !== undefined) patch.bookingPausedDate = bookingPausedDate;
      await updateDoc(doc(doctorsCol, doctorId), patch);
      return patch;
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
        transaction.update(doctorRef, {
          current_serving: nextNum,
          current_called_at: data.opd_started ? Date.now() : null
        });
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
    async markWhatsAppAlertSent(_doctorId, tokenId) {
      await updateDoc(doc(tokensCol, tokenId), {
        whatsapp_alert_sent: true,
        whatsapp_alert_sent_at: Date.now()
      });
      return { ok: true };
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
        is_on_break: false,
        opd_started: false,
        opd_arrived_at: null,
        current_called_at: null,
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

function renderActiveBanner() {
  if (!activeBannerState) return;
  if (activeBannerState.mode === "demo") {
    showBanner("warning", `<strong>${escapeHtml(t("demoBannerTitle"))}</strong> ${escapeHtml(t("demoBannerDesc"))}`);
  } else if (activeBannerState.mode === "firebase_error") {
    const msg = escapeHtml(activeBannerState.rawErrorMessage || "Firestore error");
    showBanner("error", `<strong>${escapeHtml(t("firebaseSyncErrTitle"))}</strong> ${msg}. ${escapeHtml(t("firebaseSyncErrHint"))}`);
  }
}

if (isFirebaseConfigured) {
  setSyncStatus("firebase_live");
} else {
  setSyncStatus("demo");
  activeBannerState = { mode: "demo" };
  renderActiveBanner();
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
    activeBannerState = {
      mode: "firebase_error",
      rawErrorMessage: err && err.message ? err.message : "Unknown Firestore error"
    };
    renderActiveBanner();
  }
);

// ==================== NAVIGATION & SUBSCRIPTIONS ====================
function detachActiveDoctorListener() {
  if (typeof unsubActiveDoctor === "function") {
    unsubActiveDoctor();
    unsubActiveDoctor = null;
  }
  if (waitTimerInterval) {
    clearInterval(waitTimerInterval);
    waitTimerInterval = null;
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
    el.textContent = t("otpVerificationLabel");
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
    banner.textContent = `📌 ${t("clinicQrLinkPrefix")} ${docItem.clinic_name} (${docItem.name}). ${t("clinicQrLinkSuffix")}`;
  } else {
    banner.textContent = t("directClinicBanner");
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

function refreshPatientGpsLabel() {
  if (patientCoords && patientCoords.source === "gps") {
    updatePatientGpsLabel(`📍 ${t("gpsLiveLabel")} (${patientCoords.lat.toFixed(4)}, ${patientCoords.lng.toFixed(4)})`);
  } else if (patientGpsAttempted) {
    updatePatientGpsLabel(`📍 ${t("gpsDefaultCity")}`);
  } else {
    updatePatientGpsLabel(t("gpsDetecting"));
  }
}

function detectPatientLocation(isManual = false) {
  if (typeof navigator === "undefined" || !navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== "function") {
    patientCoords = { ...DEFAULT_COORDS };
    updatePatientGpsLabel(`📍 ${t("gpsDefaultCity")}`);
    renderDoctorsDirectory();
    if (isManual) showToast(t("toastGpsUnavailable"), "info");
    return;
  }

  updatePatientGpsLabel(t("gpsDetecting"));
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      patientCoords = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        source: "gps",
        label: "Live GPS"
      };
      updatePatientGpsLabel(`📍 ${t("gpsLiveLabel")} (${patientCoords.lat.toFixed(4)}, ${patientCoords.lng.toFixed(4)})`);
      renderDoctorsDirectory();
      if (isManual) showToast(t("toastGpsUpdated"), "success");
    },
    () => {
      patientCoords = { ...DEFAULT_COORDS };
      updatePatientGpsLabel(`📍 ${t("gpsDefaultCity")}`);
      renderDoctorsDirectory();
      if (isManual) showToast(t("toastGpsDenied"), "info");
    },
    { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
  );
}

function updateDoctorGpsLabel(text) {
  const el = document.getElementById("regGpsStatusText");
  if (el) el.textContent = text;
}

function refreshDoctorGpsLabel() {
  if (doctorDraftCoords && doctorDraftCoords.source === "gps") {
    updateDoctorGpsLabel(`${t("clinicGpsCaptured")} (${doctorDraftCoords.lat.toFixed(4)}, ${doctorDraftCoords.lng.toFixed(4)})`);
  } else {
    updateDoctorGpsLabel(`📍 ${t("clinicGpsPrefix")} ${t("gpsDefaultCity")}`);
  }
}

function captureDoctorDraftGps(isManual = false) {
  if (typeof navigator === "undefined" || !navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== "function") {
    doctorDraftCoords = { ...DEFAULT_COORDS };
    updateDoctorGpsLabel(`📍 ${t("clinicGpsPrefix")} ${t("gpsDefaultCity")}`);
    if (isManual) showToast(t("toastGpsUnavailable"), "info");
    return;
  }

  updateDoctorGpsLabel(t("clinicGpsCapturing"));
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      doctorDraftCoords = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        source: "gps"
      };
      updateDoctorGpsLabel(`${t("clinicGpsCaptured")} (${doctorDraftCoords.lat.toFixed(4)}, ${doctorDraftCoords.lng.toFixed(4)})`);
      if (isManual) showToast(t("toastClinicGpsCaptured"), "success");
    },
    () => {
      doctorDraftCoords = { ...DEFAULT_COORDS };
      updateDoctorGpsLabel(`📍 ${t("clinicGpsPrefix")} ${t("gpsDefaultCity")}`);
      if (isManual) showToast(t("toastGpsDenied"), "info");
    },
    { enableHighAccuracy: true, timeout: 5000, maximumAge: 60000 }
  );
}

function updateLanguageSwitcherButtons() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === patientLang;
    const theme = btn.dataset.langTheme || "blue";
    if (theme === "light") {
      btn.className = active
        ? "lang-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white shadow-xs transition"
        : "lang-btn px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition";
    } else if (theme === "dark") {
      btn.className = active
        ? "lang-btn px-2 sm:px-2.5 py-1 rounded-lg bg-emerald-500 text-white shadow-xs transition"
        : "lang-btn px-2 sm:px-2.5 py-1 rounded-lg text-slate-300 hover:text-white transition";
    } else {
      btn.className = active
        ? "lang-btn px-2 sm:px-2.5 py-1 rounded-lg bg-white text-blue-700 shadow-xs transition"
        : "lang-btn px-2 sm:px-2.5 py-1 rounded-lg text-blue-100 hover:text-white transition";
    }
    if (typeof btn.setAttribute === "function") {
      btn.setAttribute("aria-pressed", String(active));
    }
  });
}

function translateSpecialtySelectOptions(selectEl, includeAllOption) {
  if (!selectEl || !selectEl.options) return;
  Array.from(selectEl.options).forEach((opt, idx) => {
    if (includeAllOption && (idx === 0 || opt.value === "all")) {
      opt.textContent = t("allSpecialties");
    } else if (opt.value) {
      opt.textContent = tSpecialty(opt.value);
    }
  });
}

function applyAllTranslations() {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  const setPlaceholder = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.placeholder = text;
  };

  if (typeof document !== "undefined") {
    document.title = t("pageTitle");
    if (document.documentElement) {
      document.documentElement.lang = patientLang;
    }
  }

  // Global & Landing Role Screen
  setText("lblLoadingDocsInitial", t("loadingDoctors"));
  setText("lblEmptyTokenListInitial", t("emptyQueueMsg"));
  setText("btnDismissBanner", t("dismiss"));
  setText("landingTitle", t("landingTitle"));
  setText("landingSubtitle", t("landingSubtitle"));
  setText("lblPatientRoleTitle", t("patientRoleTitle"));
  setText("lblPatientRoleDesc", t("patientRoleDesc"));
  setText("lblPatientRoleCta", t("patientRoleCta"));
  setText("lblDoctorRoleTitle", t("doctorRoleTitle"));
  setText("lblDoctorRoleDesc", t("doctorRoleDesc"));
  setText("lblDoctorRoleCta", t("doctorRoleCta"));

  // Patient Shell & Auth
  setText("lblPatientBrandTag", t("patientBrandTag"));
  setText("btnPatientLogout", t("logout"));
  setText("lblPatientVerifBadge", t("patientVerifBadge"));
  setText("lblVerifyMobileTitle", t("verifyMobileTitle"));
  setText("lblVerifyMobileSubtitle", t("verifyMobileSubtitle"));
  setText("lblPAuthName", t("fullNameLabel"));
  setPlaceholder("pAuthName", t("fullNamePlaceholder"));
  setText("lblPAuthPhone", t("mobile10Label"));
  setPlaceholder("pAuthPhone", t("mobilePlaceholder"));
  setText("btnSendOtp", t("sendOtpBtn"));
  setText("lblOtpSentPrefix", t("otpSentPrefix"));
  setText("btnResendOtp", t("resendOtpBtn"));
  setText("lblPOtpInput", t("enterOtpLabel"));
  setPlaceholder("pOtpInput", t("otpPlaceholder"));
  setText("btnVerifyOtp", t("verifyOtpBtn"));
  updatePatientHeaderUser();
  updateClinicPreselectBanner();

  // Patient Directory & Booking
  setText("lblVerifiedDirBadge", t("verifiedDirBadge"));
  setText("btnDocSearch", t("searchButton"));
  setText("btnClearDocSearch", t("clearButton"));
  setText("btnRefreshGps", t("useLiveGps"));
  setText("lblYourActiveTokens", t("yourActiveTokens"));
  setText("btnBackToDirectory", t("backToDirectory"));
  setText("lblLiveStatusPill", t("liveStatusPill"));
  setText("pSelectedVerifiedBadge", t("aiVerifiedBadge"));
  setText("lblPatientServingNow", t("servingNow"));
  setText("lblPatientTotalTokens", t("totalTokens"));
  setText("lblPatientAvgTime", t("avgPerPatient"));
  setText("lblBookingTitle", t("bookDigitalToken"));
  setText("lblBookingSubtitle", t("bookDigitalSubtitle"));
  setText("lblPatientNameField", t("patientNameLabel"));
  setPlaceholder("patientName", t("fullNamePlaceholder"));
  setText("lblPatientPhoneField", t("patientPhoneLabel"));
  setPlaceholder("patientPhone", t("mobilePlaceholder"));
  setText("lblCaseTypeField", t("caseTypeLabel"));
  setText("lblCaseNavoTitle", t("navoCaseTitle"));
  setText("lblCaseJunoTitle", t("junoCaseTitle"));
  setText("lblBookingSummaryPrefix", `${t("bookingSummaryLabel")}:`);
  setText("lblBookingFeePrefix", `${t("consultationFeeLabel")}:`);
  setText("btnBookToken", t("getLiveTokenBtn"));
  setText("lblYourTokenNumber", t("yourTokenNumber"));
  setText("btnCancelToken", t("cancelToken"));
  setText("btnClearMyToken", t("bookAnotherToken"));
  setPlaceholder("docSearchInput", t("searchPlaceholder"));
  refreshPatientGpsLabel();

  translateSpecialtySelectOptions(document.getElementById("docSpecialtyFilter"), true);
  translateSpecialtySelectOptions(document.getElementById("regSpecialty"), false);

  // Doctor Header, Login & Registration
  setText("dHeaderVerifiedBadge", t("docVerifiedHeaderBadge"));
  setText("btnDoctorLogout", t("logout"));
  setText("lblDocPortalBadge", t("docPortalBadge"));
  setText("lblDocAuthTitle", t("docAuthTitle"));
  setText("btnTabDoctorLogin", t("tabDoctorLogin"));
  setText("btnTabDoctorRegister", t("tabDoctorRegister"));
  setText("lblDoctorLoginHint", t("docLoginHint"));
  setText("lblDLoginPhone", t("dLoginPhoneLabel"));
  setPlaceholder("dLoginPhone", t("dLoginPhonePlaceholder"));
  setText("btnDoctorLogin", t("btnDoctorLogin"));
  setText("lblRegName", t("regNameLabel"));
  setPlaceholder("regName", t("regNamePlaceholder"));
  setText("lblRegSpecialty", t("regSpecialtyLabel"));
  setText("lblRegDegree", t("regDegreeLabel"));
  setPlaceholder("regDegree", t("regDegreePlaceholder"));
  setText("lblRegRegNo", t("regRegNoLabel"));
  setPlaceholder("regRegNo", t("regRegNoPlaceholder"));
  setText("lblRegClinicName", t("regClinicNameLabel"));
  setPlaceholder("regClinicName", t("regClinicNamePlaceholder"));
  setText("lblRegPhone", t("regPhoneLabel"));
  setPlaceholder("regPhone", t("mobilePlaceholder"));
  setText("lblRegAddress", t("regAddressLabel"));
  setPlaceholder("regAddress", t("regAddressPlaceholder"));
  setText("lblRegTimings", t("regTimingsLabel"));
  setPlaceholder("regTimings", t("regTimingsPlaceholder"));
  setText("lblRegAvgMins", t("regAvgMinsLabel"));
  setText("lblRegFees", t("regFeesLabel"));
  setText("lblRegOldCaseFees", t("regOldCaseFeesLabel"));
  setPlaceholder("regOldCaseFees", t("regOldCaseFeesPlaceholder"));
  setText("lblRegCaseValidityMonths", t("regValidityMonthsLabel"));
  setText("lblRegValidityHint", t("regValidityHint"));
  setText("btnRegRefreshGps", t("btnCaptureGps"));
  refreshDoctorGpsLabel();
  setText("lblRegPhotoTitle", t("regPhotoTitle"));
  setText("lblRegPhotoSub", t("regPhotoSub"));
  setText("aiVerifiedPill", t("docVerifiedHeaderBadge"));
  if (!aiVerified) {
    setText("aiScannerHeadline", t("aiVerifyInitial"));
    setText("btnRegisterDoctor", t("btnRegUploadPrompt"));
  } else {
    setText("btnRegisterDoctor", t("btnRegSubmitReady"));
  }

  // Doctor Dashboard
  setText("lblOpdCardTitle", t("opdCardTitle"));
  setText("lblBookingWindowTitle", t("bookingWindowTitle"));
  setText("lblBookingWindowRepeatNote", t("bookingWindowRepeatNote"));
  setText("btnEditBookingWindow", t("editTimingBtn"));
  setText("lblBookingStartTime", t("bookingStartTimeLabel"));
  setText("lblBookingEndTime", t("bookingEndTimeLabel"));
  setText("btnSaveBookingWindow", t("saveTimingBtn"));
  setText("btnCancelBookingWindowEdit", t("cancelBtn"));
  setText("lblStatTotalPatients", t("statTotalPatientsLabel"));
  setText("lblStatOnlineVsWalkin", t("statOnlineVsWalkinLabel"));
  setText("lblStatEstValue", t("statEstValueLabel"));
  setText("btnCopyPatientLink", t("copyClinicLinkBtn"));
  setText("btnResetDemo", t("resetQueueBtn"));
  setText("lblCabinControlTitle", t("cabinControlTitle"));
  setText("lblCurrentlyInsideCabin", t("currentlyInsideCabinLabel"));
  setText("lblTotalIssued", t("totalIssuedLabel"));
  setText("lblWaitingLabel", t("waitingStatLabel"));
  setText("lblWalkinCounterTitle", t("walkinCounterTitle"));
  setPlaceholder("walkinName", t("walkinPlaceholder"));
  setText("btnWalkIn", t("btnWalkIn"));
  setText("btnEmergency", t("btnEmergency"));
  setText("lblReceptionQrTitle", t("receptionQrTitle"));
  setText("lblReceptionQrDesc", t("receptionQrDesc"));
  setText("btnCopyPatientLinkQr", t("copyPatientLinkQrBtn"));
  setText("lblLiveQueueTitle", t("liveQueueTitle"));
  setText("lblLiveQueueSubtitle", t("liveQueueSubtitle"));
  setText("btnFilterAll", t("filterAll"));
  setText("btnFilterWaiting", t("filterWaiting"));
  setText("btnFilterDone", t("filterDone"));

  if (!activeDoctorId) {
    resetDoctorHeaderBranding();
  } else {
    renderDoctorOpdStatusCard();
    renderDoctorBookingWindowCard();
  }
  if (selectedDoctorId) {
    renderPatientOpdStatusBanner();
    renderPatientBookingWindowUI();
  }

  setSyncStatus(currentSyncStatus);
  renderActiveBanner();
  refreshVisibleFieldErrors();
  updateLanguageSwitcherButtons();
}

const applyPatientTranslations = applyAllTranslations;

function setAppLanguage(lang) {
  if (lang !== "en" && lang !== "gu" && lang !== "hi") return;
  patientLang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage error
  }
  applyAllTranslations();
  renderDoctorsDirectory();
  renderPatientDoctorHeader();
  updatePatientTicketUI();
  renderReceptionHeader();
  renderTokenList();
}

const setPatientLanguage = setAppLanguage;

function showPatientDirectory() {
  selectedDoctorId = null;
  selectedCaseType = "navo";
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
  selectedCaseType = "navo";
  activeDoctorData = null;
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
  } else {
    renderBookingCaseTypeUI();
  }

  unsubActiveDoctor = store.subscribeDoctorQueue(
    doctorId,
    (docData) => {
      if (isFirebaseConfigured) setSyncStatus("firebase_live");
      if (!docData) {
        showToast(t("errDocProfileUnavailable"), "error");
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
  document.getElementById("dHeaderClinicName").textContent = t("docDeskDefaultClinic");
  document.getElementById("dHeaderDoctorName").textContent = t("docDeskDefaultSub");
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
  closeBookingWindowEditForm();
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
  closeBookingWindowEditForm();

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
        showToast(t("errDocRecordNotFoundLogin"), "error");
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
    chip.textContent = `${t("tokenLabel")} #${saved.token} • ${doctor.name} (${doctor.clinic_name}) →`;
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
    loading.textContent = t("loadingDoctors");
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
    specBadge.textContent = tSpecialty(d.specialty || "General");
    leftBadges.appendChild(specBadge);

    if (isDirectQrClinic) {
      const qrBadge = document.createElement("span");
      qrBadge.className = "text-[11px] font-bold text-white bg-blue-600 px-2.5 py-0.5 rounded-full";
      qrBadge.textContent = t("selectedClinicBadge");
      leftBadges.appendChild(qrBadge);
    }

    if (d.opd_started === true) {
      const opdBadge = document.createElement("span");
      opdBadge.className = "text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full";
      opdBadge.textContent = t("dirOpdLiveBadge");
      leftBadges.appendChild(opdBadge);
    } else {
      const opdBadge = document.createElement("span");
      opdBadge.className = "text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full";
      opdBadge.textContent = t("dirOpdPendingBadge");
      leftBadges.appendChild(opdBadge);
    }

    if (d.is_on_break === true) {
      const breakBadge = document.createElement("span");
      breakBadge.className = "text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full";
      breakBadge.textContent = tPatient("onBreakBadge");
      leftBadges.appendChild(breakBadge);
    }

    const dirWinStatus = getBookingWindowStatus(d);
    if (!dirWinStatus.allowed) {
      const closedBadge = document.createElement("span");
      closedBadge.className = "text-[11px] font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded-full";
      closedBadge.textContent = dirWinStatus.isPausedToday ? t("bookingWindowPausedBadge") : t("bookingWindowClosedBadge");
      leftBadges.appendChild(closedBadge);
    }

    const rightBadges = document.createElement("div");
    rightBadges.className = "flex flex-wrap items-center gap-1.5";

    const distBadge = document.createElement("span");
    distBadge.className = "text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full";
    distBadge.textContent = `📍 ${distanceKm.toFixed(1)} ${t("distanceAwaySuffix")}`;

    const verifiedBadge = document.createElement("span");
    verifiedBadge.className = "text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full";
    verifiedBadge.textContent = t("aiVerifiedBadge");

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
    nameEl.textContent = d.name || t("doctorFallback");

    const degreeEl = document.createElement("p");
    degreeEl.className = "text-xs font-semibold text-slate-500";
    degreeEl.textContent = `${d.degree || ""}${d.specialty ? ` • ${tSpecialty(d.specialty)}` : ""}`;

    titleCol.appendChild(nameEl);
    titleCol.appendChild(degreeEl);
    profileRow.appendChild(avatar);
    profileRow.appendChild(titleCol);

    // Clinic & Address
    const clinicEl = document.createElement("p");
    clinicEl.className = "text-sm font-bold text-slate-800 mt-3";
    clinicEl.textContent = d.clinic_name || t("clinicFallback");

    const addrEl = document.createElement("p");
    addrEl.className = "text-xs text-slate-500 mt-0.5";
    addrEl.textContent = d.address || "";

    const timingsEl = document.createElement("p");
    timingsEl.className = "text-xs text-slate-600 mt-1.5";
    timingsEl.textContent = `${t("timingsLabel")}: ${d.timings || t("standardOpdHours")}`;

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
    if (doctorHasCaseTypeRule(d)) {
      const navoFee = getCaseFeeAmount(d, "navo");
      const junoFee = getCaseFeeAmount(d, "juno");
      if (junoFee !== navoFee) {
        const junoFeeHint = document.createElement("p");
        junoFeeHint.className = "text-[10px] font-semibold text-blue-600";
        junoFeeHint.textContent = `${t("junoShortTag")}: ₹${junoFee}`;
        feeBox.appendChild(junoFeeHint);
      }
    }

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

function renderPatientOpdStatusBanner() {
  const banner = document.getElementById("pOpdStatusBanner");
  const textEl = document.getElementById("pOpdStatusText");
  const timeBadge = document.getElementById("pOpdStatusTimeBadge");
  if (!banner || !textEl) return;

  const isStarted = Boolean(activeDoctorData && activeDoctorData.opd_started === true);
  if (isStarted) {
    banner.className = "mb-4 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl p-3.5 text-xs sm:text-sm font-semibold shadow-xs flex flex-wrap items-center justify-between gap-2";
    textEl.textContent = t("patientOpdLiveBanner");
    if (timeBadge) {
      const arrivedText = formatTime(activeDoctorData.opd_arrived_at);
      if (arrivedText) {
        timeBadge.textContent = `${t("patientOpdStartedAtPrefix")} ${arrivedText}`;
        timeBadge.classList.remove("hidden");
      } else {
        timeBadge.classList.add("hidden");
      }
    }
  } else {
    banner.className = "mb-4 bg-amber-50 border border-amber-300 text-amber-900 rounded-xl p-3.5 text-xs sm:text-sm font-semibold shadow-xs flex flex-wrap items-center justify-between gap-2";
    textEl.textContent = t("patientOpdWaitingBanner");
    if (timeBadge) {
      timeBadge.classList.add("hidden");
      timeBadge.textContent = "";
    }
  }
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
function setBookingCaseType(caseType) {
  selectedCaseType = caseType === "juno" ? "juno" : "navo";
  renderBookingCaseTypeUI();
}

function renderBookingCaseTypeUI() {
  const section = document.getElementById("caseTypeSection");
  const btnNavo = document.getElementById("btnCaseNavo");
  const btnJuno = document.getElementById("btnCaseJuno");
  const titleNavo = document.getElementById("lblCaseNavoTitle");
  const titleJuno = document.getElementById("lblCaseJunoTitle");
  const feeNavoEl = document.getElementById("lblCaseNavoFee");
  const feeJunoEl = document.getElementById("lblCaseJunoFee");
  const noteEl = document.getElementById("caseValidityNote");
  const summaryCaseEl = document.getElementById("bookingSummaryCaseText");
  const summaryFeeEl = document.getElementById("bookingSummaryFee");

  const doctor = activeDoctorData || (selectedDoctorId ? doctorsList.find((d) => d.id === selectedDoctorId) : null);
  const validityMonths = getDoctorCaseValidityMonths(doctor);
  const hasRule = validityMonths > 0;

  if (!section) return;

  if (!hasRule) {
    selectedCaseType = "navo";
    section.classList.add("hidden");
    const standardFee = getCaseFeeAmount(doctor, "navo");
    if (summaryCaseEl) summaryCaseEl.textContent = tPatient("standardVisit");
    if (summaryFeeEl) summaryFeeEl.textContent = `₹${standardFee}`;
    return;
  }

  section.classList.remove("hidden");

  const isJuno = selectedCaseType === "juno";
  const navoFee = getCaseFeeAmount(doctor, "navo");
  const junoFee = getCaseFeeAmount(doctor, "juno");
  const activeFee = isJuno ? junoFee : navoFee;

  if (feeNavoEl) feeNavoEl.textContent = `₹${navoFee}`;
  if (feeJunoEl) feeJunoEl.textContent = `₹${junoFee}`;

  const activeBtnCls = "flex flex-col items-start justify-between p-3 rounded-xl border-2 border-blue-600 bg-blue-50 text-left transition cursor-pointer";
  const inactiveBtnCls = "flex flex-col items-start justify-between p-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-left transition cursor-pointer";
  const activeTitleCls = "text-xs sm:text-sm font-bold text-blue-800 leading-snug";
  const inactiveTitleCls = "text-xs sm:text-sm font-bold text-slate-700 leading-snug";
  const activeFeeCls = "text-[11px] font-bold text-blue-600 mt-1";
  const inactiveFeeCls = "text-[11px] font-semibold text-slate-500 mt-1";

  if (btnNavo) {
    btnNavo.className = isJuno ? inactiveBtnCls : activeBtnCls;
    if (typeof btnNavo.setAttribute === "function") btnNavo.setAttribute("aria-pressed", String(!isJuno));
  }
  if (titleNavo) titleNavo.className = isJuno ? inactiveTitleCls : activeTitleCls;
  if (feeNavoEl) feeNavoEl.className = isJuno ? inactiveFeeCls : activeFeeCls;

  if (btnJuno) {
    btnJuno.className = isJuno ? activeBtnCls : inactiveBtnCls;
    if (typeof btnJuno.setAttribute === "function") btnJuno.setAttribute("aria-pressed", String(isJuno));
  }
  if (titleJuno) titleJuno.className = isJuno ? activeTitleCls : inactiveTitleCls;
  if (feeJunoEl) feeJunoEl.className = isJuno ? activeFeeCls : inactiveFeeCls;

  if (noteEl) {
    noteEl.textContent = formatJunoValidityNote(validityMonths);
  }
  if (summaryCaseEl) {
    summaryCaseEl.textContent = isJuno ? tPatient("junoCaseShort") : tPatient("navoCaseShort");
  }
  if (summaryFeeEl) {
    summaryFeeEl.textContent = `₹${activeFee}`;
  }
}

function renderPatientBookingWindowUI() {
  const notice = document.getElementById("pBookingWindowNotice");
  const btn = document.getElementById("btnBookToken");
  const doctor = activeDoctorData || (selectedDoctorId ? doctorsList.find((d) => d.id === selectedDoctorId) : null);
  const winStatus = getBookingWindowStatus(doctor);

  if (notice) {
    if (winStatus.allowed) {
      notice.className = "mb-4 text-xs rounded-xl px-3.5 py-2.5 font-semibold border border-blue-200 bg-blue-50 text-blue-900";
      notice.textContent = `${t("bookingWindowTitle")}: ${formatBookingWindowOpenText(winStatus)}`;
    } else {
      notice.className = "mb-4 text-xs sm:text-sm rounded-xl px-3.5 py-3 font-semibold border border-rose-300 bg-rose-50 text-rose-900";
      notice.textContent = formatBookingWindowClosedText(winStatus);
    }
  }

  if (btn) {
    if (winStatus.allowed) {
      btn.disabled = false;
      btn.textContent = tPatient("getLiveTokenBtn");
    } else {
      btn.disabled = true;
      btn.textContent = t("btnBookingClosed");
    }
  }
}

function renderPatientDoctorHeader() {
  if (!activeDoctorData) return;
  const d = activeDoctorData;
  const distKm = getDoctorDistanceKm(d);
  const navoFee = getCaseFeeAmount(d, "navo");
  const junoFee = getCaseFeeAmount(d, "juno");
  const feesSummary = doctorHasCaseTypeRule(d) && junoFee !== navoFee
    ? `${t("navoFeeLabel")}: ₹${navoFee} • ${t("junoFeeLabel")}: ₹${junoFee}`
    : `${t("feesLabel")}: ₹${navoFee}`;

  document.getElementById("pDocPhoto").src = getDoctorPortrait(d);
  document.getElementById("pDocDistanceBadge").textContent = `📍 ${distKm.toFixed(1)} ${t("distanceAwaySuffix")}`;
  document.getElementById("pDocClinicName").textContent = d.clinic_name || t("clinicFallback");
  document.getElementById("pDocNameDegree").textContent = `${d.name || t("doctorFallback")} (${d.degree || ""}${d.specialty ? ` • ${tSpecialty(d.specialty)}` : ""})`;
  document.getElementById("pDocAddress").textContent = `${t("addressLabel")}: ${d.address || ""}`;
  document.getElementById("pDocTimingsFees").textContent = `${t("timingsLabel")}: ${d.timings || ""} • ${feesSummary}`;

  document.getElementById("pCurrentServing").textContent = `#${queueState.current_serving}`;
  document.getElementById("pLastToken").textContent = `#${queueState.last_token}`;
  document.getElementById("pAvgMins").textContent = `${queueState.avg_mins}${t("minsShortUnit")}`;
  renderPatientOpdStatusBanner();
  renderPatientBreakBanner();
  renderPatientBookingWindowUI();
  renderBookingCaseTypeUI();
  syncWaitTimerInterval();
}

function updatePatientTicketUI() {
  if (!selectedDoctorId) return;
  renderPatientOpdStatusBanner();
  renderPatientBreakBanner();
  renderPatientBookingWindowUI();
  syncWaitTimerInterval();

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
      showToast(t("toastQueueResetRebook"), "info");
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

  const summaryEl = document.getElementById("myTicketSummaryDisplay");
  if (summaryEl) {
    const rawCaseType = (myRecord && myRecord.case_type) || saved.caseType || null;
    const rawCaseKey = (myRecord && myRecord.case_type_key) || saved.caseTypeKey || null;
    const resolvedFee =
      myRecord && typeof myRecord.consultation_fee === "number"
        ? myRecord.consultation_fee
        : typeof saved.consultationFee === "number"
          ? saved.consultationFee
          : getCaseFeeAmount(activeDoctorData, "navo");

    if (rawCaseType) {
      const displayCase = rawCaseKey === "juno" || rawCaseType === "Juno Case"
        ? tPatient("junoCaseShort")
        : tPatient("navoCaseShort");
      summaryEl.textContent = `${displayCase} • ${tPatient("consultationFeeLabel")}: ₹${resolvedFee}`;
    } else {
      summaryEl.textContent = `${tPatient("consultationFeeLabel")}: ₹${resolvedFee}`;
    }
    summaryEl.classList.remove("hidden");
  }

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
    const waitEst = calculateDynamicWaitEstimate({
      turnsBefore,
      avgMins: queueState.avg_mins,
      doctorData: activeDoctorData
    });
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
    if (!waitEst.started) {
      r2Val.className = "font-bold text-amber-700 text-right";
      r2Val.textContent = t("waitPendingArrival");
    } else if (waitEst.mins === 0) {
      r2Val.className = "font-bold text-emerald-700 text-right";
      r2Val.textContent = waitEst.etaText
        ? `${tPatient("doctorStartsSoon")} (${t("etaPrefix")} ${waitEst.etaText})`
        : tPatient("doctorStartsSoon");
    } else {
      r2Val.className = "font-bold text-blue-600 text-right";
      r2Val.textContent = waitEst.etaText
        ? `~${waitEst.mins} ${tPatient("minsSuffix")} (${t("etaPrefix")} ${waitEst.etaText})`
        : `~${waitEst.mins} ${tPatient("minsSuffix")}`;
    }
    row2.appendChild(r2Label);
    row2.appendChild(r2Val);

    statusBox.appendChild(row1);
    statusBox.appendChild(row2);
  }
}

// ==================== RENDERING: DOCTOR RECEPTION DASHBOARD ====================
function renderDoctorOpdStatusCard() {
  const card = document.getElementById("opdStatusCard");
  const titleEl = document.getElementById("lblOpdCardTitle");
  const badge = document.getElementById("opdStatusBadge");
  const arrivedEl = document.getElementById("opdArrivalTimeText");
  const descEl = document.getElementById("opdWaitingDesc");
  const btnStart = document.getElementById("btnStartOpd");
  const btnEnd = document.getElementById("btnEndOpd");

  if (titleEl) titleEl.textContent = t("opdCardTitle");
  if (!card) return;

  const isStarted = Boolean(activeDoctorData && activeDoctorData.opd_started === true);
  if (btnStart) btnStart.textContent = t("btnStartOpd");
  if (btnEnd) btnEnd.textContent = t("btnEndOpd");

  if (isStarted) {
    card.className = "bg-emerald-50/80 border-2 border-emerald-400 rounded-2xl shadow-sm p-4 sm:p-5 mb-4 flex flex-wrap items-center justify-between gap-4 transition";
    if (badge) {
      badge.className = "text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300";
      badge.textContent = t("opdLiveBadge");
    }
    if (arrivedEl) {
      const tsLabel = formatTime(activeDoctorData.opd_arrived_at);
      arrivedEl.textContent = tsLabel ? `${t("opdArrivedAtLabel")} ${tsLabel}` : "";
      arrivedEl.classList.toggle("hidden", !tsLabel);
    }
    if (descEl) descEl.classList.add("hidden");
    if (btnStart) btnStart.classList.add("hidden");
    if (btnEnd) btnEnd.classList.remove("hidden");
  } else {
    card.className = "bg-amber-50/80 border-2 border-amber-300 rounded-2xl shadow-sm p-4 sm:p-5 mb-4 flex flex-wrap items-center justify-between gap-4 transition";
    if (badge) {
      badge.className = "text-xs font-extrabold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300";
      badge.textContent = t("opdNotArrivedBadge");
    }
    if (arrivedEl) {
      arrivedEl.classList.add("hidden");
      arrivedEl.textContent = "";
    }
    if (descEl) {
      descEl.textContent = t("opdWaitingDesc");
      descEl.classList.remove("hidden");
    }
    if (btnStart) btnStart.classList.remove("hidden");
    if (btnEnd) btnEnd.classList.add("hidden");
  }
}

function renderDoctorBookingWindowCard() {
  const titleEl = document.getElementById("lblBookingWindowTitle");
  const repeatEl = document.getElementById("lblBookingWindowRepeatNote");
  const badge = document.getElementById("bookingWindowStateBadge");
  const displayEl = document.getElementById("docBookingWindowDisplay");
  const btnPause = document.getElementById("btnToggleBookingPause");
  const btnEdit = document.getElementById("btnEditBookingWindow");
  const form = document.getElementById("bookingWindowEditForm");
  const startInput = document.getElementById("inputBookingStartTime");
  const endInput = document.getElementById("inputBookingEndTime");

  if (titleEl) titleEl.textContent = t("bookingWindowTitle");
  if (repeatEl) repeatEl.textContent = t("bookingWindowRepeatNote");
  if (btnEdit) btnEdit.textContent = t("editTimingBtn");

  const winStatus = getBookingWindowStatus(activeDoctorData);
  if (displayEl) {
    displayEl.textContent = `${t("dailyBookingOpenPrefix")} ${winStatus.startFormatted} – ${winStatus.endFormatted}`;
  }
  if (badge) {
    if (winStatus.isPausedToday) {
      badge.className = "text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900";
      badge.textContent = t("bookingWindowPausedBadge");
    } else if (winStatus.inTimeWindow) {
      badge.className = "text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800";
      badge.textContent = t("bookingWindowOpenBadge");
    } else {
      badge.className = "text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800";
      badge.textContent = t("bookingWindowClosedBadge");
    }
  }
  if (btnPause) {
    if (winStatus.isPausedToday) {
      btnPause.className = "text-xs font-bold px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition";
      btnPause.textContent = t("reopenBookingTodayBtn");
    } else {
      btnPause.className = "text-xs font-bold px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition";
      btnPause.textContent = t("pauseBookingTodayBtn");
    }
  }

  if (form && form.classList.contains("hidden")) {
    if (startInput) startInput.value = winStatus.startTime;
    if (endInput) endInput.value = winStatus.endTime;
  }
}

function renderReceptionHeader() {
  renderDoctorOpdStatusCard();
  renderDoctorBookingWindowCard();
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

    document.getElementById("dHeaderClinicName").textContent = d.clinic_name || t("docDeskDefaultClinic");
    document.getElementById("dHeaderDoctorName").textContent =
      `${d.name || t("doctorFallback")}${d.degree ? ` • ${d.degree}` : ""}${d.specialty ? ` (${tSpecialty(d.specialty)})` : ""}`;
    document.getElementById("dHeaderVerifiedBadge").classList.remove("hidden");

    document.getElementById("rClinicTitle").textContent = d.clinic_name || t("docDeskDefaultClinic");
    document.getElementById("rDoctorSubtitle").textContent =
      `${d.name || t("doctorFallback")} (${d.degree || ""} • ${tSpecialty(d.specialty || "")}) • ₹${fees} • ${queueState.avg_mins}${t("perPatientShortUnit")}`;
  }

  const breakBtn = document.getElementById("btnToggleClinicBreak");
  if (breakBtn) {
    if (isOnBreak) {
      breakBtn.textContent = t("clinicBreakBtn");
      breakBtn.className = "text-xs bg-amber-100 text-amber-900 hover:bg-amber-200 font-bold px-3 py-1.5 rounded-lg border border-amber-400 transition";
    } else {
      breakBtn.textContent = t("clinicOpenBtn");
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
  const estValue = tokensLoaded
    ? cachedTokens.reduce((sum, t) => sum + (typeof t.consultation_fee === "number" ? t.consultation_fee : fees), 0)
    : last * fees;
  document.getElementById("statTotalPatients").textContent = String(last);
  document.getElementById("statOnlineVsWalkin").textContent = `${t("statOnlineShort")}: ${onlineCount} • ${t("statWalkinShort")}: ${walkInCount}`;
  document.getElementById("statEstValue").textContent = `₹${estValue}`;

  document.getElementById("rCurrentServing").textContent = `#${curr}`;
  document.getElementById("rLastToken").textContent = `#${last}`;
  document.getElementById("rWaitingCount").textContent = String(waitingCount);

  const currentPatient = cachedTokens.find((t) => t.token_number === curr && curr > 0);
  document.getElementById("rCurrentPatientName").textContent = currentPatient
    ? `${currentPatient.patient_name} (${currentPatient.is_emergency ? t("emergencyBadge") : currentPatient.type === "qr_online" ? t("typeOnline") : t("typeWalkin")})`
    : curr > 0
      ? t("patientInsideFallback")
      : t("noActiveConsultation");

  const btnNext = document.getElementById("btnCallNext");
  if (nextToken) {
    btnNext.disabled = false;
    btnNext.textContent = `${t("callNextPrefix")} (#${nextToken.token_number}) →`;
  } else {
    btnNext.disabled = true;
    btnNext.textContent = t("noPatientsWaitingBtn");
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
      ? t("emptyQueueMsg")
      : t("emptyFilterMsg");
    listEl.appendChild(empty);
    return;
  }

  const activeWaitingTokens = cachedTokens.filter((t) => getTokenStatus(t) === "waiting");
  const waitingAheadMap = new Map();
  activeWaitingTokens.forEach((wt, idx) => {
    const ahead = queueState.current_serving > 0 ? idx + 1 : idx;
    waitingAheadMap.set(wt.id || wt.token_number, ahead);
  });

  const frag = document.createDocumentFragment();
  filtered.forEach((tok) => {
    const status = getTokenStatus(tok);
    const aheadCount = waitingAheadMap.get(tok.id || tok.token_number);
    const isUpcomingThird = status === "waiting" && aheadCount === 3;
    const row = document.createElement("div");

    let rowBg = "bg-white border-slate-200";
    let badgeText = t("statusWaiting");
    let badgeClass = "bg-amber-100 text-amber-800";

    if (status === "done") {
      rowBg = "bg-slate-50 border-slate-100 opacity-60";
      badgeText = t("statusDone");
      badgeClass = "bg-slate-100 text-slate-500";
    } else if (status === "in_cabin") {
      rowBg = "bg-emerald-50 border-emerald-300";
      badgeText = t("statusInCabin");
      badgeClass = "bg-emerald-100 text-emerald-800 font-bold";
    } else if (status === "skipped") {
      rowBg = "bg-rose-50/50 border-rose-200 opacity-75";
      badgeText = t("statusSkipped");
      badgeClass = "bg-rose-100 text-rose-700";
    } else if (tok.is_emergency) {
      rowBg = "bg-rose-50 border-rose-300";
    } else if (isUpcomingThird) {
      rowBg = "bg-amber-50/90 border-amber-400 ring-1 ring-amber-200";
    }

    row.className = `flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 p-3 rounded-xl border ${rowBg}`;

    const left = document.createElement("div");
    left.className = "flex items-center gap-3 min-w-0";

    const num = document.createElement("span");
    num.className = tok.is_emergency
      ? "font-black text-base text-rose-700 w-9 shrink-0"
      : "font-black text-base text-slate-800 w-9 shrink-0";
    num.textContent = `#${tok.token_number}`;

    const info = document.createElement("div");
    info.className = "min-w-0";

    const nameRow = document.createElement("div");
    nameRow.className = "flex items-center gap-1.5 flex-wrap";

    const nameEl = document.createElement("p");
    nameEl.className = "text-sm font-bold text-slate-800 truncate";
    nameEl.textContent = tok.patient_name || t("patientFallback");
    nameRow.appendChild(nameEl);

    if (tok.is_emergency) {
      const emergBadge = document.createElement("span");
      emergBadge.className = "text-[10px] font-black uppercase bg-rose-600 text-white px-2 py-0.5 rounded-full shrink-0";
      emergBadge.textContent = t("emergencyBadge");
      nameRow.appendChild(emergBadge);
    }

    if (isUpcomingThird) {
      const upcomingBadge = document.createElement("span");
      upcomingBadge.className = "text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full shrink-0";
      upcomingBadge.textContent = t("upcomingTurnBadge");
      nameRow.appendChild(upcomingBadge);
    }

    if (tok.case_type) {
      const caseBadge = document.createElement("span");
      const isJunoCase = tok.case_type_key === "juno" || tok.case_type === "Juno Case";
      caseBadge.className = isJunoCase
        ? "text-[10px] font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full shrink-0"
        : "text-[10px] font-bold bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full shrink-0";
      const caseDisplay = isJunoCase ? t("junoCaseShort") : t("navoCaseShort");
      const feeSuffix = typeof tok.consultation_fee === "number" ? ` • ₹${tok.consultation_fee}` : "";
      caseBadge.textContent = `${caseDisplay}${feeSuffix}`;
      nameRow.appendChild(caseBadge);
    }

    const meta = document.createElement("p");
    meta.className = "text-xs text-slate-500 truncate";

    const typeSpan = document.createElement("span");
    typeSpan.className = tok.is_emergency
      ? "text-[11px] text-rose-600 font-bold"
      : tok.type === "qr_online"
        ? "text-[11px] text-blue-600 font-medium"
        : "text-[11px] text-purple-600 font-medium";
    typeSpan.textContent = tok.is_emergency ? t("typeEmergency") : tok.type === "qr_online" ? t("typeOnline") : t("typeWalkin");

    const detailText = document.createTextNode(
      ` • ${tok.phone || t("counterLabel")}${tok.created_at ? ` • ${formatTime(tok.created_at)}` : ""}`
    );

    meta.appendChild(typeSpan);
    meta.appendChild(detailText);
    info.appendChild(nameRow);
    info.appendChild(meta);
    left.appendChild(num);
    left.appendChild(info);

    const right = document.createElement("div");
    right.className = "flex flex-wrap items-center justify-end gap-1.5 shrink-0";

    if (status === "waiting") {
      if (tok.whatsapp_alert_sent === true) {
        const sentBadge = document.createElement("span");
        sentBadge.className = "text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300 shrink-0";
        sentBadge.textContent = t("alertSentBadge");
        right.appendChild(sentBadge);
      } else {
        const cleanPhone = formatIndiaWhatsAppNumber(tok.phone);
        const waBtn = document.createElement("button");
        waBtn.type = "button";
        if (cleanPhone) {
          waBtn.className = "text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition shrink-0";
          waBtn.textContent = t("whatsappAlertBtn");
          waBtn.addEventListener("click", () => handleSendWhatsAppAlert(tok, aheadCount));
        } else {
          waBtn.disabled = true;
          waBtn.title = t("whatsappNoPhoneTitle");
          waBtn.className = "text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed shrink-0";
          waBtn.textContent = t("whatsappAlertBtn");
        }
        right.appendChild(waBtn);
      }
    }

    if (tok.token_number > queueState.current_serving) {
      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      if (status === "skipped") {
        actionBtn.className = "text-[11px] font-semibold px-2 py-1 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100";
        actionBtn.textContent = t("btnRestore");
        actionBtn.addEventListener("click", () => toggleTokenSkip(tok.id, "waiting"));
      } else {
        actionBtn.className = "text-[11px] font-semibold px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100";
        actionBtn.textContent = t("btnSkip");
        actionBtn.addEventListener("click", () => toggleTokenSkip(tok.id, "skipped"));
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
  hideFieldError("pAuthError");

  const name = document.getElementById("pAuthName").value.trim();
  const phone = normalizePhone10(document.getElementById("pAuthPhone").value);

  if (name.length < 2) {
    showFieldErrorKey("pAuthError", "errEnterFullName");
    return;
  }
  if (!phone) {
    showFieldErrorKey("pAuthError", "errEnterMobile");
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
  hideFieldError("pOtpError");

  if (!pendingOtp) {
    showFieldErrorKey("pOtpError", "errRequestOtpFirst");
    return;
  }
  if (Date.now() > pendingOtp.expiresAt) {
    showFieldErrorKey("pOtpError", "errOtpExpired");
    return;
  }

  const entered = document.getElementById("pOtpInput").value.trim();
  if (entered !== pendingOtp.code) {
    showFieldErrorKey("pOtpError", "errOtpIncorrect");
    return;
  }

  verifiedPatient = { name: pendingOtp.name, phone: pendingOtp.phone };
  savePatientSession(verifiedPatient);
  pendingOtp = null;
  updatePatientHeaderUser();
  showToast(t("toastMobileVerified"), "success");
  showPatientDirectory();
}

async function handleBookToken(e) {
  e.preventDefault();
  if (!selectedDoctorId) return;

  const errBox = document.getElementById("bookingError");
  hideFieldError("bookingError");

  const doctorObj = activeDoctorData || (selectedDoctorId ? doctorsList.find((d) => d.id === selectedDoctorId) : null);
  const winStatus = getBookingWindowStatus(doctorObj);
  if (!winStatus.allowed) {
    errBox.textContent = formatBookingWindowClosedText(winStatus);
    errBox.classList.remove("hidden");
    renderPatientBookingWindowUI();
    return;
  }

  const name = document.getElementById("patientName").value.trim();
  const phone = normalizePhone10(document.getElementById("patientPhone").value);

  if (name.length < 2) {
    showFieldErrorKey("bookingError", "errBookingName");
    return;
  }
  if (!phone) {
    showFieldErrorKey("bookingError", "errBookingPhone");
    return;
  }

  const btn = document.getElementById("btnBookToken");
  btn.disabled = true;
  btn.textContent = t("generatingTokenBtn");

  const chosenCaseType = doctorHasCaseTypeRule(activeDoctorData) ? selectedCaseType : null;

  try {
    const { tokenId, tokenNumber, sessionId, caseType, caseTypeKey, consultationFee } = await store.issueToken({
      doctorId: selectedDoctorId,
      name,
      phone,
      type: "qr_online",
      caseType: chosenCaseType
    });
    hasAlertedTurn = false;
    queueState.last_token = Math.max(queueState.last_token, tokenNumber);
    queueState.session_id = queueState.session_id || sessionId;
    saveMyTicket(selectedDoctorId, {
      tokenId,
      token: tokenNumber,
      name,
      phone,
      sessionId,
      caseType,
      caseTypeKey,
      consultationFee
    });
    updatePatientTicketUI();
    const localizedCase = caseTypeKey === "juno" ? t("junoCaseShort") : caseType ? t("navoCaseShort") : null;
    const summaryToast = localizedCase
      ? `#${tokenNumber} ${t("toastTokenConfirmed")} (${localizedCase} • ₹${consultationFee})`
      : `#${tokenNumber} ${t("toastTokenConfirmed")}`;
    showToast(summaryToast, "success");
  } catch (err) {
    errBox.textContent = `${t("errBookingFailedPrefix")} ${err.message}`;
    errBox.classList.remove("hidden");
  } finally {
    renderPatientBookingWindowUI();
  }
}

function clearMyToken() {
  if (!selectedDoctorId) return;
  removeSavedTicket(selectedDoctorId);
  hasAlertedTurn = false;
  selectedCaseType = "navo";
  renderBookingCaseTypeUI();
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
        showToast(t("errCancelFailed"), "error");
        updatePatientTicketUI();
        return;
      }
    }

    if (res && typeof res.newLastToken === "number") {
      queueState.last_token = res.newLastToken;
    }
    removeSavedTicket(selectedDoctorId);
    hasAlertedTurn = false;
    selectedCaseType = "navo";
    renderBookingCaseTypeUI();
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
  btn.textContent = t("btnRegUploadPrompt");
  const step1 = document.getElementById("aiStep1");
  const step2 = document.getElementById("aiStep2");
  const step3 = document.getElementById("aiStep3");
  if (step1) setAiStepState(step1, "pending", t("aiStep1Default"));
  if (step2) setAiStepState(step2, "pending", t("aiStep2Default"));
  if (step3) setAiStepState(step3, "pending", t("aiStep3Default"));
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
    errBox.textContent = t("errPhotoType");
    errBox.classList.remove("hidden");
    return;
  }

  if (file.size <= 0 || file.size > 10 * 1024 * 1024) {
    resetAiVerificationUI();
    errBox.textContent = t("errPhotoSize");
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
  regBtn.textContent = t("btnRegVerifying");

  const { dataUrl, resizedPhotoUrl, width, height } = await inspectImageDimensions(file);
  if (token !== aiScanToken) return;

  if (!dataUrl || width === 0 || height === 0) {
    resetAiVerificationUI();
    errBox.textContent = t("errPhotoUnreadable");
    errBox.classList.remove("hidden");
    return;
  }

  preview.src = dataUrl;
  panel.classList.remove("hidden");
  scanLine.classList.remove("hidden");

  // Step 1: Checking image clarity
  headline.textContent = t("aiStep1Head");
  progress.style.width = "30%";
  setAiStepState(step1, "active", t("aiStep1Active"));
  setAiStepState(step2, "pending", t("aiStep2Default"));
  setAiStepState(step3, "pending", t("aiStep3Default"));

  await new Promise((r) => setTimeout(r, 550));
  if (token !== aiScanToken) return;

  if (width < 120 || height < 120) {
    scanLine.classList.add("hidden");
    headline.textContent = t("aiStep1FailHead");
    progress.style.width = "30%";
    setAiStepState(step1, "error", `${t("aiStep1LowRes")} (${width}x${height}px)`);
    regBtn.textContent = t("btnRegClearerPhoto");
    return;
  }

  setAiStepState(step1, "done", `${t("aiStep1Default")} (${width}x${height}px OK)`);

  // Step 2: Validating Degree & Medical Registration format
  headline.textContent = t("aiStep2Head");
  progress.style.width = "70%";
  setAiStepState(step2, "active", t("aiStep2Active"));

  await new Promise((r) => setTimeout(r, 600));
  if (token !== aiScanToken) return;

  const degVal = document.getElementById("regDegree").value.trim();
  const regNoVal = document.getElementById("regRegNo").value.trim();
  const hasFormatNow = degVal.length >= 2 && /^[A-Za-z0-9\-\/]{4,40}$/.test(regNoVal);

  setAiStepState(
    step2,
    "done",
    hasFormatNow
      ? `${t("aiStep2Validated")} (${degVal} • ${regNoVal})`
      : t("aiStep2Fallback")
  );

  // Step 3: AI Verified
  headline.textContent = t("aiStep3Head");
  progress.style.width = "100%";
  scanLine.classList.add("hidden");
  setAiStepState(step3, "done", t("aiStep3Default"));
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
  regBtn.textContent = t("btnRegSubmitReady");
  showToast(t("toastDegreeVerified"), "success");
}

async function handleDoctorLoginSubmit(e) {
  e.preventDefault();
  const errBox = document.getElementById("dLoginError");
  hideFieldError("dLoginError");

  const phone = normalizePhone10(document.getElementById("dLoginPhone").value);
  if (!phone) {
    showFieldErrorKey("dLoginError", "errDocLoginPhone");
    return;
  }

  const btn = document.getElementById("btnDoctorLogin");
  btn.disabled = true;
  btn.textContent = t("btnDoctorLoggingIn");

  try {
    const doctor = await store.findDoctorByPhone(phone);
    if (!doctor) {
      showFieldErrorKey("dLoginError", "errDocNotFound");
      return;
    }

    saveDoctorSession(doctor.id);
    showToast(`${t("toastDocWelcomeBack")} ${doctor.name}!`, "success");
    openDoctorDashboard(doctor.id);
  } catch (err) {
    errBox.textContent = `${t("errDocLoginFailed")} ${err.message}`;
    errBox.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = t("btnDoctorLogin");
  }
}

async function handleDoctorRegisterSubmit(e) {
  e.preventDefault();
  const errBox = document.getElementById("dRegError");
  hideFieldError("dRegError");

  const name = document.getElementById("regName").value.trim();
  const specialty = document.getElementById("regSpecialty").value;
  const degree = document.getElementById("regDegree").value.trim();
  const regNo = document.getElementById("regRegNo").value.trim();
  const clinicName = document.getElementById("regClinicName").value.trim();
  const address = document.getElementById("regAddress").value.trim();
  const timings = document.getElementById("regTimings").value.trim();
  const fees = Number(document.getElementById("regFees").value);
  const rawOldFees = document.getElementById("regOldCaseFees") ? document.getElementById("regOldCaseFees").value.trim() : "";
  const oldCaseFees = rawOldFees === "" ? fees : Number(rawOldFees);
  const rawValidity = document.getElementById("regCaseValidityMonths") ? document.getElementById("regCaseValidityMonths").value.trim() : "0";
  const caseValidityMonths = rawValidity === "" ? 0 : Math.floor(Number(rawValidity));
  const avgMins = Number(document.getElementById("regAvgMins").value);
  const phone = normalizePhone10(document.getElementById("regPhone").value);

  if (name.length < 2) {
    showFieldErrorKey("dRegError", "errRegName");
    return;
  }
  if (degree.length < 2) {
    showFieldErrorKey("dRegError", "errRegDegree");
    return;
  }
  if (!/^[A-Za-z0-9\-\/]{4,40}$/.test(regNo)) {
    showFieldErrorKey("dRegError", "errRegNo");
    return;
  }
  if (clinicName.length < 2 || address.length < 5 || timings.length < 3) {
    showFieldErrorKey("dRegError", "errRegClinicDetails");
    return;
  }
  if (
    Number.isNaN(fees) ||
    fees < 0 ||
    Number.isNaN(oldCaseFees) ||
    oldCaseFees < 0 ||
    Number.isNaN(caseValidityMonths) ||
    caseValidityMonths < 0 ||
    caseValidityMonths > 24 ||
    Number.isNaN(avgMins) ||
    avgMins < 1 ||
    avgMins > 60
  ) {
    showFieldErrorKey("dRegError", "errRegNumbers");
    return;
  }
  if (!phone) {
    showFieldErrorKey("dRegError", "errRegPhone");
    return;
  }
  if (!aiVerified) {
    showFieldErrorKey("dRegError", "errRegAiPhoto");
    return;
  }

  const btn = document.getElementById("btnRegisterDoctor");
  btn.disabled = true;
  btn.textContent = t("btnRegCreating");

  try {
    const existing = await store.findDoctorByPhone(phone);
    if (existing) {
      showFieldErrorKey("dRegError", "errRegDuplicatePhone");
      btn.disabled = false;
      btn.textContent = t("btnRegSubmitReady");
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
      old_case_fees: oldCaseFees,
      caseValidityMonths,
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
    showToast(t("toastClinicRegistered"), "success");
    openDoctorDashboard(doctor.id);
  } catch (err) {
    errBox.textContent = `${t("errRegFailed")} ${err.message}`;
    errBox.classList.remove("hidden");
    btn.disabled = false;
    btn.textContent = t("btnRegSubmitReady");
  }
}

// ==================== DOCTOR DASHBOARD ACTIONS ====================
async function handleWalkInSubmit(e) {
  e.preventDefault();
  if (!activeDoctorId) return;

  const input = document.getElementById("walkinName");
  const btn = document.getElementById("btnWalkIn");
  const name = input.value.trim() || t("walkinDefaultName");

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
    showToast(`#${tokenNumber} (${name}) — ${t("toastWalkinAdded")}`, "success");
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
  const name = input.value.trim() || t("emergencyDefaultName");

  btn.disabled = true;
  try {
    const { tokenNumber } = await store.insertEmergency({
      doctorId: activeDoctorId,
      name
    });
    input.value = "";
    input.focus();
    showToast(`🚨 #${tokenNumber} (${name}) ${t("toastEmergencyPlaced")}`, "error");
  } catch (err) {
    showToast(`Emergency insert error: ${err.message}`, "error");
  } finally {
    btn.disabled = false;
  }
}

function closeBookingWindowEditForm() {
  const form = document.getElementById("bookingWindowEditForm");
  const errBox = document.getElementById("bookingWindowError");
  if (errBox) errBox.classList.add("hidden");
  if (form) form.classList.add("hidden");
}

function toggleBookingWindowEditForm() {
  const form = document.getElementById("bookingWindowEditForm");
  const errBox = document.getElementById("bookingWindowError");
  const startInput = document.getElementById("inputBookingStartTime");
  const endInput = document.getElementById("inputBookingEndTime");
  if (!form) return;

  const isCurrentlyHidden = form.classList.contains("hidden");
  if (errBox) errBox.classList.add("hidden");

  if (isCurrentlyHidden) {
    const winStatus = getBookingWindowStatus(activeDoctorData);
    if (startInput) startInput.value = winStatus.startTime;
    if (endInput) endInput.value = winStatus.endTime;
    form.classList.remove("hidden");
  } else {
    form.classList.add("hidden");
  }
}

async function handleSaveBookingWindowSubmit(e) {
  e.preventDefault();
  if (!activeDoctorId) return;

  const startVal = (document.getElementById("inputBookingStartTime").value || "").trim();
  const endVal = (document.getElementById("inputBookingEndTime").value || "").trim();
  const errBox = document.getElementById("bookingWindowError");
  hideFieldError("bookingWindowError");

  const startMins = parseTimeToMinutes(startVal);
  const endMins = parseTimeToMinutes(endVal);
  if (startMins === null || endMins === null || startMins >= endMins) {
    showFieldErrorKey("bookingWindowError", "errBookingWindowInvalid");
    return;
  }

  const btnSave = document.getElementById("btnSaveBookingWindow");
  if (btnSave) btnSave.disabled = true;
  try {
    await store.setBookingWindow(activeDoctorId, {
      bookingStartTime: startVal,
      bookingEndTime: endVal
    });
    closeBookingWindowEditForm();
    showToast(t("bookingWindowSavedToast"), "success");
  } catch (err) {
    if (errBox) {
      errBox.textContent = err.message;
      errBox.classList.remove("hidden");
    }
  } finally {
    if (btnSave) btnSave.disabled = false;
  }
}

async function handleToggleBookingPauseClick() {
  if (!activeDoctorId) return;
  const winStatus = getBookingWindowStatus(activeDoctorData);
  const nextPausedDate = winStatus.isPausedToday ? null : getLocalTodayIso();
  const btn = document.getElementById("btnToggleBookingPause");
  if (btn) btn.disabled = true;
  try {
    await store.setBookingWindow(activeDoctorId, { bookingPausedDate: nextPausedDate });
    showToast(nextPausedDate ? t("bookingPausedToast") : t("bookingReopenedToast"), "info");
  } catch (err) {
    showToast(`Error: ${err.message}`, "error");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function handleStartOpdClick() {
  if (!activeDoctorId) return;
  const btn = document.getElementById("btnStartOpd");
  if (btn) btn.disabled = true;
  try {
    await store.setOpdStatus(activeDoctorId, true);
    showToast(t("toastOpdStarted"), "success");
  } catch (err) {
    showToast(`OPD start error: ${err.message}`, "error");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function handleEndOpdClick() {
  if (!activeDoctorId) return;
  const btn = document.getElementById("btnEndOpd");
  if (btn) btn.disabled = true;
  try {
    await store.setOpdStatus(activeDoctorId, false);
    showToast(t("toastOpdEnded"), "info");
  } catch (err) {
    showToast(`OPD end error: ${err.message}`, "error");
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function handleToggleClinicBreak() {
  if (!activeDoctorId) return;
  const btn = document.getElementById("btnToggleClinicBreak");
  const nextBreak = !(activeDoctorData && activeDoctorData.is_on_break === true);
  btn.disabled = true;
  try {
    await store.setClinicBreak(activeDoctorId, nextBreak);
    showToast(nextBreak ? t("toastBreakOn") : t("toastBreakOff"), "info");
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
      showToast(t("toastNoWaiting"), "info");
    } else {
      showToast(`${t("toastCalledToken")} #${res.currentServing}`, "success");
    }
  } catch (err) {
    showToast(`Error: ${err.message}`, "error");
  } finally {
    renderReceptionHeader();
  }
}

async function handleSendWhatsAppAlert(tok, aheadCount) {
  if (!activeDoctorId || !tok || tok.whatsapp_alert_sent === true) return;
  const cleanPhone = formatIndiaWhatsAppNumber(tok.phone);
  if (!cleanPhone) {
    showToast(t("whatsappNoPhoneTitle"), "error");
    return;
  }

  const msg = buildWhatsAppAlertMessage({
    token: tok,
    doctorData: activeDoctorData,
    aheadCount,
    lang: patientLang
  });
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");

  try {
    tok.whatsapp_alert_sent = true;
    await store.markWhatsAppAlertSent(activeDoctorId, tok.id);
    renderTokenList();
    showToast(`${t("toastWhatsAppOpened")} #${tok.token_number} (${tok.patient_name || t("patientFallback")})`, "success");
  } catch (err) {
    tok.whatsapp_alert_sent = false;
    renderTokenList();
    showToast(`WhatsApp alert error: ${err.message}`, "error");
  }
}

async function toggleTokenSkip(tokenId, nextStatus) {
  if (!activeDoctorId) return;
  try {
    const res = await store.setTokenStatus(activeDoctorId, tokenId, nextStatus);
    if (res && !res.ok) {
      showToast(t("toastAlreadyMoved"), "info");
      return;
    }
    showToast(nextStatus === "skipped" ? t("toastTokenSkipped") : t("toastTokenRestored"), "info");
  } catch (err) {
    showToast(`Status update error: ${err.message}`, "error");
  }
}

async function resetDemo() {
  if (!activeDoctorId) return;
  if (!confirm(t("confirmResetQueue"))) return;
  const btn = document.getElementById("btnResetDemo");
  btn.disabled = true;
  try {
    await store.resetQueue(activeDoctorId);
    removeSavedTicket(activeDoctorId);
    showToast(t("toastQueueResetDone"), "success");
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
      showToast(t("toastLinkCopied"), "success");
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
    btn.addEventListener("click", () => setAppLanguage(btn.dataset.lang));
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
  document.getElementById("btnCaseNavo").addEventListener("click", () => setBookingCaseType("navo"));
  document.getElementById("btnCaseJuno").addEventListener("click", () => setBookingCaseType("juno"));
  document.getElementById("btnCancelToken").addEventListener("click", handleCancelMyToken);
  document.getElementById("btnClearMyToken").addEventListener("click", clearMyToken);

  // Doctor Shell events
  document.getElementById("btnDoctorLogout").addEventListener("click", logoutDoctor);
  document.getElementById("btnStartOpd").addEventListener("click", handleStartOpdClick);
  document.getElementById("btnEndOpd").addEventListener("click", handleEndOpdClick);
  document.getElementById("btnEditBookingWindow").addEventListener("click", toggleBookingWindowEditForm);
  document.getElementById("btnCancelBookingWindowEdit").addEventListener("click", closeBookingWindowEditForm);
  document.getElementById("bookingWindowEditForm").addEventListener("submit", handleSaveBookingWindowSubmit);
  document.getElementById("btnToggleBookingPause").addEventListener("click", handleToggleBookingPauseClick);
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

  applyAllTranslations();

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
window.setBookingCaseType = setBookingCaseType;
window.AarogyaQLangContext = {
  get language() { return patientLang; },
  setLanguage: setAppLanguage,
  t
};

bindEvents();
