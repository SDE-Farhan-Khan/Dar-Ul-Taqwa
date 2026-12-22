import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Programs from './pages/Programs'
import School from './pages/School'
import SupportUs from './pages/SupportUs'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import ScrollToTop from './components/common/ScrollToTop'
import Button from './components/common/Button'

/**
 * Dar-ul-Taqwa Main Web Application.
 * Configured with React Router for public multi-page navigation (/ and /about).
 * Preserves the established design tokens:
 * - Primary Blue: #0750A0
 * - Deep Navy: #10375C
 * - Restrained Gold: #FBCD08
 * - Warm Ivory: #F8F7F3
 * - Primary Text: #243447
 */
export default function App() {
  const [portalNoticeOpen, setPortalNoticeOpen] = useState(false)

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F8F7F3] text-[#243447] antialiased selection:bg-[#FBCD08]/30 selection:text-[#10375C]">
        {/* Reusable Refined Header / Navbar */}
        <Navbar onOpenPortalNotice={() => setPortalNoticeOpen(true)} />

        {/* Dynamic Route View */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/school" element={<School />} />
            <Route path="/support-us" element={<SupportUs />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            {/* Catch-all fallback redirects safely to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Reusable Refined Footer */}
        <Footer onOpenPortalNotice={() => setPortalNoticeOpen(true)} />

        {/* Non-intrusive Management Portal Informational Notice (Scheduled for Phase 3) */}
        {portalNoticeOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
            onClick={() => setPortalNoticeOpen(false)}
          >
            <div
              className="bg-white rounded-2xl max-w-md w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-8 shadow-xl border border-[#E8E5DD] space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-12 rounded-xl bg-[#EEF4FB] text-[#0750A0] flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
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
                  onClick={() => setPortalNoticeOpen(false)}
                >
                  Close Notice
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </BrowserRouter>
  )
}
