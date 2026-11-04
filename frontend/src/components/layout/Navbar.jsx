import { useState } from 'react'
import Container from '../common/Container'
import Button from '../common/Button'

/**
 * Reusable Navbar component aligned with the Aangan Care design reference.
 * Features Dar-ul-Taqwa branding, warm ivory background, terracotta & forest CTA buttons.
 *
 * @param {Object} props
 * @param {string} [props.activePath='/']
 */
export default function Navbar({ activePath = '/' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [portalNoticeOpen, setPortalNoticeOpen] = useState(false)

  // Refined navigation links: "Admissions" removed (handled manually), "Support Us" added
  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Programs', href: '#programs' },
    { label: 'School', href: '#school' },
    { label: 'Support Us', href: '#support-us' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ]

  const handlePortalClick = (e) => {
    e.preventDefault()
    setPortalNoticeOpen(true)
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E4DCD0] transition-colors">
        <Container size="xl">
          <div className="flex items-center justify-between h-20 sm:h-22">
            {/* Logo & Brand Identity */}
            <a href="#" className="flex items-center gap-3.5 group focus:outline-none">
              {/* Islamic Arch / Dome Shelter Emblem */}
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-forest flex items-center justify-center text-white shadow-xs group-hover:bg-forest-light transition-colors">
                <svg
                  className="w-6 h-6 text-amber-100"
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

              {/* Typography Wordmark */}
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-forest leading-none">
                  Dar-ul-Taqwa
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-terracotta uppercase mt-1">
                  Orphan Care & School • Sakhakot
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = activePath === link.href || (link.href === '#' && activePath === '/')
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-forest font-semibold bg-forest/8'
                        : 'text-muted hover:text-forest hover:bg-forest/5'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Language Pill — Clearly communicates planned status without false interactivity */}
              <span
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-ivory-border bg-white/70 text-muted cursor-default select-none inline-flex items-center gap-1"
                title="English is currently active. Urdu with full RTL layout will be introduced in a future phase."
              >
                <span className="font-semibold text-forest">EN</span>
                <span className="text-[10px] text-muted/70">(Urdu planned)</span>
              </span>

              {/* Terracotta Donate CTA Button — Routes to Support Us section */}
              <Button
                variant="terracotta"
                size="sm"
                href="#support-us"
                iconLeft={
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                }
              >
                Donate
              </Button>

              {/* Forest Green Management Portal Link — Graceful informational action to prevent broken routes */}
              <Button
                variant="forest"
                size="sm"
                onClick={handlePortalClick}
                iconRight={
                  <svg
                    className="w-3.5 h-3.5 opacity-80"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" y1="12" x2="3" y2="12" />
                  </svg>
                }
              >
                Management Portal
              </Button>
            </div>

            {/* Mobile Menu Actions (Tablet & Phone) */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                variant="terracotta"
                size="sm"
                href="#support-us"
                className="py-1 px-3 text-xs"
              >
                Donate
              </Button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-forest hover:bg-forest/5 focus:outline-none focus:ring-2 focus:ring-forest cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-[#E4DCD0] bg-[#FBF9F5] transition-all">
              <div className="flex flex-col gap-1 pb-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-forest hover:bg-forest/8 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-[#E4DCD0] flex flex-col gap-2.5">
                {/* Language Info in Mobile Drawer */}
                <div className="flex items-center justify-between px-3.5 py-2 text-xs text-muted bg-white/60 rounded-lg border border-ivory-border/70">
                  <span>Language / زبان:</span>
                  <span className="font-semibold text-forest">English <span className="text-muted/70 font-normal">(Urdu planned)</span></span>
                </div>

                <Button
                  variant="forest"
                  size="md"
                  onClick={(e) => {
                    setMobileMenuOpen(false)
                    handlePortalClick(e)
                  }}
                  className="w-full justify-center"
                >
                  Management Portal
                </Button>
              </div>
            </div>
          )}
        </Container>
      </header>

      {/* Informational Modal for Management Portal (Prevents 404 / Broken Navigation) */}
      {portalNoticeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
          onClick={() => setPortalNoticeOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-xl border border-ivory-border space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>

            <div>
              <h3 className="font-serif text-xl font-bold text-forest">
                Management Portal Notice
              </h3>
              <p className="text-xs uppercase tracking-wider text-terracotta font-semibold mt-0.5">
                Future Integration • Authentication Required
              </p>
            </div>

            <p className="text-sm text-muted leading-relaxed">
              The internal administrative portal (student records, attendance, and welfare reporting) is scheduled for deployment in a later phase. Public users and donors do not require login access.
            </p>

            <div className="pt-2 flex justify-end">
              <Button
                variant="forest"
                size="sm"
                onClick={() => setPortalNoticeOpen(false)}
              >
                Close Notice
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
