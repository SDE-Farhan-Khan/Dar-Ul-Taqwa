import Container from '../common/Container'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Reusable Footer component aligned with the Aangan Care pitchboard design.
 * Features deep forest green grounding, warm ivory typography, terracotta accents,
 * and comprehensive Dar-ul-Taqwa institutional information with clearly marked placeholders.
 *
 * @param {Object} props
 * @param {() => void} [props.onOpenPortalNotice]
 */
export default function Footer({ onOpenPortalNotice }) {
  return (
    <footer className="bg-forest text-ivory pt-16 pb-10 border-t border-forest-light">
      <Container size="xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-forest-light/60">
          {/* Column 1 & 2: Brand & Mission Overview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-forest-light border border-amber-200/20 flex items-center justify-center text-amber-200 shadow-xs">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21h18" />
                  <path d="M5 21V10a7 7 0 0 1 14 0v11" />
                  <path d="M12 3v4" />
                  <path d="M9 14h6" />
                  <path d="M12 11v6" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-white block">
                  Dar-ul-Taqwa
                </span>
                <span className="text-[10px] uppercase tracking-wider text-amber-200/80 font-medium">
                  Sakhakot, KPK, Pakistan • Est. 2024
                </span>
              </div>
            </div>

            <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
              An integrated sanctuary and educational institute providing 60 residential orphan boys with dignified accommodation, wholesome nutrition, healthcare, and quality Grade 1 to 8 schooling.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-light/60 border border-emerald-400/20 text-emerald-200 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Community-Supported Welfare Institution
              </span>
            </div>
          </div>

          {/* Column 3: Navigation (Matches refined public sitemap) */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-amber-200/90 font-sans mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <a href="#" className="hover:text-amber-200 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-200 transition-colors">
                  About Organization
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-amber-200 transition-colors">
                  Care Programs
                </a>
              </li>
              <li>
                <a href="#school" className="hover:text-amber-200 transition-colors">
                  School Curriculum
                </a>
              </li>
              <li>
                <a href="#support-us" className="hover:text-amber-200 transition-colors">
                  Support Us
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-200 transition-colors">
                  Campus Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-200 transition-colors">
                  Contact & Visit
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Programs & Care Pillars */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-amber-200/90 font-sans mb-4">
              Pillars of Care
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>Residential Safe Haven</li>
              <li>Grade 1–8 Education</li>
              <li>3 Daily Nutritious Meals</li>
              <li>Routine Healthcare & Medical</li>
              <li>Tahfeez & Character Building</li>
              <li>Sports & Co-curricular</li>
            </ul>
          </div>

          {/* Column 5: Campus Visit & Clearly Identified Placeholders */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-amber-200/90 font-sans mb-4">
              Visit Campus
            </h4>
            <address className="not-italic space-y-3 text-sm text-ivory/75">
              <div className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-terracotta-light shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Main Campus, Sakhakot, Malakand, KPK, Pakistan <span className="text-[10px] text-amber-200/60 block">(Placeholder Address)</span></span>
              </div>

              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-terracotta-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+92 300 1234567 <span className="text-[10px] text-amber-200/60">(Placeholder)</span></span>
              </div>

              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-terracotta-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@darultaqwa.org <span className="text-[10px] text-amber-200/60">(Placeholder)</span></span>
              </div>

              <div className="pt-2 text-xs text-ivory/60 border-t border-forest-light">
                <span>Visiting Hours: Mon–Sat, 9:00 AM – 4:00 PM</span>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Bar: Clear Admissions Disclaimer & Portal Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/60">
          <p>© {CURRENT_YEAR} Dar-ul-Taqwa. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-center">
            <span className="text-amber-200/80 font-medium">
              Physical Admissions Only (Manual • 100% Free)
            </span>
            <button
              type="button"
              onClick={onOpenPortalNotice}
              className="text-ivory/60 hover:text-amber-200 underline font-medium cursor-pointer"
              title="Management Portal (Administrative access planned for Phase 3)"
            >
              Management Portal (Planned)
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
