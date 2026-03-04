# Euroflex — HDPE Pipes & Coils Landing Page

A fully responsive, production-grade product landing page for **Premium HDPE Pipes & Coils**, built with vanilla **HTML5**, **CSS3**, and **JavaScript** (no frameworks, no build tools, no dependencies).

---

## 📸 Preview

> The design is pixel-faithful to the provided Figma / screenshot reference — navy `#1C2B45` + red `#D0312D` brand palette, Sora display typeface, and DM Sans body copy.

---

## 📁 Project Structure

```
├── index.html      # Page markup — all sections & modals
├── styles.css      # All styles — variables, layout, components, responsive
└── script.js       # All interactivity — carousel, FAQ, tabs, modals, sticky bar
```

No package manager, no bundler, no external JS libraries. Drop the three files in any folder and open `index.html` directly in a browser.

---

## ✨ Features

### Layout & Sections
| Section | Description |
|---|---|
| **Sticky Announcement Bar** | Slides in from top once the user scrolls past the hero fold; disappears on scroll back up |
| **Navigation** | Sticky nav with desktop links + mobile hamburger; shifts down smoothly under the announcement bar |
| **Hero** | Two-column layout — copy with feature pills, price, CTAs on the left; interactive image carousel on the right |
| **Technical Specifications** | Responsive table with alternating row tints and a download CTA |
| **Features Grid** | 3-col (→ 2-col → 1-col) cards — "Built to Last. Engineered to Perform." |
| **FAQ Accordion** | Click-to-expand questions on the left; navy CTA sidebar on the right |
| **Applications** | 4-col industry cards with gradient overlays and hover zoom |
| **Manufacturing Process** | Tabbed content (Extrusion / Testing / Finishing / Dispatch) with live content swap |
| **Testimonials** | 3-col review cards with star ratings and author avatars |
| **Products Portfolio** | 3-col product cards with thumbnail + hover lift |
| **Resources & Downloads** | 2-col download items; each triggers the catalogue modal |
| **CTA Banner** | Full-width dark navy banner with radial red glow |
| **Footer** | 4-col dark footer with contact info, link columns, and legal bar |

### Interactive Components

#### 🎠 Image Carousel (Hero)
- 5 slides with auto-play (4.2 s interval)
- Prev / Next arrow buttons
- Clickable dot indicators (active dot expands into a pill)
- Clickable thumbnail strip
- **Zoom lens on hover** — a circular magnifier follows the cursor, showing a 3× zoomed view of the active slide

#### 📌 Sticky Announcement Bar
- Hidden off-screen by default (`translateY(-100%)`)
- Triggers `.show` once `window.scrollY` exceeds the hero section height
- Nav bar gets `top: 40px` so it sits directly below the bar — both animate with `cubic-bezier(0.4, 0, 0.2, 1)` easing
- Recalculates hero height on window resize

#### ❓ FAQ Accordion
- One item open at a time (accordion behaviour)
- Smooth `max-height` CSS transition
- Active item gets a rotated `×` icon with red fill

#### 🏭 Manufacturing Process Tabs
- Four tabs: Extrusion, Testing, Finishing, Dispatch
- Clicking a tab swaps the title, description, bullet points, and visual background — all driven by a `MFG_TABS` data object in `script.js`

#### 💬 Modals
- **Request a Quote / Call Back** — Full Name, Company Name, Email, Phone with `+91` country code selector
- **Download Catalogue** — Email (required, validated with regex) + optional contact number; "Download Brochure" button is disabled until a valid email is entered
- Close via: ✕ button, clicking the backdrop, or pressing `Escape`
- Body scroll is locked while any modal is open
- Spring pop-in animation (`cubic-bezier(0.34, 1.56, 0.64, 1)`)

---

## 📐 Responsive Breakpoints

All padding is driven by CSS custom properties on `:root`, making breakpoint management a single source of truth.

| Screen Width | Horizontal Padding | Vertical Padding |
|---|---|---|
| > 1200 px | 100 px | 80 px |
| ≤ 1200 px | 80 px | 80 px |
| ≤ 1080 px | 60 px | 80 px |
| ≤ 800 px | 48 px | 64 px |
| ≤ 480 px | 16 px | 48 px |

All components have a **maximum width of 1240 px** (`--max-w`) to prevent layout distortion on ultrawide screens.

---

## 🎨 Design Tokens

All brand values are defined as CSS custom properties in `:root` inside `styles.css`:

```css
:root {
  /* Brand colours */
  --red:        #D0312D;
  --red-dark:   #b02020;
  --navy:       #1C2B45;
  --navy-light: #2d4470;

  /* Typography */
  --font-head: 'Sora', sans-serif;      /* headings */
  --font-body: 'DM Sans', sans-serif;   /* body copy */

  /* Layout */
  --max-w:  1240px;
  --pad-x:  100px;
  --pad-y:  80px;

  /* Animation */
  --ease: cubic-bezier(0.4, 0, 0.2, 1);
}
```

To re-brand, update only these variables.

---

## 🚀 Getting Started

### Option 1 — Open directly (no server needed)
```bash
# Clone or download the repo, then:
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

### Option 2 — Local dev server (recommended to avoid CORS quirks with fonts)
```bash
# Python 3
python -m http.server 8000

# Node (npx)
npx serve .

# VS Code
# Install the "Live Server" extension, right-click index.html → "Open with Live Server"
```
Then visit `http://localhost:8000`.

---

## 🖼️ Adding Real Images

All image areas currently use CSS gradient placeholders. To replace them:

1. Add your image files to an `assets/images/` folder.
2. In `script.js`, update the `SLIDES` array:
   ```js
   const SLIDES = [
     { bg: 'url(assets/images/hdpe-pipe.jpg)', label: 'HDPE Pressure Pipe' },
     // ...
   ];
   ```
3. For section backgrounds (applications, portfolio, manufacturing), replace the inline `style="background:..."` on elements with class `app-bg`, `port-thumb-bg`, and `mfg-visual-bg` in `index.html`:
   ```html
   <div class="app-bg" style="background-image:url(assets/images/agriculture.jpg)">
   ```

---

## ♿ Accessibility

- Semantic HTML5 elements (`<nav>`, `<section>`, `<footer>`, `<button>`)
- `aria-label` on icon-only buttons (hamburger, carousel arrows, modal close)
- Focus styles preserved (browser default outlines not removed)
- Colour contrast meets WCAG AA for all body text
- Keyboard navigation: `Escape` closes open modals; all interactive elements are reachable via `Tab`

---

## 🌐 Browser Support

| Browser | Support |
|---|---|
| Chrome / Edge (latest) | ✅ Full |
| Firefox (latest) | ✅ Full |
| Safari 15+ | ✅ Full |
| Safari 14 | ✅ (minor backdrop-filter degradation) |
| IE 11 | ❌ Not supported (CSS variables, grid) |

---

## 📦 Dependencies

| Resource | Usage | Loaded via |
|---|---|---|
| [Sora](https://fonts.google.com/specimen/Sora) | Heading font | Google Fonts CDN |
| [DM Sans](https://fonts.google.com/specimen/DM+Sans) | Body font | Google Fonts CDN |

No JavaScript libraries. No CSS frameworks. No build step required.

---

## 🗂️ Key Files Reference

### `index.html`
- All page HTML in a single file
- Two modal overlays at the bottom of `<body>` (`#modal-quote`, `#modal-datasheet`)
- `<script src="script.js">` loaded at end of `<body>` for performance

### `styles.css`
- CSS custom properties at the top (`/* CSS Reset & Variables */`)
- Component styles are clearly commented by section (e.g. `/* HERO */`, `/* FAQ */`)
- All responsive overrides live at the bottom of each component block, not in a single media-query dump

### `script.js`
- Strict mode enabled (`'use strict'`)
- All initialisation called from a single `DOMContentLoaded` listener
- Carousel slide/tab data is stored in plain JS objects (`SLIDES`, `MFG_TABS`) — easy to update without touching HTML
- Public functions exposed on `window` for inline `onclick` handlers: `openModal()`, `closeModal()`, `closeMobileNav()`, `submitDatasheet()`

---

## 📄 License

This project is provided for evaluation and educational purposes.

---

*Built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies, no build step.*
