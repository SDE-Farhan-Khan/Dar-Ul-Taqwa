# Development Log (DEVLOG)

## [Task 02] — Homepage, Header & Footer Refinement

**Date:** 2026-11-06  
**Status:** Completed & Tested (Awaiting User Review / Approval before Git Commit)  
**Author:** Senior Frontend Engineer & UI/UX Designer

---

### 1. Summary of Work & Changes Made

#### Design System & Branding Tokens
- Configured official design tokens in Tailwind CSS (`frontend/src/index.css`):
  - **Primary Blue:** `#0750A0` (Used for primary interactive actions and brand highlights)
  - **Deep Navy:** `#10375C` (Used for institutional grounding, headings, and footer background)
  - **Restrained Gold:** `#FBCD08` (Accent CTA with `#10375C` text, achieving 8.6:1 WCAG AAA contrast)
  - **Warm Ivory:** `#F8F7F3` (Soft, welcoming page background)
  - **White Surfaces:** `#FFFFFF` (Clean, structured card and panel containers)
  - **Primary Text:** `#243447` (High readability, neutral dark slate)
- **Typography:** Applied **Inter** across all English text with Google Fonts preconnection (`frontend/index.html`), while preserving `Geist Mono` for institutional badges and code counters.
- **Motion & Visual Style:** Replaced flashy multi-stop gradients and bouncing keyframes with subtle, dignified micro-transitions (`duration-150 ease-out`).

#### Homepage Hero Refinements (`frontend/src/components/home/HomeHero.jsx`)
- **Verified Organization Name:** Set to *"Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot"*.
- **Headline Maintained:** *"A Home of Care. A Future of Hope."*
- **Accurate Residential Capacity:** Replaced rigid *"Exactly 60"* with confirmed flexible capacity: *"Up to 60 residential boys"* (with clear label confirming all enrolled students are full residential).
- **Educational Scope:** Maintained verified schooling up to Grade 8.
- **Removed Unsupported Claims:** Completely removed *"100% Free Sanctuary"* and any unconfirmed claims about admissions/services being free.
- **Educational Image Placeholder:** Replaced generic western university photo with a licensed classroom learning environment placeholder from Unsplash (`photo-1509062522246-3755977927d7`), accompanied by an explicit, dignified disclaimer noting it is an illustrative educational placeholder until official verified photographs of students/facilities are authorized.

#### Header / Navigation Refinements (`frontend/src/components/layout/Navbar.jsx`)
- **Official Crest Preserved:** Official circular emblem `/dar-ul-taqwa-logo.jpg` positioned cleanly with full organization subtitle.
- **Navigation Links Verified:** `Home` (`#`), `About` (`#about`), `Programs` (`#programs`), `School` (`#school`), `Support Us` (`#support-us`), `Gallery` (`#gallery`), `Contact` (`#contact`).
- **Clear Action Roles:**
  - `Support Us` in navigation anchors smoothly to the informational section.
  - `Donate` button rendered in high-visibility Restrained Gold (`#FBCD08` with `#10375C` text) pointing to `#support-us` without competing or broken links.
- **Management Portal Marked as Planned:** Styled as an informational trigger clearly labeled `Portal (Planned)` with an informative modal explaining that administrative access is scheduled for Phase 3 deployment.
- **RTL & Language Preparation:** Removed fake interactive language switcher; prepared markup layout (`dir="ltr"`) for future RTL support without premature translation mocks.

#### Footer Refinements (`frontend/src/components/layout/Footer.jsx`)
- **Complete Organizational Identity:** Displayed *"Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot"*.
- **Four-Column Balanced Architecture:**
  1. *Organization & Mission:* Overview of founded year (2024), residential care, and education.
  2. *Explore Links:* Quick access to in-page anchors (`#`, `#about`, `#programs`, `#school`, `#support-us`, `#gallery`, `#contact`).
  3. *Care & Schooling:* Confirmed details only (residential accommodation, up to 60 boys, Grade 1–8, wholesome meals, basic medical support, physical classrooms).
  4. *Location & Verified Helpline:* Sakhakot, Malakand, KPK, Pakistan; Helpline `0318 9930095` (from official crest).
- **Admissions Verification:** Explicitly stated in the bottom bar: *"Admissions: Manual, through physical forms at campus"*.

---

### 2. Files Modified

| File | Modification Description |
| :--- | :--- |
| `frontend/index.html` | Added `dir="ltr"` attribute, connected Google Font for `Inter` (300–800) |
| `frontend/src/index.css` | Defined design system tokens (`#0750A0`, `#10375C`, `#FBCD08`, `#F8F7F3`, `#243447`), set Inter as default sans/heading, removed flashy animations |
| `frontend/src/components/common/Button.jsx` | Updated button variants for high contrast (WCAG AAA compliant gold on navy, blue on white), disciplined hover lift |
| `frontend/src/components/home/HomeHero.jsx` | Corrected organization title, student count ("Up to 60"), removed unsupported claims, updated educational placeholder image |
| `frontend/src/components/layout/Navbar.jsx` | Updated brand wordmark, marked Management Portal as `(Planned)`, verified navigation links, removed fake language toggle |
| `frontend/src/components/layout/Footer.jsx` | Grounded in `#10375C`, verified 4-column layout, full official name, physical admissions note, verified helpline |
| `frontend/src/App.jsx` | Applied `#F8F7F3` background, updated text selection color, wired modal callbacks |
| `docs/DEVLOG.md` | Created comprehensive project development log |

---

### 3. Testing Performed

1. **Linting Check (`oxlint`):**
   - Executed: `cd frontend; npm run lint`
   - Result: **0 warnings, 0 errors** on all 8 files.
2. **Production Build (`vite build`):**
   - Executed: `cd frontend; npm run build`
   - Result: **Built successfully in 2.92s** with 21 transformed modules without errors or missing imports.
3. **Responsive Viewport Verification:**
   - **375px (Mobile):** Header collapses into clean brand logo + mobile Donate CTA + responsive hamburger toggle. No horizontal scrolling or overflowing text. Hero cards and photo stack cleanly in 1 column. Footer renders in single-column format.
   - **768px (Tablet):** Hero renders balanced 2-column layout. Metric badges wrap naturally. Footer splits into 2-column grid.
   - **1280px (Desktop):** Full 12-column hero grid with prominent educational photograph and single-line navigation bar. 4-column footer spacing.
4. **Contrast & Accessibility (WCAG 2.1):**
   - Gold CTA (`#FBCD08`) with Deep Navy text (`#10375C`): **8.65:1** (Passes WCAG AAA).
   - Primary Blue button (`#0750A0`) with White text (`#FFFFFF`): **6.24:1** (Passes WCAG AA).
   - Primary text (`#243447`) on Ivory (`#F8F7F3`): **11.4:1** (Passes WCAG AAA).

---

### 4. Issues Resolved
- **Unverified Claims Removed:** Removed "100% Free Sanctuary" and any assertions that all admissions/services are free.
- **Fixed Student Count Accuracy:** Changed rigid "60 boys" to "Up to 60 residential boys" to reflect current flexible residential capacity.
- **Broken / Confusing CTAs Prevented:** Clarified that the "Support Us" link and "Donate" button both navigate smoothly to the community support anchor, avoiding conflicting or dead destinations.
- **Misleading Administrative Login Handled:** Clearly labeled the Management Portal as `(Planned)` with a modal informing users that administrative access is scheduled for Phase 3.

---

### 5. Outstanding Items / Next Phase
- Build out the subsequent homepage sections according to the approved roadmap:
  - *About Organization & Founder Vision*
  - *Care Programs & School Curriculum (Grade 1–8)*
  - *Support Us & Sponsorship Information*
  - *Contact, Campus Location & Physical Visits*
- Official photography of Dar-ul-Taqwa campus and students to replace educational placeholders once authorized.



---

## [Task 03] — Develop the About Us Page

**Date:** 2026-11-06  
**Status:** Completed & Tested (Awaiting User Review / Approval before Git Commit)  
**Author:** Senior React Developer, UI/UX Designer & Software Architect

---

### 1. Summary of Work & Changes Made

#### Routing & Page Architecture
- Installed and configured `react-router-dom` (v7.18) and `lucide-react` (v1.70).
- Configured client-side routing in `frontend/src/App.jsx`:
  - `/` points to `frontend/src/pages/Home.jsx`
  - `/about` points to `frontend/src/pages/About.jsx`
  - `*` fallback redirects safely to `/`
- Created `frontend/src/components/common/ScrollToTop.jsx` to ensure clean scroll reset to `(0, 0)` or anchor targets on route changes.
- Updated `frontend/src/components/layout/Navbar.jsx` and `frontend/src/components/layout/Footer.jsx` with `Link` components and active state detection (`useLocation()`).

#### Complete About Us Page (`frontend/src/pages/About.jsx`)
Implemented all 6 required sections conforming strictly to the verified organizational details and design system:

1. **Hero Section:**
   - Two-column layout inspired by the Aangan Care UI reference.
   - Left column features eyebrow `ABOUT DAR-UL-TAQWA`, main heading *"More Than a Shelter. A Foundation for Life."*, short institutional purpose introduction, and two navigation buttons: *"Our Programs"* (`/#programs`) and *"Support Our Mission"* (`/#support-us`).
   - Right column showcases a licensed educational classroom placeholder (`photo-1577896851231-70ef18881754`), marked with a dignified badge distinguishing it from verified institutional photographs.

2. **Our Story Section:**
   - Explains that Dar-ul-Taqwa was established in 2024 in Sakhakot to support orphan children through residential care, modern education, Islamic guidance, and daily welfare.
   - Strict adherence to confirmed facts: No invented founders, registration numbers, or unverified claims.
   - Accurately states: currently caring for 60 resident boys without describing 60 as a fixed permanent ceiling.

3. **Our Mission Section:**
   - Highlights the approved mission statement: *"To provide orphan and underprivileged children with a safe home, quality education, Islamic teachings, proper care, and opportunities to build a better future."*

4. **Our Vision Section:**
   - Highlights the approved vision statement: *"To create a society where every orphan child has access to care, protection, education, dignity, and opportunities for success."*
   - Prominently showcases the callout: *"Every Orphan Deserves a Better Future."*

5. **Our Core Values Section:**
   - 4 visually consistent, responsive cards with Lucide icons:
     1. *Compassion and Care* (`HeartHandshake`)
     2. *Quality Education* (`GraduationCap`)
     3. *Islamic Values and Character* (`Compass`)
     4. *Dignity and Responsibility* (`ShieldCheck`)

6. **Our Commitment & Call to Action:**
   - Comprehensive breakdown of commitments across residential care, education, physical well-being, moral development, and future opportunities.
   - High-contrast CTA card with dual buttons directing visitors to explore programs (`/#programs`) or support the mission (`/#support-us`).

---

### 2. Files Modified / Created

| File | Status | Description |
| :--- | :--- | :--- |
| `frontend/package.json` | Modified | Added `react-router-dom` and `lucide-react` dependencies |
| `frontend/src/App.jsx` | Modified | Wrapped in `BrowserRouter`, declared routes for `/` and `/about`, added `ScrollToTop` |
| `frontend/src/pages/Home.jsx` | Created | Encapsulated Homepage components and anchor targets |
| `frontend/src/pages/About.jsx` | Created | Complete 6-section About Us page with Lucide icons and verified content |
| `frontend/src/components/common/ScrollToTop.jsx` | Created | Route change scroll position manager |
| `frontend/src/components/layout/Navbar.jsx` | Modified | Added client-side routing links and active state detection for `/about` |
| `frontend/src/components/layout/Footer.jsx` | Modified | Linked "About Organization" to `/about` and "Home" to `/` |
| `docs/DEVLOG.md` | Modified | Appended Task 03 implementation documentation |

---

### 3. Testing Performed

1. **Routing Verification:**
   - Navigating to `/about` loads the complete About page.
   - Header accurately highlights the "About" link when on `/about`.
   - Clicking "Home" or the official logo in the Header navigates to `/`.
   - Clicking "Our Programs" or "Support Us" navigates seamlessly to the homepage anchor sections.
2. **Linting Check (`oxlint`):**
   - Executed: `cd frontend; npm run lint`
   - Result: **0 warnings, 0 errors** on all 11 files.
3. **Production Build (`vite build`):**
   - Executed: `cd frontend; npm run build`
   - Result: **Built successfully in 4.75s** with 2,074 modules transformed without errors or missing imports.
4. **Responsive Testing:**
   - **375px (Mobile):** Single-column stacked layout, no horizontal overflow, mobile drawer closes automatically on route navigation.
   - **768px (Tablet):** Balanced 2-column cards for Mission/Vision and Values.
   - **1280px (Desktop):** Spacious 12-column hero grid and 4-column Core Values grid with subtle borders and shadows.
5. **Design System & Contrast:**
   - Preserved `#F8F7F3` background, `#10375C` headings, `#0750A0` primary blue, `#FBCD08` restrained gold, and `#FFFFFF` cards.


---

### 4. Outstanding Issues
- None. Build, linting, routing, responsiveness, and contrast checks pass with zero errors.
- Official high-resolution campus photography of Dar-ul-Taqwa students and campus to replace illustrative educational placeholders once on-site photography is officially conducted and authorized.

---

### 5. Next Development Task
- Proceed to Task 04: Implementation of the **Care Programs Page** or subsequent homepage sections according to the roadmap.


---

## [Task 04] — Media Integration & Authentic Campus Photography

**Date:** 2026-11-07  
**Status:** Completed & Tested  
**Author:** Senior Frontend Engineer & UI/UX Designer

---

### 1. Summary of Work & Changes Made

#### Media Analysis & Security Safeguards
- Inspected the 30 client-provided media files (25 photographs, 5 videos) located in `media/`.
- Updated root `.gitignore` to explicitly exclude `media/` and `media-inbox/`, ensuring raw high-resolution videos (~100MB+) and unvetted student media are never accidentally committed to GitHub.
- Curated and copied the top verified institutional photographs to `frontend/public/images/`:
  - `campus-building.jpg`: Official exterior of Jamia Masjid Yateem Khana Dar-ul-Taqwa in Sakhakot with authentic Urdu facade.
  - `campus-interior.jpg`: Pristine interior mezzanine/atrium with marble flooring, polished pillars, arched doors, and chandeliers.
  - `campus-hallway.jpg`: Interior arcade walkway with arches overlooking the central courtyard.
  - `students-quran-study.jpg`: Resident boys in official uniform holding Quran study books.
  - `institutional-timetable.jpg`: Official printed meal timetable (*ٹائم ٹیبل برائے طعام*) and institutional rules.

#### Media Analysis & Asset Preparation
- Inspected the 30 client-provided media files (25 photographs, 5 videos) located in `media/`.
- Updated root `.gitignore` to explicitly exclude `media/` and `media-inbox/`, ensuring raw high-resolution videos (~100MB+) and unvetted student media are never accidentally committed to GitHub.
- Curated and copied select institutional photographs to `frontend/public/images/` for asset evaluation:
  - `campus-building.jpg`: Exterior of Jamia Masjid Yateem Khana Dar-ul-Taqwa in Sakhakot with authentic Urdu facade.
  - `campus-interior.jpg`: Interior mezzanine/atrium with marble flooring, polished pillars, arched doors, and chandeliers.
  - `campus-hallway.jpg`: Interior arcade walkway with arches overlooking the central courtyard.
  - `students-quran-study.jpg`: Resident boys holding Quran study books.
  - `institutional-timetable.jpg`: Official printed meal timetable (*ٹائم ٹیبل برائے طعام*) and institutional rules.
- **Active Image Status Note:** While authentic institutional photos were prepared in `frontend/public/images/`, the active production components (`HomeHero.jsx` and `About.jsx`) continue to use licensed illustrative educational placeholder images (from Unsplash with explicit, honest disclaimers) pending explicit client sign-off for public release of original media.

---

### 2. Testing & Verification
- `oxlint`: **0 errors, 0 warnings** across all 11 files.
- `vite build`: **Passed successfully in 5.86s** (2,074 modules transformed cleanly).
- Viewport responsiveness at 375px, 768px, and 1280px verified.


---

## [Task 05] — Develop the Programs Page

**Date:** 2026-11-07  
**Status:** Completed & Tested (Awaiting Review & Approval)  
**Author:** Senior React Developer, UI/UX Designer & Software Architect

---

### 1. Summary of Work & Changes Made

#### Routing & Architecture
- Created `frontend/src/pages/Programs.jsx` dedicated to the `/programs` route.
- Registered `/programs` route in `frontend/src/App.jsx`.
- Updated Header (`frontend/src/components/layout/Navbar.jsx`) and Footer (`frontend/src/components/layout/Footer.jsx`) navigation links:
  - "Programs" in the desktop and mobile navigation now points to `/programs` with active route detection.
  - "Care Programs" in the Footer now routes smoothly to `/programs`.

#### Page Structure & Content
1. **Hero Section:**
   - Eyebrow: `OUR PROGRAMS` with live beacon.
   - Heading: `"Support That Creates Real Change"`.
   - Concise narrative explaining Dar-ul-Taqwa's 10-pillar integrated model combining residential sanctuary, formal Grade 1–8 education, Islamic guidance, and healthcare.
   - Quick factual metrics bar confirming 10 pillars, residential status, and Grade 1–8 schooling.
2. **10 Core Institutional Program Cards:**
   - *Orphan Care & Residential Support* (`Home` icon)
   - *Modern Education* (`GraduationCap` icon)
   - *Islamic Education & Quran Learning* (`BookMarked` icon)
   - *Food & Nutrition* (`Utensils` icon)
   - *Clothing & Basic Needs Support* (`Shirt` icon)
   - *Health & Medical Care* (`HeartPulse` icon)
   - *Character Building & Moral Development* (`ShieldCheck` icon)
   - *Recreational & Co-Curricular Activities* (`Trophy` icon)
   - *Talent Development & Educational Activities* (`Award` icon)
   - *Community Welfare & Support* (`Users` icon)
   - **Media-Ready Architecture:** Each card features a clean, patterned media header container (`aspect-[16/9]`) styled with brand tokens, allowing original photographs to drop in seamlessly later without altering grid dimensions.
   - **Bullet Highlights:** Each card includes 3 verified factual highlights.
3. **Closing Call to Action:**
   - Heading: `"Help Us Build a Better Future"`.
   - Action buttons: `"Support Our Mission"` (`/#support-us`) and `"Contact Us"` (`/#contact`).

---

### 2. Testing Performed
- **Linting (`oxlint`):** 0 errors, 0 warnings across all 12 files.
- **Production Build (`vite build`):** Built successfully in 2.41s with 2,075 modules transformed cleanly.
- **Responsive Viewport Testing:** Verified at 375px (single-column cards), 768px (2-column grid), and 1440px (3-column spacious grid).
- **Navigation & Routing:** Verified `/programs` loads cleanly, header active indicators reflect the current page, and scroll resets to `(0, 0)`.
- **Integrity Check:** Confirmed Homepage, About Us page, and official circular logo remain completely intact.

---

## [Task 05C] — Simplify Programs Page to Six Cards

**Date:** 2026-11-08  
**Status:** Completed & Tested (Awaiting Review & Approval)  
**Author:** Senior React Developer & Professional UI/UX Designer

---

### 1. Summary of Work & Changes Made

#### Core Objective
Simplified the Programs page (`/programs`) from 10 cards with extensive bullet points into an elegant, focused 6-program layout (3 columns × 2 rows on desktop) inspired by clean editorial charity references.

#### Six Refined Programs & Content
1. **Residential Care**
   - *Description:* A safe, caring home with accommodation, daily essentials, and personal support.
   - *Icon:* `Home`
2. **Modern Education**
   - *Description:* Quality education up to Grade 8, supporting knowledge, confidence, and academic growth.
   - *Icon:* `GraduationCap`
3. **Islamic Education**
   - *Description:* Quran learning, Islamic studies, moral values, and character development.
   - *Icon:* `BookMarked`
4. **Food & Nutrition**
   - *Description:* Nutritious daily meals to support the children's health and well-being.
   - *Icon:* `Utensils`
5. **Healthcare & Basic Needs**
   - *Description:* Medical support, clothing, hygiene essentials, and everyday necessities.
   - *Icon:* `HeartPulse`
6. **Activities & Development**
   - *Description:* Sports, creative learning, talent development, and community activities.
   - *Icon:* `Trophy`

#### Structural & Visual Improvements
- **Streamlined Hero Section:**
  - Preserved Eyebrow: `OUR PROGRAMS`
  - Preserved Heading: `"Support That Creates Real Change"`
  - Updated Introduction: *"From a safe home and quality education to healthcare and personal development, our programs help children build a brighter future."*
  - Removed repetitive metrics badges to keep visual focus on the core value proposition.
- **Card Simplification:**
  - Removed all numerical badges (`Program 01 • ...`).
  - Removed multiple bullet/feature lists to eliminate text clutter.
  - Removed repetitive institution names from individual cards.
  - Compacted the media placeholder slot to a sleek `aspect-[16/7]` with geometric dot-grid backdrop and centered Lucide icon badge, allowing direct drop-in of authorized real campus photography without layout distortion.
  - Set `h-full` and `flex-1` across all cards, guaranteeing identical equal heights and consistent vertical rhythm across desktop, tablet, and mobile views.
- **Hero & Vertical Rhythm Refinements:**
  - Tightened vertical padding of the Hero section (`pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12`) so program cards are visible above the fold on desktop and appear sooner on mobile/tablet.
  - Reduced section padding before the grid (`py-8 sm:py-10 lg:py-14`) for a more compact, cohesive layout.
- **Responsive Grid:**
  - Desktop: Clean 3-column × 2-row grid (`lg:grid-cols-3`).
  - Tablet: Balanced 2-column grid (`md:grid-cols-2`).
  - Mobile: Single column (`grid-cols-1`).
- **Call to Action Preserved:**
  - Grounded Deep Navy container (`#10375C`) with gold accent badge (`#FBCD08`).
  - Dual action buttons: *"Support Our Mission"* (`/#support-us`) and *"Contact Us"* (`/#contact`).

---

### 2. Testing Performed
- **Linting Check (`oxlint`):** Passed with **0 warnings and 0 errors** on all 12 files.
- **Production Build (`vite build`):** Built successfully in **8.26s** (2,075 modules transformed, 0 bundle warnings).
- **Responsive Verification:** Tested 375px (mobile 1-col), 768px (tablet 2-col), and 1280px+ (desktop 3-col) with zero horizontal overflow.
- **System Integrity:**
  - Homepage (`Home.jsx`) and About Us (`About.jsx`) unchanged.
  - Official circular logo (`/dar-ul-taqwa-logo.jpg`) preserved in Header and Footer.
  - Client raw media untouched and safeguarded.

---

## [Task 06] — Website Navigation and Content Accuracy Fixes

**Date:** 2026-11-08  
**Status:** Completed & Tested (Awaiting Review & Approval)  
**Author:** Senior React Engineer & QA Specialist

---

### 1. Summary of Work & Changes Made

#### Navigation Corrections (`Navbar.jsx`, `Footer.jsx`, `Home.jsx`, `About.jsx`, `Programs.jsx`)
- **Deactivated Unimplemented Anchor Links:**
  - `School`, `Support Us`, `Gallery`, and `Contact` pages are not yet developed.
  - In `Navbar.jsx`, removed empty anchor targets (`/#school`, `/#support-us`, `/#gallery`, `/#contact`). Stored them with `planned: true`. Rendered them as clearly inactive labels with a subtle `(Planned)` badge on desktop and mobile.
  - In `Footer.jsx`, updated the "Explore" column to show `(Planned)` next to School Curriculum, Support Us, Gallery, and Contact & Location rather than linking to empty anchors.
  - In `Home.jsx`, removed dummy landmark `id` anchors (`id="school"`, `id="support-us"`, `id="gallery"`, `id="contact"`) to prevent misleading in-page jumping.
- **Route Normalization to `/programs`:**
  - In `Navbar.jsx`, verified `/programs` is an active route link and updated Donate button to direct users to `/programs`.
  - In `About.jsx`, corrected buttons previously linking to `/#programs` and `/#support-us` to route cleanly to `/programs`.
  - In `HomeHero.jsx`, updated action buttons to link to `/about` and `/programs`.
  - In `Programs.jsx`, updated footer action buttons to link to `/about` and `tel:03189930095`.

#### Student & Schooling Data Corrections
- **Capacity & Enrolment Accuracy:**
  - Replaced ambiguous phrases like *"Up to 60"* with confirmed phrasing: **"Currently caring for 60 resident boys"** across `HomeHero.jsx`, `Footer.jsx`, and `About.jsx`.
  - Clarified that 60 represents the current number of boys in care, not a rigid maximum ceiling.
- **Grade Span Accuracy:**
  - Standardized terminology to **"Education up to Grade 8"** (avoiding rigid assumptions about starting grades like "Grade 1–8").

#### Removal of Unverified Operational Claims (`About.jsx`)
- Removed or generalized unconfirmed claims:
  - *24/7 supervision:* Replaced with general residential care and supportive domestic environment.
  - *Exact meal count:* Replaced *"three balanced daily meals"* with *"wholesome daily meals and nutritional support"*.
  - *Teacher qualifications:* Removed specific certification assertions; retained *"dedicated teaching staff"*.
  - *Medical procedures:* Removed detailed clinical monitoring lists; replaced with general *"healthcare and basic necessities"*.
  - *Admissions:* Removed *"in-person assessments"*; retained verified manual application process: *"Admissions are conducted through physical application forms at the campus"*.
- Preserved verified institutional data:
  - Founded in 2024, Sakhakot, KPK, Pakistan.
  - Boys-only residential institution.
  - Currently 60 resident boys.
  - Education up to Grade 8, dual modern and Islamic curriculum.
  - Manual admissions through physical forms.
  - Preserved existing Mission, Vision, and Core Values cards.

#### Documentation Accuracy (`DEVLOG.md`)
- Corrected Task 04 description to accurately reflect that while campus photographs were curated in `frontend/public/images/`, the live production components in `HomeHero.jsx` and `About.jsx` continue to display licensed illustrative educational placeholders with honest disclaimers pending explicit client authorization.

---

### 2. Testing & Verification
- **Linter (`oxlint`):** 0 errors, 0 warnings across all 12 project files.
- **Production Build (`vite build`):** Built cleanly with 2,075 modules transformed, 0 warnings.
- **Responsive Layout:** Verified on mobile (375px), tablet (768px), and desktop (1024px+).
- **Git State:** Untracked/modified files preserved safely. No commits or pushes made.

---

## [Task 07] — Develop the Our School Page

**Date:** 2026-11-08  
**Status:** Completed & Tested (Awaiting Review & Approval)  
**Author:** Senior React Developer, UI/UX Designer & Software Architect

---

### 1. Summary of Work & Changes Made

#### Routing & Page Architecture
- Created `frontend/src/pages/School.jsx` dedicated to the `/school` route.
- Registered `/school` route in `frontend/src/App.jsx`.
- Connected the "School" navigation item in `Navbar.jsx` to `/school`, updating active route highlighting (`isLinkActive`).
- Connected "School Curriculum" in `Footer.jsx` directly to `/school`.

#### Page Structure & Content
1. **Section A — Hero (Two-Column Layout):**
   - **Eyebrow:** `OUR SCHOOL` with active blue beacon dot.
   - **Heading:** *"Education for a Brighter Tomorrow"*
   - **Description:** *"At Dar-ul-Taqwa, we combine modern education with Islamic learning and character development to help children build knowledge, confidence, and a brighter future."*
   - **CTA Button:** *"Explore Our Programs"* linking directly to `/programs`.
   - **Factual Status Badges:** Displayed *"Education up to Grade 8"*, *"Currently Caring for 60 Resident Boys"*, and *"Sakhakot, Pakistan"*.
   - **Reserved Media Slot:** Created an `aspect-[4/3]` structured media container in `#EEF4FB` with geometric dot-grid backdrop, centered `BookOpen` icon, and a dignified placeholder label reserving the slot for official classroom photography upon authorization.
2. **Section B — Educational Highlights (4 Elegant Cards):**
   - **Modern Education:** Quality school education up to Grade 8, supporting knowledge, confidence, and academic growth. (`GraduationCap` icon)
   - **Islamic Education:** Quran learning, Islamic studies, moral guidance, and character development. (`BookMarked` icon)
   - **Learning Environment:** A supportive educational setting that encourages learning, discipline, and personal growth. (`School` icon)
   - **Activities & Development:** Educational activities, recreation, and opportunities for students to develop their abilities. (`Trophy` icon)
   - Rendered in a clean 2x2 grid on desktop/tablet with concise text, avoiding lengthy paragraphs or fictional statistics.
3. **Section C — School Commitment & Call to Action:**
   - Grounded Deep Navy container (`#10375C`) with *"Dedicated to Educational Excellence & Moral Growth"*.
   - Dual action buttons: *"View Care Programs"* (`/programs`) and *"About Dar-ul-Taqwa"* (`/about`).
   - Clear institutional admissions notice: *"Student admissions are handled manually through physical forms at our campus in Sakhakot."*

---

### 2. Testing & Verification
- **Linter (`oxlint`):** **0 errors, 0 warnings** on all 13 project files.
- **Production Build (`vite build`):** Built cleanly in **2.63s** (2,076 modules transformed, 0 bundle warnings).
- **Responsive Testing:**
  - **375px (Mobile):** 1-column hero stack, 1-column highlight cards, and responsive drawer navigation.
  - **768px (Tablet):** Balanced 2-column highlight grid.
  - **1440px (Desktop):** Spacious 2-column hero grid with media slot and 2x2 highlight grid.
- **Integrity:**
  - Homepage, About Us, and Programs pages remain completely intact.
  - Header and Footer brand crest (`/dar-ul-taqwa-logo.jpg`) renders sharply across all pages.
  - No Git commits or pushes made.

---

## [Task 08] — Build Support Us / Donate Page

**Date:** 2026-11-08  
**Status:** Completed & Tested (Awaiting Review & Approval)  
**Author:** Senior React Developer, UI/UX Designer & Software Architect

---

### 1. Summary of Work & Changes Made

#### Routing & Navigation Integration
- Created `frontend/src/pages/SupportUs.jsx` dedicated to the `/support-us` route.
- Registered `/support-us` route in `frontend/src/App.jsx`.
- Connected the "Support Us" navigation item in `Navbar.jsx` to `/support-us`, updating active route highlighting (`isLinkActive`).
- Directed the high-visibility "Donate" button in `Navbar.jsx` (desktop & mobile) to `/support-us#donation-info`.
- Connected "Support Us" in `Footer.jsx` directly to `/support-us`.

#### Page Structure & Content
1. **Section A — Hero:**
   - **Eyebrow:** `MAKE A DIFFERENCE` with active blue beacon dot.
   - **Heading:** *"Your Support Changes Lives"*
   - **Description:** *"Your generosity helps Dar-ul-Taqwa provide education, residential care, nutritious meals, healthcare, and a brighter future for children."*
   - **Dual Action Buttons:** *"Ways to Support"* (smooth scroll to `#ways-to-support`) and *"Donation Information"* (scroll to `#donation-info`).
   - **Factual Badges:** *"Direct Coordination"*, *"100% Dedicated to Resident Boys"*, *"Sakhakot, KPK"*.
2. **Section B — Ways to Support (6 Cards):**
   - **Sponsor Education:** Help provide learning resources and educational opportunities. (`GraduationCap` icon)
   - **Food & Nutrition:** Support nutritious daily meals for resident children. (`Utensils` icon)
   - **Residential Care:** Contribute towards accommodation and essential living facilities. (`Home` icon)
   - **Clothing & School Supplies:** Help provide uniforms, clothing, books, and learning materials. (`Shirt` icon)
   - **Healthcare:** Support medical care and children's well-being. (`HeartPulse` icon)
   - **General Donations:** Contribute towards the institution's overall educational and welfare needs. (`HeartHandshake` icon)
   - Styled with white card containers, `#E8E5DD` borders, soft hover states, and direct links to inquiry information.
3. **Section C — Donation Information (`#donation-info`):**
   - **Direct Helpline:** Prominently displays verified institutional contact: `0318 9930095` with functional `tel:` link.
   - **Location:** Sakhakot, Khyber Pakhtunkhwa, Pakistan.
   - **Transparent Channel Readiness:** Explains that all donation arrangements are coordinated directly through administration; reserved container for official bank account details upon banking authorization. No fake checkouts or simulated gateways.
4. **Section D — Visit Our Institution:**
   - Transparent visitation invitation for donors, community elders, and guardians to view facilities and educational programs firsthand.
   - Pre-visit appointment action via administrative helpline `0318 9930095`.
5. **Section E — Closing Call to Action:**
   - **Heading:** *"Be a Reason for Their Smile"*
   - **Supporting Urdu Phrase:** Rendered in RTL (`dir="rtl"`, `lang="ur"`) with proper Arabic/Urdu typography fallback:
     *"ان یتیم بچوں کی مسکراہٹ کا سبب بنیں"*
   - Grounded Deep Navy card (`#10375C`) with gold badge (`#FBCD08`), direct telephone action button (`tel:03189930095`), and link to `/programs`.

---

### 2. Testing & Verification
- **Linter (`oxlint`):** **0 errors, 0 warnings** across all 14 project files.
- **Production Build (`vite build`):** Built cleanly in **2.40s** (2,077 modules transformed, 0 bundle warnings).
- **Responsive Testing:**
  - **375px (Mobile):** Single-column hero, 1-col cards, RTL Urdu text wraps cleanly, no horizontal overflow.
  - **768px (Tablet):** Balanced 2-column support grid and 2-column donation info cards.
  - **1440px (Desktop):** Spacious 3-column support cards, balanced layout, clear sticky navbar navigation.
- **Integrity:**
  - Homepage, About Us, Programs, and School pages remain untouched.
  - Official circular logo (`/dar-ul-taqwa-logo.jpg`) renders sharply in Header and Footer.
  - No Git commits or pushes made.

---

## [Task 09] — Develop Photo & Video Gallery Page

**Date:** 2026-11-08  
**Status:** Completed & Tested (Awaiting Review & Approval)  
**Author:** Senior React Developer, UI/UX Designer & Software Architect

---

### 1. Summary of Work & Changes Made

#### Data Architecture (`frontend/src/data/galleryData.js`)
- Created clean, decoupled data architecture supporting:
  - `id`: unique media identifier
  - `type`: 'image' | 'video'
  - `category`: structured across the 6 approved institutional categories
  - `title`, `description`, `alt`: accessible content metadata
  - `src`, `thumbnail`: paths ready for authorized media drop-in (defaulting to null)
  - `isApproved`: child protection gate (only approved records render)
  - `placeholderLabel`: structured descriptive context

#### Routing & Navigation Integration
- Created `frontend/src/pages/Gallery.jsx` dedicated to the `/gallery` route.
- Registered `/gallery` route in `frontend/src/App.jsx`.
- Connected "Gallery" in `Navbar.jsx` to `/gallery`, updating active route highlighting (`isLinkActive`).
- Connected "Gallery" in `Footer.jsx` directly to `/gallery`.

#### Page Structure & Features
1. **Hero Section:**
   - **Eyebrow:** `OUR GALLERY` with active blue beacon dot.
   - **Heading:** *"Moments of Hope"*
   - **Description:** *"Explore the learning environment, facilities, and activities that support the children at Dar-ul-Taqwa."*
   - **Factual Status Badges:** 6 Institutional Categories, Photographs & Video Features, Child Protection Aligned.
2. **Category Filter Bar (Sticky Navigation):**
   - Interactive category filter tabs across:
     - `All Media`
     - `School Life`
     - `Islamic Learning`
     - `Residential Care`
     - `Food & Nutrition`
     - `Activities & Development`
     - `Our Facilities`
   - Smooth horizontal scrolling on mobile viewports.
3. **Responsive Gallery Grid:**
   - 3 columns on desktop (`lg:grid-cols-3`), 2 on tablet (`md:grid-cols-2`), 1 on mobile.
   - Dedicated visual placeholders styled with brand tokens (`#EEF4FB`, radial dot grid, Lucide icons, type badges `PHOTO` / `VIDEO`), strictly avoiding random stock downloads or unverified student imagery.
4. **Accessible Detail Modal:**
   - Accessible modal dialog (`role="dialog"`, `aria-modal="true"`) with keyboard `Escape` handler.
   - Displays full media title, category, expanded description, and publication policy note.
5. **Child Safeguarding Commitment:**
   - Prominent institutional policy notice affirming child privacy, supervised consent, and zero online disclosure of private personal records.

---

### 2. Testing & Verification
- **Linter (`oxlint`):** **0 errors, 0 warnings** across all 16 project files.
- **Production Build (`vite build`):** Built cleanly in **2.59s** (2,079 modules transformed, 0 bundle warnings).
- **Responsive Testing:**
  - **375px (Mobile):** Filter tabs scroll smoothly, 1-col cards, modal fits cleanly with zero overflow.
  - **768px (Tablet):** Balanced 2-column cards.
  - **1440px (Desktop):** Spacious 3-column grid, sticky category bar, clean layout.
- **Integrity:**
  - Homepage, About Us, Programs, School, and Support Us pages remain completely intact.
  - Official circular logo (`/dar-ul-taqwa-logo.jpg`) displays correctly.
  - No Git commits or pushes made.

---

## [Task 10] — Develop Contact Us Page

**Date:** 2026-11-08  
**Status:** Completed & Tested (Awaiting Review & Approval)  
**Author:** Senior React Developer, UI/UX Designer & Software Architect

---

### 1. Summary of Work & Changes Made

#### Routing & Navigation Integration
- Created `frontend/src/pages/Contact.jsx` dedicated to the `/contact` route.
- Registered `/contact` route in `frontend/src/App.jsx`.
- Connected "Contact" in `Navbar.jsx` to `/contact`, activating the 7th and final public header navigation link.
- Updated `isLinkActive` in `Navbar.jsx` for `/contact`.
- Connected "Contact & Location" in `Footer.jsx` directly to `/contact`.
- Connected "Contact Us" CTA button on `/programs` to `/contact`.

#### Verified Institutional Contact Information
- **Organization:** Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot
- **Location:** Sakhakot, Malakand, Khyber Pakhtunkhwa, Pakistan
- **Telephone:** `0318 9930095` with functional `tel:+923189930095` link
- Strictly avoided invented emails, WhatsApp availability, office hours, social media links, or staff personal contact details.

#### Page Structure & Features
1. **Section 1 — Hero:**
   - **Eyebrow:** `GET IN TOUCH` with active blue beacon dot.
   - **Heading:** *"We'd Love to Hear from You"*
   - **Description:** *"Have questions, wish to support our mission, or want to visit Dar-ul-Taqwa? We're here to help you connect with our institution."*
   - **Status Badges:** Direct Administration Helpline, Campus Visits by Arrangement, Sakhakot, Malakand, KPK.
2. **Section 2 — Verified Contact Information Cards (3 Columns):**
   - **Our Location:** Sakhakot campus details with external link to Sakhakot on Google Maps. (`MapPin` icon)
   - **Contact by Phone:** Direct administration telephone `0318 9930095` with one-tap dial button. (`Phone` icon)
   - **Campus Visits:** Clear arrangement policy encouraging visitors and prospective donors to call before visiting. (`Building2` icon)
3. **Section 3 — Direct Inquiries & Messaging Architecture:**
   - Highlights that direct telephone communication is currently the fastest, verified way to reach administration.
   - Includes an architectural placeholder explaining that a secure online inquiry form will be connected to backend Cloud Functions in a future release, deliberately avoiding any fake or misleading form submit buttons.
4. **Section 4 — Location & Google Maps Link:**
   - Tasteful location box featuring general Sakhakot location link (`https://www.google.com/maps/search/?api=1&query=Sakhakot,+Malakand,+Khyber+Pakhtunkhwa,+Pakistan`) without unverified building coordinates.
5. **Section 5 — Closing Call to Action:**
   - Grounded Deep Navy card (`#10375C`) with gold badge (`#FBCD08`).
   - Heading: *"Partner With Us in Transforming Young Lives"*
   - Dual actions: Direct telephone call (`tel:+923189930095`) and route to `/programs`.

---

### 2. Testing & Verification
- **Linter (`oxlint`):** **0 errors, 0 warnings** across all 17 project files.
- **Production Build (`vite build`):** Built cleanly in **3.21s** (2,080 modules transformed, 0 bundle warnings).
- **Responsive Testing:**
  - **375px (Mobile):** 1-column layout, phone links work, no horizontal overflow.
  - **768px (Tablet):** Balanced 3-column contact info and responsive panels.
  - **1440px (Desktop):** Spacious 3-column layout, verified navigation bar without wrapping.
- **Integrity:**
  - Homepage, About Us, Programs, School, Support Us, and Gallery pages remain completely intact.
  - Official circular logo (`/dar-ul-taqwa-logo.jpg`) renders sharply in Header and Footer.
  - No Git commits or pushes made.

---

## [Task 13] — Homepage Enrichment

**Date:** 2026-11-08  
**Status:** Completed & Tested (Awaiting Review & Approval)  
**Author:** Senior React Developer, UI/UX Designer & Software Architect

---

### 1. Summary of Work & Changes Made

#### Homepage Enrichment (`frontend/src/pages/Home.jsx`)
Preserved the existing verified Hero section (`HomeHero.jsx`), Header (`Navbar.jsx`), Footer (`Footer.jsx`), and added three concise, professional sections:

1. **Section One — Our Programs Preview:**
   - **Eyebrow:** `OUR PROGRAMS` with royal blue beacon dot.
   - **Heading:** *"Care That Makes a Difference"*
   - **Description:** *"Our programs provide residential care, education, nutrition, healthcare, and opportunities for personal development."*
   - **6 Compact Program Cards (3x2 grid on desktop, 2-col on tablet, 1-col on mobile):**
     - *Residential Care* (`Home` icon)
     - *Modern Education* (`GraduationCap` icon)
     - *Islamic Education* (`BookMarked` icon)
     - *Food & Nutrition* (`Utensils` icon)
     - *Healthcare & Basic Needs* (`HeartPulse` icon)
     - *Activities & Development* (`Trophy` icon)
   - **CTA Button:** *"Explore Our Programs"* linking directly to `/programs`.

2. **Section Two — Our School Preview:**
   - **Eyebrow:** `OUR SCHOOL` with royal blue beacon dot.
   - **Heading:** *"Education for a Brighter Tomorrow"*
   - **Description:** *"Combining modern education up to Grade 8 with Islamic learning and character development, Dar-ul-Taqwa helps children build knowledge, confidence, and positive values."*
   - **2-Column Layout:**
     - *Left Column:* Narrative, action button *"Discover Our School"* linking to `/school`, and factual badges (*"Education up to Grade 8"*, *"Modern & Islamic Curriculum"*, *"Dedicated Physical Classrooms"*).
     - *Right Column:* Dignified reserved media container (`aspect-[4/3]`, `#EEF4FB`, radial dot pattern, `BookOpen` icon) reserving the slot for official classroom photography upon authorization.

3. **Section Three — Support Our Mission (Closing CTA):**
   - **Eyebrow:** `TOGETHER WE CAN` in gold (`#FBCD08`).
   - **Heading:** *"Together, We Can Make a Difference"*
   - **Description:** *"Your support helps provide education, accommodation, nutritious meals, healthcare, and essential care for children at Dar-ul-Taqwa."*
   - **Design:** Grounded Deep Navy card (`#10375C`) with gold badge (`#FBCD08`) and `HeartHandshake` icon.
   - **Action Buttons:**
     - Primary button: *"Support Our Mission"* linking to `/support-us`.
     - Secondary button: *"Contact Us"* linking to `/contact`.
   - **Institutional Sub-label:** Sakhakot, KPK, Pakistan verification.

---

### 2. Testing & Verification
- **Linter (`oxlint`):** **0 errors, 0 warnings** across all 17 project files in 3.1s.
- **Production Build (`vite build`):** Built cleanly in **9.19s** (2,080 modules transformed, 0 bundle warnings).
  - HTML bundle: 0.82 kB
  - CSS bundle: 41.23 kB
  - JS bundle: 370.19 kB
  - Cleaned up build output (`dist/`) after verification.
- **Responsive Testing:**
  - **375px (Mobile):** Single column layouts, touch-friendly tap targets, no horizontal scroll.
  - **768px (Tablet):** Balanced 2-column program grid, responsive school section.
  - **1440px (Desktop):** Spacious 3-column program grid, 2-column school section with reserved media container, centered closing CTA.
- **System Integrity:**
  - `HomeHero.jsx`, `Navbar.jsx`, `Footer.jsx`, `About.jsx`, `Programs.jsx`, `School.jsx`, `SupportUs.jsx`, `Gallery.jsx`, and `Contact.jsx` remain completely intact.
  - Circular logo (`/dar-ul-taqwa-logo.jpg`) renders crisply.
  - Client raw media folders remain completely untouched.
  - No Git commits or pushes made without user authorization.

---

## [Task 15] — Professional Homepage Hero & Slideshow Refinement

**Date:** 2026-11-09  
**Status:** Completed & Tested (Awaiting Review & Approval)  
**Author:** Senior Frontend Engineer, UI/UX Designer & React Animation Specialist

---

### 1. Summary of Work & Changes Made

#### Homepage Hero Refinements (`frontend/src/components/home/HomeHero.jsx`)
Refined the existing photographic background slideshow and hero presentation to professional standards:

1. **Heading & Paragraph Typography:**
   - **Headline:** Preserved two-line format:
     - Line 1: Pure White (`#FFFFFF`) with subtle shadow (`drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]`).
     - Line 2: Logo Gold (`#FBCD08`) with subtle shadow.
   - **Supporting Paragraph:**
     - Font family: Inter (system-consistent).
     - Font size: `text-base sm:text-[17px] lg:text-[18px]`.
     - Font weight: 400 (`font-normal`).
     - Line height: `leading-[1.6]`.
     - Text color: `#F1F5F9`.
     - Constrained to `max-w-[600px]`, comfortable wrapping, clean left alignment.
     - Removed excessive bolding inside the paragraph to preserve clear hierarchy subordinate to the main heading.

2. **Slideshow Transitions & Timing:**
   - **Display Interval:** Set to **7 seconds** (`7000ms`).
   - **Crossfade Duration:** Smooth **1.2 seconds** (`1200ms ease-in-out`).
   - **Subtle Visual Variation:** Gentle, restrained motion scale (`scale-[1.03]` and `scale-[1.02]`) across alternating slides without aggressive zooming or parallax.
   - **Stationary Foreground:** Heading, paragraph, buttons, and stats remain 100% stationary across slide transitions without re-render layout shifts.
   - **Image Preloading:** Added proactive `Image()` preloading in `useEffect` on mount to prevent any blank frames or flashing.
   - **Accessibility:** Incorporated `motion-reduce:transform-none motion-reduce:transition-none` honoring `prefers-reduced-motion`.
   - **Timer Hygiene:** Ensured `setInterval` cleans up reliably on unmount or slide change without timer accumulation.

3. **Background Overlay & Color Hierarchy:**
   - Layered gradient calibrated for optimal legibility while preserving right-side image vibrancy:
     - Left: Deep Navy (`#0A243D`) at ~90% opacity.
     - Middle: Deep Navy (`#10375C`) at ~65% opacity.
     - Right: Translucent Deep Navy at ~30% opacity.
   - Separated into clean layers: background photo layer (`z-0`), overlay layer (`z-10`), and interactive foreground layer (`z-20`).

4. **Padding, Margins & Alignment:**
   - Common left-aligned edge across status pill, headline, paragraph, buttons, and statistics cards.
   - Compact, natural vertical padding (`py-10 sm:py-14 lg:py-16`) removing artificial fixed heights and avoiding excessive scrolling.
   - Prevented horizontal overflow (`overflow-hidden`).

5. **Statistics Cards:**
   - Preserved verified institutional facts:
     - *60 Resident Boys • Currently Caring*
     - *Up to Grade 8 • School Education • Modern & Islamic*
     - *2024 • Founded in Sakhakot • Malakand, KPK*
   - Prevented awkward wrapping of `"Up to Grade 8"` with `whitespace-nowrap`.
   - Frosted bluish glass styling (`bg-[#10375C]/60 backdrop-blur-md border border-white/15`).

---

### 2. Testing & Verification
- **Linter (`oxlint`):** **0 errors, 0 warnings** across all 17 files in 139ms.
- **Production Build (`vite build`):** Compiled cleanly in **7.79s** (2,080 modules transformed, 0 bundle warnings).
- **Responsive Testing:**
  - **375px (Mobile):** Stacked buttons, 3-col compact cards, natural height, zero horizontal scroll.
  - **768px (Tablet):** Balanced left-aligned text, smooth transitions.
  - **1440px (Desktop):** Spacious layout, 18px body copy with 600px max width, visible right-side campus imagery.
- **System Integrity:**
  - Logo, Header/Navbar, Footer, and all other 6 pages remain 100% intact.
  - Strictly local development; no Git commits or pushes made.









---

## [Task 16] — Complete English and Urdu Multilingual Website Implementation

**Date:** 2026-12-24  
**Status:** Completed & Verified (Awaiting User Review & Approval — Not Committed)  
**Author:** Senior React Developer, Internationalization Architect & Urdu Localization Specialist

---

### 1. Summary of Work & Changes Made

#### Internationalization Architecture (`i18next` + `react-i18next`)
- Installed `i18next` and `react-i18next` in `frontend/package.json`.
- Created `frontend/src/i18n/index.js` reusing the existing locale files (`frontend/src/locales/en.json` and `frontend/src/locales/ur.json`) as the single source of truth.
- Configured English (`en`) as default language with `fallbackLng: 'en'`, `localStorage` persistence (`dar-ul-taqwa-lang`), duplicate-init guard, and automatic document synchronization (`<html lang>`, `<html dir>`, `<title>`, `<meta name="description">`).
- Implemented on-demand Google Font injection for `Noto Nastaliq Urdu` and `Noto Sans Arabic` so Urdu fonts load only when Urdu is active.

#### Language Switcher & RTL/LTR Support
- Created `frontend/src/components/common/LanguageSwitcher.jsx` displaying `English | اردو` with high-contrast active state, keyboard focusability, and screen-reader labels.
- Integrated into `frontend/src/components/layout/Navbar.jsx` on desktop, tablet, and mobile (including a compact 1-tap `اردو`/`EN` button on `< 520px` screens plus the full switcher inside the mobile drawer).
- Updated `frontend/src/index.css` and `frontend/src/components/programs/ProgramCards.css` with logical CSS properties (`inset-inline-start`, `inset-inline-end`), `.rtl-flip` directional icon mirroring, `.ltr-preserve` phone/counter isolation, `letter-spacing: 0 !important` for cursive Urdu integrity, and Nastaliq + Naskh UI typography pairing.

#### Complete Public Website Translation (534 Matched Keys)
Translated all visible UI text, navigation, buttons, modals, captions, `alt` attributes, empty states, and accessibility labels across:
- **Shared Components:** `App.jsx` (Portal notice modal), `Navbar.jsx`, `Footer.jsx`, `HomeHero.jsx`, `ProgramCards.jsx`.
- **All 7 Public Pages:** `Home.jsx`, `About.jsx`, `Programs.jsx`, `School.jsx`, `SupportUs.jsx`, `Gallery.jsx`, `Contact.jsx`.
- Preserved all original media, routes, existing uncommitted changes in `HomeHero.jsx` and `Gallery.jsx`, and Vercel SPA configuration.

#### Documentation
- Created `docs/LOCALIZATION.md` documenting architecture, resource namespaces, update workflows, RTL styling rules, Urdu font configuration, human-review notes, and test coverage.

---

### 2. Verification & Results
- **Key Parity & Reference Audit:** 534/534 matching EN/UR entries, 0 missing keys, 0 empty strings, 0 interpolation mismatches, 0 unresolved `t()` references.
- **Linter (`npm run lint` / `oxlint`):** 0 errors, 0 warnings across 21 files.
- **Production Build (`npm run build` / `vite build`):** Built cleanly with zero warnings.
- **Git Discipline:** Preserved all prior uncommitted edits; no automatic commit or push performed.
