/**
 * Bilingual translator (FR/EN) for actual-ruler.com
 * Auto-detects browser language, falls back to EN.
 */

const LANG = {
  en: {
    site_title: "Actual Size Ruler — 8 mm, Inches & cm Online | Screen Measurement",
    site_desc: "Measure anything on your screen with our actual size ruler. Check 8 mm, inches, or cm in real size. Calibrate once and measure instantly — free online ruler.",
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
    // GEO definition
    geo_def: "Online Ruler is a free online tool that lets you measure objects directly on your screen. It works in inches, centimeters, and millimeters, and calibrates automatically to your display size.",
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
    // Content sections
    about_title: "What Is an Online Ruler and How Does It Work?",
    about_text: "An online ruler is a free browser-based tool that turns your screen into a precise measuring device. Unlike a physical ruler, it never wears out, never bends, and is always available wherever you have internet access. The ruler works by detecting your screen's pixel density (PPI) through calibration. Once calibrated, it displays accurate centimeter, millimeter, and inch markings directly on your screen. You can then place any small object next to your display and measure its length by clicking and dragging along the ruler. The tool supports both metric and imperial units simultaneously, making it useful for international users, students, designers, and anyone who needs a quick measurement without hunting for a physical ruler.",
    usecases_title: "Common Uses for an Online Ruler",
    usecases_intro: "An online ruler is more versatile than you might think. Here are the most common situations where it comes in handy:",
    usecase1_title: "Measuring Ring Size",
    usecase1_text: "Place a ring you already own on the screen and measure its inner diameter. Compare with standard ring size charts to find your perfect fit before ordering jewelry online.",
    usecase2_title: "Checking Small Objects",
    usecase2_text: "Measure screws, buttons, coins, and other small items to identify sizes for replacements. A standard credit card is 85.6mm × 53.98mm — use it as a reference.",
    usecase3_title: "Design and Layout Work",
    usecase3_text: "Quickly estimate dimensions of printed materials, check if something will fit in a space, or verify measurements in graphic design projects without switching tools.",
    usecase4_title: "Everyday Measurements",
    usecase4_text: "Measure food portions, craft materials, screen bezels, or anything else under 30cm. The ruler is perfect for quick, approximate measurements around the house or office.",
    tips_title: "Tips for Accurate Online Measurements",
    tips_intro: "Follow these best practices to get the most accurate measurements from your online ruler:",
    tip1_title: "Calibrate with a credit card",
    tip1_text: "For the best accuracy, hold a standard credit card or bank card against your screen after initial calibration. Adjust the screen diagonal until the on-screen ruler exactly matches the card width (85.6mm).",
    tip2_title: "Use a flat screen",
    tip2_text: "CRT or curved monitors can introduce measurement distortion. For best results, use a flat-panel LCD or LED screen. Laptop screens typically provide excellent accuracy.",
    tip3_title: "Measure at the same plane",
    tip3_text: "The object you are measuring should be held flat against the screen surface. Any gap between the object and the screen creates a parallax error that affects accuracy.",
    tip4_title: "Verify with multiple objects",
    tip4_text: "After calibration, verify the ruler accuracy by measuring several objects of known size (a coin, a banknote, a business card). If they all match, your calibration is correct.",
  },
  fr: {
    site_title: 'Règle Taille Réelle — 8 mm, Pouces & cm en Ligne | Mesure sur Écran',
    site_desc: 'Mesurez n\'importe quoi sur votre écran avec notre règle taille réelle. Vérifiez 8 mm, pouces ou cm en taille réelle. Calibrez une fois et mesurez instantanément — règle en ligne gratuite.',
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
    // GEO definition
    geo_def: "La <strong>Règle en ligne</strong> est un outil gratuit qui vous permet de mesurer des objets directement sur votre écran. Elle fonctionne en pouces, centimètres et millimètres, et se calibre automatiquement à la taille de votre écran.",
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
    // Content sections
    about_title: "Qu'est-ce qu'une règle en ligne et comment ça marche ?",
    about_text: "Une règle en ligne est un outil gratuit basé sur le navigateur qui transforme votre écran en un instrument de mesure précis. Contrairement à une règle physique, elle ne s'use jamais, ne se plie pas et est toujours disponible où que vous ayez accès à Internet. La règle fonctionne en détectant la densité de pixels de votre écran (PPP) via un calibrage. Une fois calibrée, elle affiche des marquages précis en centimètres, millimètres et pouces directement sur votre écran. Placez n'importe quel petit objet contre l'écran et mesurez sa longueur en cliquant et en glissant le long de la règle. L'outil prend en charge simultanément les unités métriques et impériales, ce qui le rend utile pour les utilisateurs internationaux, les étudiants, les designers et toute personne ayant besoin d'une mesure rapide sans chercher une règle physique.",
    usecases_title: "Utilisations courantes de la règle en ligne",
    usecases_intro: "Une règle en ligne est plus polyvalente que vous ne le pensez. Voici les situations les plus courantes où elle vous sera utile :",
    usecase1_title: "Mesurer la taille d'une bague",
    usecase1_text: "Placez une bague que vous possédez sur l'écran et mesurez son diamètre intérieur. Comparez avec les tableaux de tailles standard pour trouver votre taille avant de commander des bijoux en ligne.",
    usecase2_title: "Vérifier de petits objets",
    usecase2_text: "Mesurez des vis, boutons, pièces de monnaie et autres petits objets pour identifier leurs dimensions. Une carte de crédit standard mesure 85,6 mm × 53,98 mm — utilisez-la comme référence.",
    usecase3_title: "Travail de design et de mise en page",
    usecase3_text: "Estimez rapidement les dimensions de documents imprimés, vérifiez si quelque chose tient dans un espace, ou vérifiez les mesures dans des projets de design graphique sans changer d'outil.",
    usecase4_title: "Mesures quotidiennes",
    usecase4_text: "Mesurez des portions alimentaires, des matériaux de loisirs créatifs, des bordures d'écran ou tout autre objet de moins de 30 cm. La règle est parfaite pour des mesures rapides à la maison ou au bureau.",
    tips_title: "Conseils pour des mesures en ligne précises",
    tips_intro: "Suivez ces bonnes pratiques pour obtenir les mesures les plus précises avec votre règle en ligne :",
    tip1_title: "Calibrez avec une carte de crédit",
    tip1_text: "Pour une précision optimale, tenez une carte de crédit ou une carte bancaire standard contre votre écran après le calibrage initial. Ajustez la diagonale jusqu'à ce que la règle à l'écran corresponde exactement à la largeur de la carte (85,6 mm).",
    tip2_title: "Utilisez un écran plat",
    tip2_text: "Les écrans CRT ou incurvés peuvent introduire des distorsions de mesure. Pour de meilleurs résultats, utilisez un écran LCD ou LED plat. Les écrans d'ordinateur portable offrent généralement une excellente précision.",
    tip3_title: "Mesurez dans le même plan",
    tip3_text: "L'objet que vous mesurez doit être tenu à plat contre la surface de l'écran. Tout espace entre l'objet et l'écran crée une erreur de parallaxe qui affecte la précision.",
    tip4_title: "Vérifiez avec plusieurs objets",
    tip4_text: "Après le calibrage, vérifiez la précision de la règle en mesurant plusieurs objets de taille connue (une pièce de monnaie, un billet, une carte de visite). S'ils correspondent tous, votre calibrage est correct.",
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
  const titleKey = document.querySelector('title').getAttribute('data-i18n');
  if (titleKey) document.title = t(titleKey);
  const descEl = document.querySelector('meta[name="description"]');
  const descKey = descEl && descEl.getAttribute('data-i18n-content');
  if (descKey) descEl.content = t(descKey);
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
  document.querySelectorAll('[data-i18n-content]').forEach(el => {
    const key = el.dataset.i18nContent;
    if (key) el.content = t(key);
  });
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