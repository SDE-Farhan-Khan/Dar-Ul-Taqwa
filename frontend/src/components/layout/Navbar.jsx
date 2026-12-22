import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import Container from '../common/Container'
import Button from '../common/Button'

/**
 * Reusable Header/Navbar component refined across all viewports (320px mobile to 1920px+ desktop):
 * - Consistent h-16 sm:h-20 height synced with sticky page sub-bars
 * - Zero horizontal overflow on 320px-420px phones (fluid brand truncation)
 * - Clean single-row layout at 1024px+ laptops & landscape tablets without cramping
 * - Accessible mobile drawer with Escape-key close, route-change auto-close, and dvh scroll safety
 */
export default function Navbar({ activePath, onOpenPortalNotice }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [localModalOpen, setLocalModalOpen] = useState(false)
  const location = useLocation()
  const currentPath = activePath || location.pathname

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Programs', href: '/programs' },
    { label: 'School', href: '/school' },
    { label: 'Support Us', href: '/support-us' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ]

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const handlePortalClick = (e) => {
    e.preventDefault()
    if (onOpenPortalNotice) {
      onOpenPortalNotice()
    } else {
      setLocalModalOpen(true)
    }
  }

  const isLinkActive = (href) => {
    if (href === '/') return currentPath === '/'
    return currentPath === href
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8E5DD] transition-colors">
        <Container size="xl">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-3 lg:gap-4">
            {/* Logo & Brand Identity (fluid min-w-0 prevents overflow on 320px-400px phones) */}
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none min-w-0 shrink"
              aria-label="Dar-ul-Taqwa Home"
            >
              <img
                src="/dar-ul-taqwa-logo.jpg"
                alt="Dar-ul-Taqwa Official Crest"
                className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full object-cover border border-[#FBCD08] shadow-xs shrink-0"
              />

              <div className="flex flex-col min-w-0">
                <span className="text-base sm:text-lg xl:text-xl font-bold tracking-tight text-[#10375C] leading-tight truncate">
                  Dar-ul-Taqwa
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium tracking-wide text-[#536471] truncate sm:hidden lg:block xl:hidden">
                  Yateem Khana • Sakhakot
                </span>
                <span className="hidden sm:block lg:hidden xl:block text-[11px] font-medium tracking-wide text-[#536471] truncate">
                  Yateem Khana & Orphan School System • Sakhakot
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links — fits cleanly from 1024px (lg) through ultra-wide */}
            <nav
              className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 shrink-0"
              aria-label="Primary Navigation"
            >
              {navLinks.map((link) => {
                const isActive = isLinkActive(link.href)
                const className = `px-2 xl:px-3 py-1.5 rounded-lg text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#0750A0] font-semibold bg-[#EEF4FB]'
                    : 'text-[#243447] hover:text-[#0750A0] hover:bg-[#F8F7F3]'
                }`

                return (
                  <Link key={link.label} to={link.href} className={className}>
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePortalClick}
                className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-lg text-xs font-semibold text-[#536471] hover:text-[#0750A0] hover:bg-[#EEF4FB] border border-[#E8E5DD] transition-colors cursor-pointer whitespace-nowrap"
                title="Management Portal (Administrative system scheduled for Phase 3 deployment)"
              >
                <svg className="w-3.5 h-3.5 text-[#536471] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Portal</span>
                <span className="text-[10px] text-[#798A99] font-normal hidden 2xl:inline">(Planned)</span>
              </button>

              <Button
                variant="terracotta"
                size="sm"
                href="/support-us#donation-info"
                className="whitespace-nowrap"
                iconLeft={
                  <svg
                    className="w-4 h-4 text-[#10375C]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                }
              >
                Donate
              </Button>
            </div>

            {/* Mobile & Tablet Actions (< 1024px) */}
            <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
              <Button
                variant="terracotta"
                size="sm"
                href="/support-us#donation-info"
                onClick={() => setMobileMenuOpen(false)}
                className="!px-3 !py-1.5 !min-h-[36px] text-xs whitespace-nowrap"
              >
                Donate
              </Button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-xl text-[#10375C] hover:bg-[#EEF4FB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0750A0] cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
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

          {/* Mobile & Tablet Navigation Drawer (scrollable on landscape phones) */}
          {mobileMenuOpen && (
            <nav
              id="mobile-navigation-drawer"
              aria-label="Mobile Navigation"
              className="lg:hidden py-3 sm:py-4 border-t border-[#E8E5DD] bg-white max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pb-3">
                {navLinks.map((link) => {
                  const isActive = isLinkActive(link.href)
                  const className = `px-3.5 py-2.5 min-h-[44px] flex items-center rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#0750A0] font-semibold bg-[#EEF4FB]'
                      : 'text-[#243447] hover:text-[#0750A0] hover:bg-[#EEF4FB]'
                  }`

                  return (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={className}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </div>

              <div className="pt-3 border-t border-[#E8E5DD] flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={(e) => {
                    setMobileMenuOpen(false)
                    handlePortalClick(e)
                  }}
                  className="w-full sm:flex-1 flex items-center justify-center gap-2 py-2.5 px-4 min-h-[44px] rounded-xl text-xs font-semibold text-[#536471] bg-[#F8F7F3] border border-[#E8E5DD] hover:bg-[#EEF4FB] transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4 text-[#536471]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span>Management Portal (Planned)</span>
                </button>

                <a
                  href="tel:+923189930095"
                  className="w-full sm:flex-1 flex items-center justify-center gap-2 py-2.5 px-4 min-h-[44px] rounded-xl text-xs font-semibold text-white bg-[#0750A0] hover:bg-[#064284] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Helpline: 0318 9930095</span>
                </a>
              </div>
            </nav>
          )}
        </Container>
      </header>

      {/* Fallback Informational Modal if onOpenPortalNotice is not passed */}
      {localModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
          onClick={() => setLocalModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full max-h-[90dvh] overflow-y-auto p-6 sm:p-8 shadow-xl border border-[#E8E5DD] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-xl bg-[#EEF4FB] text-[#0750A0] flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>

            <div>
              <h3 className="text-xl font-bold tracking-tight text-[#10375C]">
                Management Portal Notice
              </h3>
              <p className="text-xs uppercase tracking-wider text-[#8F7200] font-semibold mt-1">
                Administrative System • Scheduled for Phase 3
              </p>
            </div>

            <p className="text-sm text-[#536471] leading-relaxed">
              The internal administrative portal (student records, attendance tracking, and welfare management) is currently under active development. Public visitors, guardians, and community supporters do not require login credentials.
            </p>

            <div className="pt-2 flex justify-end">
              <Button
                variant="forest"
                size="sm"
                onClick={() => setLocalModalOpen(false)}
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
