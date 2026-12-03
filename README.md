# 📏 Actual Ruler

**Calibrated online ruler that measures in inches, cm, and mm — right on your screen.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Product Hunt](https://img.shields.io/badge/Product-Hunt-ff6154?logo=producthunt)](https://www.producthunt.com/posts/actual-ruler)
[![Website](https://img.shields.io/badge/website-actual--ruler.com-2563eb)](https://actual-ruler.com)
[![GitHub stars](https://img.shields.io/github/stars/nousresearch/hermes?style=social)](https://github.com/nousresearch/hermes)

---

**Actual Ruler** turns your screen into a precise, physical-size ruler. Enter your screen diagonal, calibrate with a credit card, and measure anything — in inches, centimeters, and millimeters — all from your browser. No app install, no physical ruler needed.

👉 **Try it now:** [actual-ruler.com](https://actual-ruler.com)

---

## ✨ Features

- **📐 Actual-size ruler** — Canvas-drawn ruler at true physical scale on any screen.
- **🔧 Credit card calibration** — Hold a standard credit card (85.6 mm) against your screen to fine-tune the PPI for millimeter accuracy.
- **📏 Three units simultaneously** — Read measurements in **inches**, **centimeters**, and **millimeters** at a glance.
- **🖱️ Click-and-drag measurement** — Drag across the ruler to measure any distance; results update in real time.
- **📱 Device presets** — Instant calibration for popular devices: MacBook Pro, iPhone 15, Samsung Galaxy S24, Google Pixel 8, iPad Pro, and more.
- **🌐 Bilingual (EN / FR)** — Auto-detects your browser language; toggle between English and French.
- **📖 Complete usage guide** — Step-by-step instructions at [actual-ruler.com/guide/](https://actual-ruler.com/guide/) covering calibration, measurement tips, and troubleshooting.
- **⚡ Zero bloat** — Pure HTML, CSS, and JavaScript. No frameworks, no trackers beyond AdSense. Loads instantly.
- **📱 Fully responsive** — Works on desktop, tablet, and mobile with touch-friendly interactions.

## 🔍 How It Works

1. **Enter your screen diagonal** (inches) or pick your device from the preset list.
2. **Click "Calibrate"** — the ruler matches your screen's pixel density (PPI).
3. **Verify with a credit card** (85.6 mm wide) — adjust diagonal until the ruler matches perfectly.
4. **Click and drag** across the ruler to measure any object placed next to your screen.
5. **Read the result** in cm, mm, and inches instantly.

Accuracy is typically within **1–2 mm** after proper calibration.

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Vanilla HTML5, CSS3, JavaScript (ES6) |
| **Rendering** | HTML5 Canvas API for crisp, scalable ruler graphics |
| **i18n** | Custom inline translator — zero-dependency, automatic language detection |
| **Structured data** | Schema.org `HowTo` and `FAQPage` for rich search results |
| **Monetization** | Google AdSense |
| **Hosting** | Static site — deployable anywhere (Netlify, Cloudflare Pages, Vercel, etc.) |
| **Domain** | actual-ruler.com |

No build tools, no package managers, no server-side dependencies. Open `index.html` in a browser and it works.

## 📂 Project Structure

```
actual-ruler.com/
├── index.html              # Main ruler tool (bilingual homepage)
├── 404.html                # Custom error page
├── _redirects              # Redirect rules (Netlify/Cloudflare)
├── css/
│   └── style.css           # All styles — responsive, light/dark ready
├── js/
│   ├── ruler.js            # Ruler logic: calibration, canvas, drag measurement
│   └── translator.js       # English/French i18n engine
├── img/
│   └── logo.png            # Site logo
├── guide/
│   ├── index.html          # Complete usage guide (EN)
│   └── fr.html             # Guide en français
└── legal/
    ├── privacy.html        # Privacy policy
    ├── terms.html          # Terms of service
    └── mentions-legales.html # Legal notice (France)
```

## 🚀 Getting Started

No build step required. To run locally:

```bash
git clone https://github.com/yourusername/actual-ruler.com.git
cd actual-ruler.com
# Open index.html in your browser — that's it.
```

Or serve with any static file server:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## 🧪 Accuracy Tips

- For best results, use the **credit card verification method** after initial calibration.
- Ensure your browser zoom is set to **100%** (press `Ctrl+0` / `Cmd+0`).
- The ruler is designed for **approximate everyday measurements** — not for engineering tolerances.
- Always verify calibration before taking critical measurements.

## 📋 Roadmap

- [ ] Dark mode
- [ ] Additional device presets
- [ ] Save calibration preference in localStorage
- [ ] User-contributed device database
- [ ] SVG export of measured results

## 🤝 Contributing

Contributions are welcome! Open an issue or submit a PR for:

- New device presets (PPI values)
- Translations for additional languages
- Bug fixes and accuracy improvements
- Feature suggestions

## 📄 License

MIT © Actual Ruler — see [LICENSE](LICENSE) for details.

---

<p align="center">
  <strong>Measure anything, anywhere, anytime.</strong><br>
  <a href="https://actual-ruler.com">actual-ruler.com</a> &nbsp;·&nbsp;
  <a href="https://actual-ruler.com/guide/">Usage Guide</a> &nbsp;·&nbsp;
  <a href="https://www.producthunt.com/posts/actual-ruler">Product Hunt</a>
</p>