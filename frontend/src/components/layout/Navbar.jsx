import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import Container from '../common/Container'
import Button from '../common/Button'

/**
 * Reusable Header/Navbar component refined to match established design tokens:
 * Primary Blue (#0750A0), Deep Navy (#10375C), Gold (#FBCD08), Ivory (#F8F7F3).
 *
 * Requirements satisfied:
 * - Official Dar-ul-Taqwa circular logo preserved
 * - Clear navigation links (Home at '/', About at '/about', sections at '/#...')
 * - Prominent, accessible Gold Donate button (#FBCD08 with #10375C text)
 * - Support Us and Donate have coherent destinations without conflict
 * - Management Portal clearly marked as (Planned) to avoid false login expectations
 * - No fake or functional Urdu switcher; ready for future RTL
 *
 * @param {Object} props
 * @param {string} [props.activePath]
 * @param {() => void} [props.onOpenPortalNotice]
 */
export default function Navbar({ activePath, onOpenPortalNotice }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [localModalOpen, setLocalModalOpen] = useState(false)
  const location = useLocation()
  const currentPath = activePath || location.pathname

  // Public navigation links: active internal routes and planned future modules
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Programs', href: '/programs' },
    { label: 'School', href: '/school' },
    { label: 'Support Us', href: '/support-us' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ]

  const handlePortalClick = (e) => {
    e.preventDefault()
    if (onOpenPortalNotice) {
      onOpenPortalNotice()
    } else {
      setLocalModalOpen(true)
    }
  }

  const isLinkActive = (href) => {
    if (href === '/') {
      return currentPath === '/'
    }
    if (href === '/about') {
      return currentPath === '/about'
    }
    if (href === '/programs') {
      return currentPath === '/programs'
    }
    if (href === '/school') {
      return currentPath === '/school'
    }
    if (href === '/support-us') {
      return currentPath === '/support-us'
    }
    if (href === '/gallery') {
      return currentPath === '/gallery'
    }
    if (href === '/contact') {
      return currentPath === '/contact'
    }
    return false
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8E5DD] transition-colors">
        <Container size="xl">
          <div className="flex items-center justify-between h-20 sm:h-22 gap-2 lg:gap-4">
            {/* Logo & Brand Identity */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus:outline-none shrink-0"
              aria-label="Dar-ul-Taqwa Home"
            >
              <img
                src="/dar-ul-taqwa-logo.jpg"
                alt="Dar-ul-Taqwa Official Crest"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-[#FBCD08] shadow-xs shrink-0"
              />

              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold tracking-tight text-[#10375C] leading-tight">
                  Dar-ul-Taqwa
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium tracking-wide text-[#536471] whitespace-nowrap">
                  Yateem Khana & Orphan School System • Sakhakot
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links — single line layout */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 shrink">
              {navLinks.map((link) => {
                if (link.planned) {
                  return (
                    <span
                      key={link.label}
                      className="px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium text-[#798A99] cursor-default select-none inline-flex items-center gap-1"
                      title={`${link.label} (Planned — under development)`}
                    >
                      <span>{link.label}</span>
                      <span className="text-[10px] text-[#A0ABB6] font-normal hidden xl:inline">(Planned)</span>
                    </span>
                  )
                }

                const isActive = isLinkActive(link.href)
                const className = `px-2.5 xl:px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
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
            <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
              {/* Management Portal Link — Clearly marked as Planned */}
              <button
                type="button"
                onClick={handlePortalClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#536471] hover:text-[#0750A0] hover:bg-[#EEF4FB] border border-[#E8E5DD] transition-colors cursor-pointer"
                title="Management Portal (Administrative system scheduled for Phase 3 deployment)"
              >
                <svg className="w-3.5 h-3.5 text-[#536471]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Portal</span>
                <span className="text-[10px] text-[#798A99] font-normal">(Planned)</span>
              </button>

              {/* Visually Prominent Donate Button — Restrained Gold (#FBCD08) with Deep Navy text */}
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

            {/* Mobile Actions (Phone & Tablet < 1024px) */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                variant="terracotta"
                size="sm"
                href="/support-us#donation-info"
                className="py-1 px-3 text-xs whitespace-nowrap"
              >
                Donate
              </Button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-[#10375C] hover:bg-[#EEF4FB] focus:outline-none focus:ring-2 focus:ring-[#0750A0] cursor-pointer"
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
            <div className="lg:hidden py-4 border-t border-[#E8E5DD] bg-white transition-all">
              <div className="flex flex-col gap-1 pb-3">
                {navLinks.map((link) => {
                  if (link.planned) {
                    return (
                      <div
                        key={link.label}
                        className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#798A99] flex items-center justify-between"
                      >
                        <span>{link.label}</span>
                        <span className="text-xs text-[#A0ABB6] font-normal">(Planned)</span>
                      </div>
                    )
                  }

                  const isActive = isLinkActive(link.href)
                  const className = `px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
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

              <div className="pt-3 border-t border-[#E8E5DD] flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={(e) => {
                    setMobileMenuOpen(false)
                    handlePortalClick(e)
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-semibold text-[#536471] bg-[#F8F7F3] border border-[#E8E5DD] hover:bg-[#EEF4FB] transition-colors"
                >
                  <svg className="w-4 h-4 text-[#536471]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span>Management Portal (Planned)</span>
                </button>
              </div>
            </div>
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
            className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-xl border border-[#E8E5DD] space-y-4"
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
