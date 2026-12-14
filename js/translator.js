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
    guide_link: "Guide",
    blog_link: "Blog",
    blog_title: "Blog — Online Ruler Tips & Guides | Actual Ruler",
    blog_h1: "Online Ruler Blog",
    blog_subtitle: "Tips, guides and comparisons for accurate screen measurements.",
    blog_read_more: "Read More →",
    blog_back: "← Back to Blog",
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
    // eslint-disable-next-line
    "footer.cross-title": "Tools:",
    footer_cross_title: "Tools:",
    lang_fr: "Français",
    lang_en: "English",
    calibrating: "Calibrating...",
    ppi_label: "PPI:",
    mm_label: "mm",
    drag_hint: "Click & drag to measure",
    device_default: "-- Select device --",
    device_macbook_13: 'MacBook Pro 13" (227)',
    device_macbook_16: 'MacBook Pro 16" (226)',
    device_iphone_15: "iPhone 15 (460)",
    device_iphone_15p: "iPhone 15 Pro (460)",
    device_samsung_s24: "Samsung Galaxy S24 (416)",
    device_pixel_8: "Google Pixel 8 (427)",
    device_ipad_pro_11: 'iPad Pro 11" (264)',
    device_ipad_pro_13: 'iPad Pro 13" (264)',
    calibrate_success: "Calibration complete! PPI set to",
    calibrate_note: "For best results, hold a credit card (85.6mm wide) against your screen and adjust diagonal until it matches.",
    unit_cm: "cm",
    unit_mm: "mm",
    unit_inch: "inch",
    // === HowTo section ===
    howto_title: "How to Measure with the Online Ruler",
    howto_desc: "Follow these steps to measure any object on your screen accurately.",
    howto_step1: "Enter your screen diagonal size in inches or select your device model from the list.",
    howto_step2: 'Click "Calibrate" to set the correct pixels-per-inch (PPI) ratio for your screen.',
    howto_step3: "Hold a credit card (85.6mm wide) against the screen and adjust the diagonal until the ruler matches the card width.",
    howto_step4: "Place your object next to the screen and click-and-drag across the ruler to measure its length.",
    howto_step5: "Read the measurement in centimeters (cm), millimeters (mm), and inches on the display.",
    howto_guide_link: "📖 Full guide:",
    // === FAQ section ===
    faq_title: "Frequently Asked Questions",
    faq_q1: "How accurate is this online ruler?",
    faq_a1: "With proper calibration (using a credit card as reference), the accuracy is within 1mm. It works best on screens with a known diagonal size.",
    faq_q2: "Do I need to download anything to use it?",
    faq_a2: "No download or installation needed. This online ruler works entirely in your browser — just calibrate and measure.",
    faq_q3: "Can I measure my ring size with this ruler?",
    faq_a3: "Yes, absolutely! Place a ring you already own on the screen and measure its inner diameter using the ruler. See our guide for detailed steps.",
    faq_q4: "How do I calibrate my screen correctly?",
    faq_a4: "Enter your screen diagonal, click Calibrate, then hold a credit card (85.6mm) against the screen and fine-tune until the ruler matches the card width.",
    faq_q5: "What if my device model is not in the list?",
    faq_a5: "Enter your screen diagonal size manually. Most laptops are 13-16 inches, most phones 5-7 inches. You can find this in your device specifications.",
  },
  fr: {
    site_title: 'Règle en Ligne — Taille Réelle (pouces, cm/mm) — mesurez tout !',
    h1: "Règle en Ligne — Mesures en Taille Réelle",
    nav_home: "Accueil",
    nav_privacy: "Politique de Confidentialité",
    nav_terms: "Conditions d'Utilisation",
    guide_link: "Guide",
    blog_link: "Blog",
    blog_title: "Blog — Astuces & Guides Règle en Ligne | Actual Ruler",
    blog_h1: "Blog — Règle en Ligne",
    blog_subtitle: "Astuces, guides et comparaisons pour des mesures précises à l'écran.",
    blog_read_more: "Lire la suite →",
    blog_back: "← Retour au Blog",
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
    footer_cross_title: "Outils :",
    lang_fr: "Français",
    lang_en: "English",
    calibrating: "Calibrage...",
    ppi_label: "PPP :",
    mm_label: "mm",
    drag_hint: "Cliquer & glisser pour mesurer",
    device_default: "-- Choisir un appareil --",
    device_macbook_13: 'MacBook Pro 13" (227)',
    device_macbook_16: 'MacBook Pro 16" (226)',
    device_iphone_15: "iPhone 15 (460)",
    device_iphone_15p: "iPhone 15 Pro (460)",
    device_samsung_s24: "Samsung Galaxy S24 (416)",
    device_pixel_8: "Google Pixel 8 (427)",
    device_ipad_pro_11: 'iPad Pro 11" (264)',
    device_ipad_pro_13: 'iPad Pro 13" (264)',
    calibrate_success: "Calibrage terminé ! PPP réglé à",
    calibrate_note: "Pour un meilleur résultat, tenez une carte de crédit (85,6 mm) contre l'écran et ajustez la diagonale jusqu'à correspondance.",
    unit_cm: "cm",
    unit_mm: "mm",
    unit_inch: "po",
    // === Section Comment Utiliser ===
    howto_title: "Comment mesurer avec la règle en ligne",
    howto_desc: "Suivez ces étapes pour mesurer n'importe quel objet précisément sur votre écran.",
    howto_step1: "Entrez la diagonale de votre écran en pouces ou sélectionnez votre modèle dans la liste.",
    howto_step2: 'Cliquez sur "Calibrer" pour définir le bon ratio pixels-par-pouce (PPP) pour votre écran.',
    howto_step3: "Tenez une carte de crédit (85,6 mm) contre l'écran et ajustez la diagonale jusqu'à ce que la règle corresponde à la largeur de la carte.",
    howto_step4: "Placez votre objet contre l'écran et faites glisser le curseur sur la règle pour mesurer sa longueur.",
    howto_step5: "Lisez la mesure en centimètres (cm), millimètres (mm) et pouces sur l'affichage.",
    howto_guide_link: "📖 Guide complet :",
    // === Section FAQ ===
    faq_title: "Questions Fréquentes",
    faq_q1: "Quelle est la précision de cette règle en ligne ?",
    faq_a1: "Avec un calibrage correct (en utilisant une carte de crédit comme référence), la précision est de 1 mm. Cela fonctionne mieux sur les écrans dont la diagonale est connue.",
    faq_q2: "Dois-je télécharger quelque chose pour l'utiliser ?",
    faq_a2: "Aucun téléchargement ou installation n'est nécessaire. Cette règle en ligne fonctionne entièrement dans votre navigateur — il suffit de calibrer et mesurer.",
    faq_q3: "Puis-je mesurer la taille d'une bague avec cette règle ?",
    faq_a3: "Oui, absolument ! Placez une bague que vous possédez sur l'écran et mesurez son diamètre intérieur avec la règle. Consultez notre guide pour plus de détails.",
    faq_q4: "Comment calibrer correctement mon écran ?",
    faq_a4: "Entrez la diagonale de votre écran, cliquez sur Calibrer, puis tenez une carte de crédit (85,6 mm) contre l'écran et ajustez jusqu'à ce que la règle corresponde à sa largeur.",
    faq_q5: "Que faire si mon appareil n'est pas dans la liste ?",
    faq_a5: "Entrez manuellement la diagonale de votre écran. La plupart des laptops font 13-16 pouces, la plupart des téléphones 5-7 pouces. Vous trouverez cette info dans les caractéristiques de votre appareil.",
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