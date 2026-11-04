import { useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Container from './components/common/Container'
import Button from './components/common/Button'

/**
 * Foundation Preview Screen demonstrating the reusable Navbar, Footer,
 * Container, and Button primitives aligned with the Aangan Care pitchboard.
 * Temporary development showcase only.
 */
export default function App() {
  const [portalNoticeOpen, setPortalNoticeOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C2720] antialiased">
      {/* Reusable Header Navbar (Refined with Support Us & Non-intrusive Portal Notice) */}
      <Navbar activePath="/" />

      {/* Main Content Area: Temporary Development Showcase */}
      <main className="flex-1 py-12 sm:py-16">
        <Container size="xl">
          {/* Temporary Dev Notice Banner */}
          <section className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-soft text-forest text-xs font-semibold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-forest animate-pulse"></span>
              Milestone 004 • UI Primitives Refined & Verified
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-forest leading-tight">
              A Place to Belong. <br className="hidden sm:inline" />
              <span className="text-terracotta italic font-normal">A Future to Build.</span>
            </h1>

            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl mx-auto">
              This screen is a temporary development harness displaying the approved reusable components. The public navigation has been updated (admissions handled manually, Support Us added), language indicator refined, and Management Portal kept cleanly isolated.
            </p>
          </section>

          {/* Button Component Showcase Grid */}
          <section className="bg-white rounded-2xl border border-ivory-border p-6 sm:p-10 shadow-xs mb-12">
            <div className="border-b border-ivory-border pb-5 mb-8">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest">
                Reusable Button System
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Configured with forest green primary, terracotta accent, outline, ghost, and ivory variants across multiple sizes.
              </p>
            </div>

            {/* Variants Preview */}
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-muted block mb-3">
                  Core Variants (Size: Medium)
                </span>
                <div className="flex flex-wrap items-center gap-3.5">
                  <Button variant="forest">Forest Green (Primary)</Button>
                  <Button variant="terracotta" href="#support-us">Terracotta (Donate CTA)</Button>
                  <Button variant="outline">Outline Forest</Button>
                  <Button variant="outline-terracotta">Outline Terracotta</Button>
                  <Button variant="ghost">Ghost Button</Button>
                  <Button variant="ivory">Ivory Surface</Button>
                </div>
              </div>

              {/* Sizes Preview */}
              <div className="pt-4 border-t border-ivory-border/60">
                <span className="text-xs uppercase tracking-wider font-semibold text-muted block mb-3">
                  Size Hierarchy
                </span>
                <div className="flex flex-wrap items-center gap-3.5">
                  <Button variant="terracotta" size="sm" href="#support-us">
                    Small CTA
                  </Button>
                  <Button variant="terracotta" size="md" href="#support-us">
                    Medium Button
                  </Button>
                  <Button variant="terracotta" size="lg" href="#support-us">
                    Large Hero Button
                  </Button>
                </div>
              </div>

              {/* Interactive & Icon States */}
              <div className="pt-4 border-t border-ivory-border/60">
                <span className="text-xs uppercase tracking-wider font-semibold text-muted block mb-3">
                  With Icons & Interactive States
                </span>
                <div className="flex flex-wrap items-center gap-3.5">
                  <Button
                    variant="forest"
                    size="md"
                    iconLeft={
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    }
                  >
                    Academic Curriculum
                  </Button>

                  <Button
                    variant="terracotta"
                    size="md"
                    href="#support-us"
                    iconRight={
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    }
                  >
                    Support Us / Sponsor
                  </Button>

                  <Button variant="forest" size="md" loading>
                    Saving Record
                  </Button>

                  <Button variant="outline" size="md" disabled>
                    Disabled Action
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Color Palette & Token Validation */}
          <section className="bg-white rounded-2xl border border-ivory-border p-6 sm:p-10 shadow-xs">
            <div className="border-b border-ivory-border pb-5 mb-8">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-forest">
                Visual Token Architecture
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Extracted directly from the Aangan Care pitchboard for warm, trustworthy welfare institutions.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl border border-ivory-border bg-[#FBF9F5]">
                <div className="w-full h-12 rounded-lg bg-[#FBF9F5] border border-ivory-border mb-3"></div>
                <span className="font-serif font-bold text-sm block text-forest">Warm Ivory</span>
                <span className="text-xs text-muted block mt-0.5">#FBF9F5 • Background</span>
              </div>

              <div className="p-4 rounded-xl border border-ivory-border bg-[#FBF9F5]">
                <div className="w-full h-12 rounded-lg bg-[#1B3B2B] mb-3"></div>
                <span className="font-serif font-bold text-sm block text-forest">Forest Green</span>
                <span className="text-xs text-muted block mt-0.5">#1B3B2B • Brand Primary</span>
              </div>

              <div className="p-4 rounded-xl border border-ivory-border bg-[#FBF9F5]">
                <div className="w-full h-12 rounded-lg bg-[#B85D36] mb-3"></div>
                <span className="font-serif font-bold text-sm block text-forest">Terracotta</span>
                <span className="text-xs text-muted block mt-0.5">#B85D36 • Warm Accent</span>
              </div>

              <div className="p-4 rounded-xl border border-ivory-border bg-[#FBF9F5]">
                <div className="w-full h-12 rounded-lg bg-[#1C2720] mb-3"></div>
                <span className="font-serif font-bold text-sm block text-forest">Deep Charcoal</span>
                <span className="text-xs text-muted block mt-0.5">#1C2720 • Headings & Body</span>
              </div>
            </div>
          </section>
        </Container>
      </main>

      {/* Reusable Footer Component */}
      <Footer onOpenPortalNotice={() => setPortalNoticeOpen(true)} />

      {/* Footer Informational Modal Trigger */}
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
    </div>
  )
}
