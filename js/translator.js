/**
 * Bilingual translator (FR/EN) for actual-ruler.com
 * Auto-detects browser language, falls back to EN.
 */

const LANG = {
  en: {
    site_title: "Online Ruler in Actual Size (inches, cm/mm) — measure anything!",
    h1: "Online Ruler — Actual Size Measurements",
    nav_home: "Home",
    nav_privacy: "Privacy Policy",
    nav_terms: "Terms of Service",
    calibration_heading: "Calibrate Your Screen",
    calibration_desc: "For accurate measurements, enter your screen diagonal size or select a device.",
    diagonal_label: "Screen diagonal (inches):",
    device_label: "Or select a device:",
    device_placeholder: "-- Select device --",
    calibrate_btn: "Calibrate",
    ruler_heading: "Ruler (actual size)",
    cm_label: "cm",
    inch_label: "inch",
    measure_heading: "Measure by Click & Drag",
    measure_desc: "Click and drag on the ruler above to measure between two points. Drag left or right along the ruler.",
    measure_result: "Measured distance:",
    instructions: "Place your real-world object next to the screen. Use the calibrated ruler above. Click and drag to measure between two points.",
    footer_links: "Also visit:",
    lang_fr: "Français",
    lang_en: "English",
    calibrating: "Calibrating...",
    ppi_label: "PPI:",
    mm_label: "mm",
    drag_hint: "Click & drag to measure",
    device_default: "-- Select device --",
    device_macbook_13: "MacBook Pro 13\" (227)",
    device_macbook_16: "MacBook Pro 16\" (226)",
    device_iphone_15: "iPhone 15 (460)",
    device_iphone_15p: "iPhone 15 Pro (460)",
    device_samsung_s24: "Samsung Galaxy S24 (416)",
    device_pixel_8: "Google Pixel 8 (427)",
    device_ipad_pro_11: "iPad Pro 11\" (264)",
    device_ipad_pro_13: "iPad Pro 13\" (264)",
    calibrate_success: "Calibration complete! PPI set to",
    calibrate_note: "For best results, hold a credit card (85.6mm wide) against your screen and adjust diagonal until it matches.",
    unit_cm: "cm",
    unit_mm: "mm",
    unit_inch: "inch",
  },
  fr: {
    site_title: "Règle en Ligne — Taille Réelle (pouces, cm/mm) — mesurez tout !",
    h1: "Règle en Ligne — Mesures en Taille Réelle",
    nav_home: "Accueil",
    nav_privacy: "Politique de Confidentialité",
    nav_terms: "Conditions d'Utilisation",
    calibration_heading: "Calibrez Votre Écran",
    calibration_desc: "Pour des mesures précises, entrez la diagonale de votre écran ou sélectionnez un appareil.",
    diagonal_label: "Diagonale de l'écran (pouces) :",
    device_label: "Ou sélectionnez un appareil :",
    device_placeholder: "-- Choisir un appareil --",
    calibrate_btn: "Calibrer",
    ruler_heading: "Règle (taille réelle)",
    cm_label: "cm",
    inch_label: "po",
    measure_heading: "Mesure par Clic & Glissé",
    measure_desc: "Cliquez et glissez sur la règle ci-dessus pour mesurer entre deux points.",
    measure_result: "Distance mesurée :",
    instructions: "Placez votre objet réel contre l'écran. Utilisez la règle calibrée ci-dessus. Cliquez et glissez pour mesurer entre deux points.",
    footer_links: "Visitez aussi :",
    lang_fr: "Français",
    lang_en: "English",
    calibrating: "Calibrage...",
    ppi_label: "PPP :",
    mm_label: "mm",
    drag_hint: "Cliquer & glisser pour mesurer",
    device_default: "-- Choisir un appareil --",
    device_macbook_13: "MacBook Pro 13\" (227)",
    device_macbook_16: "MacBook Pro 16\" (226)",
    device_iphone_15: "iPhone 15 (460)",
    device_iphone_15p: "iPhone 15 Pro (460)",
    device_samsung_s24: "Samsung Galaxy S24 (416)",
    device_pixel_8: "Google Pixel 8 (427)",
    device_ipad_pro_11: "iPad Pro 11\" (264)",
    device_ipad_pro_13: "iPad Pro 13\" (264)",
    calibrate_success: "Calibrage terminé ! PPP réglé à",
    calibrate_note: "Pour un meilleur résultat, tenez une carte de crédit (85,6 mm) contre l'écran et ajustez la diagonale jusqu'à correspondance.",
    unit_cm: "cm",
    unit_mm: "mm",
    unit_inch: "po",
  }
};

let currentLang = 'en';

function getBrowserLang() {
  try {
    const lang = (navigator.language || navigator.userLanguage || 'en').substring(0, 2);
    return lang === 'fr' ? 'fr' : 'en';
  } catch (e) {
    return 'en';
  }
}

function t(key) {
  return LANG[currentLang][key] || LANG['en'][key] || key;
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  translatePage();
  localStorage.setItem('ruler-lang', lang);
}

function translatePage() {
  const els = document.querySelectorAll('[data-i18n]');
  els.forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
  const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
  placeholders.forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    el.placeholder = t(key);
  });
  // Update HTML lang
  document.documentElement.lang = currentLang;
}

function initTranslator() {
  const saved = localStorage.getItem('ruler-lang');
  if (saved && LANG[saved]) {
    currentLang = saved;
  } else {
    currentLang = getBrowserLang();
  }
  document.documentElement.lang = currentLang;
  translatePage();
  // Update lang switcher buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const lang = btn.dataset.lang;
    if (lang === currentLang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Init on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTranslator);
} else {
  initTranslator();
}