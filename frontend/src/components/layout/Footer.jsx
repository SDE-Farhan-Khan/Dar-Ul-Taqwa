import { Link } from 'react-router-dom'
import Container from '../common/Container'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Reusable Footer component refined to match established design tokens:
 * Deep Navy (#10375C) grounding, Warm Ivory (#F8F7F3) & White surfaces,
 * Restrained Gold (#FBCD08) accents, and verified organizational information.
 *
 * Full organizational name:
 * "Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot"
 *
 * @param {Object} props
 * @param {() => void} [props.onOpenPortalNotice]
 */
export default function Footer({ onOpenPortalNotice }) {
  return (
    <footer className="bg-[#10375C] text-white pt-14 pb-8 border-t border-[#0750A0]/40">
      <Container size="xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 pb-10 border-b border-white/10">
          {/* Column 1: Organization Name, Logo & Summary */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Link to="/">
                <img
                  src="/dar-ul-taqwa-logo.jpg"
                  alt="Dar-ul-Taqwa Official Crest"
                  className="w-12 h-12 rounded-full object-cover border border-[#FBCD08] shadow-sm shrink-0 mt-0.5"
                />
              </Link>
              <div>
                <span className="text-lg font-bold tracking-tight text-white block leading-snug">
                  Dar-ul-Taqwa
                </span>
                <span className="text-xs text-[#FBCD08] font-medium block mt-0.5 leading-snug">
                  Yateem Khana & The Orphans School System, Sakhakot
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Established in 2024 in Sakhakot, Pakistan. Providing residential accommodation, education up to Grade 8, wholesome meals, and compassionate care for orphan children.
            </p>

            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#FBCD08]/30 text-[#FBCD08] text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                Residential Orphan Care & School
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FBCD08] mb-3.5">
              Explore
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-[#FBCD08] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FBCD08] transition-colors">
                  About Organization
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#FBCD08] transition-colors">
                  Care Programs
                </Link>
              </li>
              <li className="flex items-center gap-1.5 text-slate-400">
                <span>School Curriculum</span>
                <span className="text-[10px] text-slate-500 font-normal">(Planned)</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-400">
                <span>Support Us</span>
                <span className="text-[10px] text-slate-500 font-normal">(Planned)</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-400">
                <span>Gallery</span>
                <span className="text-[10px] text-slate-500 font-normal">(Planned)</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-400">
                <span>Contact & Location</span>
                <span className="text-[10px] text-slate-500 font-normal">(Planned)</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Verified Care & Facilities (No unverified claims) */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FBCD08] mb-3.5">
              Care & Schooling
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                <span>Safe Residential Accommodation</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                <span>Currently Caring for 60 Resident Boys</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                <span>Education up to Grade 8</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                <span>Nutritious Daily Meals</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                <span>Healthcare & Basic Necessities</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                <span>Physical Classroom Environment</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Verified Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FBCD08] mb-3.5">
              Location & Contact
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[#FBCD08] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Sakhakot, Malakand, Khyber Pakhtunkhwa, Pakistan</span>
              </div>

              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#FBCD08] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:03189930095" className="hover:text-[#FBCD08] font-semibold tracking-wide transition-colors">
                  0318 9930095
                </a>
              </div>

              <div className="pt-2 border-t border-white/10 text-xs text-slate-400 space-y-1">
                <p>
                  <strong className="text-slate-300">Physical Visits:</strong> Visitors and guardians are welcome to visit our campus in Sakhakot.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Admissions Information & Portal Access */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {CURRENT_YEAR} Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.</p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-center">
            <span className="text-[#FBCD08]">
              Admissions: Manual, through physical forms at campus
            </span>
            <button
              type="button"
              onClick={onOpenPortalNotice}
              className="text-slate-400 hover:text-[#FBCD08] underline font-medium cursor-pointer"
              title="Management Portal (Administrative system scheduled for Phase 3)"
            >
              Management Portal (Planned)
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
