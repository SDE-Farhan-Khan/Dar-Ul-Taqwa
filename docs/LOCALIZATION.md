# Dar-ul-Taqwa — English & Urdu Localization Guide

**Organization:** Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot, Pakistan  
**Supported Languages:** English (`en`, LTR — default) & Urdu (`ur`, RTL)  
**Framework:** `i18next` + `react-i18next`

---

## 1. Translation Architecture

The public website uses a single React Router application serving all 7 public routes (`/`, `/about`, `/programs`, `/school`, `/support-us`, `/gallery`, `/contact`) in both English and Urdu without duplicating pages or reloading the app.

### Core Files
- **Initialization & Document Sync:** `frontend/src/i18n/index.js`
  - Imported once at application startup in `frontend/src/main.jsx` before `<App />` renders.
  - Guarded by `if (!i18n.isInitialized)` to prevent duplicate initialization during HMR.
  - Defaults to `en` for first-time visitors and uses `fallbackLng: 'en'` so missing keys never break UI in development.
  - Persists language preference in `localStorage` under key `dar-ul-taqwa-lang`.
  - Automatically synchronizes:
    - `<html lang="en" | "ur">`
    - `<html dir="ltr" | "rtl">`
    - `<title>` (`meta.title`) and `<meta name="description">` (`meta.description`)
    - On-demand Urdu webfont stylesheet injection when `ur` is selected.
- **Language Switcher UI:** `frontend/src/components/common/LanguageSwitcher.jsx`
  - Embedded in `frontend/src/components/layout/Navbar.jsx` on desktop, tablet, and mobile.
  - Displays `English | اردو` with accessible `role="group"`, `aria-pressed`, and keyboard focus styles.
  - On compact phones (`< 520px`), a 1-tap `اردو` / `EN` toggle appears directly in the header alongside the full `English | اردو` switcher inside the mobile navigation drawer.

---

## 2. Language Resource Files

Both language files live in the existing `frontend/src/locales/` directory and share an identical 534-entry key structure:

- `frontend/src/locales/en.json`
- `frontend/src/locales/ur.json`

### Top-Level Namespaces
| Section | Purpose |
| :--- | :--- |
| `meta` | Localized `<title>` and `<meta name="description">` |
| `common` | Shared brand names, locations, phone display, common buttons, switcher labels |
| `nav` | Navbar links, accessibility labels, mobile drawer actions |
| `portalModal` | Management Portal (Phase 3 planned notice) modal strings |
| `footer` | Footer brand summary, links, verified care points, admissions note, copyright (`{{year}}`) |
| `hero` | Homepage slideshow captions, image `alt` texts, headline, CTAs, stats strip, controls |
| `home` | Homepage sections (Programs preview, School preview, Closing CTA) |
| `about` | About Us hero, Our Story, factual metrics, Mission & Vision, Core Values, Commitments, CTA |
| `programs` | Programs hero, all 6 interactive program cards (keyed by `id`), expandable points, CTA |
| `school` | Our School hero, 4 educational highlights, commitment CTA, manual admissions note |
| `supportUs` | Support Us hero, 6 support categories, helpline & location cards, campus visits, closing CTA |
| `gallery` | Gallery hero, 8 filter categories, all 24 media items (keyed by `id`), pagination (`{{shown}}`, `{{total}}`), empty state, lightbox modal, safeguarding notice |
| `contact` | Contact Us hero, 3 contact cards, direct inquiry assistance, campus location, Google Maps link, CTA |

---

## 3. How to Add New Text

1. Add the English string under the appropriate section in `frontend/src/locales/en.json`.
2. Add the matching Pakistani Urdu translation at the exact same key path in `frontend/src/locales/ur.json`.
3. In your React component, import and use `useTranslation`:
   ```jsx
   import { useTranslation } from 'react-i18next'

   const { t } = useTranslation()
   return <h2>{t('sectionName.newHeading')}</h2>
   ```
4. For dynamic numbers or names, use i18next interpolation placeholders (`{{count}}`, `{{year}}`) and ensure both `en.json` and `ur.json` keep identical placeholder names.
5. Do not insert raw HTML tags into JSON strings unless strictly necessary.

---

## 4. How to Update Translations

1. Edit the value directly in `frontend/src/locales/ur.json` (or `en.json` for English copy).
2. Keep confirmed institutional facts accurate:
   - Founded in `2024` in Sakhakot, Malakand, KPK, Pakistan.
   - Currently caring for `60` resident boys (current enrollment, not maximum capacity).
   - Education up to `Grade 8` (modern & Islamic curriculum).
   - Admissions via manual physical forms at the campus.
   - Official helpline: `0318 9930095`.
3. Run `npm run lint` and `npm run build` in `frontend/` after edits.

---

## 5. RTL Styling Rules

All RTL and LTR layout behaviors are driven by `<html dir="rtl" | "ltr">` and CSS logical properties (`frontend/src/index.css` & `frontend/src/components/programs/ProgramCards.css`):

- **Use Logical Properties:** Prefer Tailwind logical classes (`text-start`, `text-end`, `start-3`, `end-3`, `ps-4`, `pe-4`, `border-s-4`, `rounded-e-lg`) and CSS `inset-inline-start` / `inset-inline-end` over hardcoded `left`/`right`.
- **Directional Icons Only (`.rtl-flip`):** Apply `.rtl-flip` to directional arrows (`ArrowRight`, `ChevronLeft`, `ChevronRight`) so they mirror horizontally in RTL. Do **not** flip logos, photographs, phone icons, checkmarks, play buttons, or map pins.
- **Numbers & Phone Numbers (`.ltr-preserve`):** Wrap phone numbers (`0318 9930095`) and numeric counters (`01 / 05`) in `.ltr-preserve` (`direction: ltr; unicode-bidi: isolate;`) so digits never reverse in RTL.
- **Hero Overlay Gradient:** `HomeHero.jsx` switches its horizontal overlay gradient between `bg-gradient-to-r` (LTR) and `bg-gradient-to-l` (RTL) so text stays over the darker navy side in both directions.
- **Program Cards (`ProgramCards.css`):** Uses logical `inset-inline-start` / `inset-inline-end` for badges and tags, mirrors hover arrow motion in RTL, and keeps open-state rotation aligned.

---

## 6. Urdu Font Configuration

- **English (`html[lang="en"]`):** Continues using `Inter` untouched (`frontend/index.html`).
- **Urdu (`html[lang="ur"]`):**
  - **On-Demand Loading:** `frontend/src/i18n/index.js` injects the Google Fonts stylesheet for `Noto Nastaliq Urdu` and `Noto Sans Arabic` into `<head>` only when Urdu is activated, avoiding extra network weight on English-only visits.
  - **Typography Pairing (`frontend/src/index.css`):**
    - **Headings (`h1`, `h2`, `h3`) & Quotes (`blockquote`):** `Noto Nastaliq Urdu` with generous `line-height: 1.75–2.25` to prevent vertical clipping of Nastaliq ascenders and descenders.
    - **Compact Interface Controls (`nav`, `button`, `a`, badges, `.urdu-ui`, body):** `Noto Sans Arabic` (clean Naskh-style Urdu script) so compact single-line navigation links, pills, and cards stay crisp and aligned across 320px–1440px viewports.
  - **Cursive Integrity:** `html[lang="ur"] * { letter-spacing: 0 !important; }` prevents decorative English tracking classes (`tracking-wider`, `tracking-[0.14em]`) from breaking connected Urdu letters.

---

## 7. Known Translation Uncertainties (For Human Review)

The following Urdu phrasings are faithful and natural Pakistani Urdu, but institutional stakeholders may wish to confirm preferred wording:

1. **Official Urdu Organization Name:** Rendered as **«یتیم خانہ دار التقویٰ اور دی آرفنز اسکول سسٹم، سخاکوٹ»** (and compact navbar subtitle **«یتیم خانہ و آرفن اسکول سسٹم • سخاکوٹ»**). Note that the official crest uses «یتیم خانہ دارالتقویٰ اینڈ ارفن سکول سسٹم سخاکوٹ» while the campus facade uses «جامع مسجد یتیم خانہ دارالتقویٰ اینڈ دارالتقویٰ ایجوکیشن سسٹم سخاکوٹ». Confirm whether «اور» or «اینڈ» is preferred on the website.
2. **"Management Portal (Planned)":** Translated as **«انتظامی پورٹل (زیرِ تیاری)»** ("under development/preparation"). Confirm if «مجوزہ» ("proposed/planned") is preferred.
3. **"Computer Lab" / "Digital Learning":** Kept as familiar Pakistani Urdu terms **«کمپیوٹر لیب»** and **«ڈیجیٹل تعلیم»** for clarity among ordinary Pakistani parents and donors.
4. **Western vs. Urdu-Indic Numerals:** Used standard Pakistani digital numerals (`60`, `8`, `2024`, `0318 9930095`) for clarity across web browsers and mobile devices, rather than Urdu-Indic glyphs (`۶۰`, `۸`, `۲۰۲۴`).

---

## 8. Tests Performed

- **Automated Key Parity & Reference Check:** Verified all **534 flattened keys** across `en.json` and `ur.json` — `0` missing keys, `0` extra keys, `0` empty values, `0` interpolation placeholder mismatches, and `0` unresolved `t(...)` keys across `frontend/src/`.
- **Linter (`npm run lint` / `oxlint`):** `0` errors, `0` warnings across all 21 JavaScript/JSX files.
- **Production Build (`npm run build` / `vite build`):** Built cleanly with zero bundle or CSS errors.
- **Limitation / Manual Browser Check:** Automated headless Chrome inspection via Chrome DevTools could not connect on this host (`DevToolsActivePort` not active), so live interactive visual verification in a real browser at `375px`, `768px`, and `1440px` (switching `English → اردو → English` and verifying refresh persistence) should be reviewed by the user on the local dev server before committing and deploying.
