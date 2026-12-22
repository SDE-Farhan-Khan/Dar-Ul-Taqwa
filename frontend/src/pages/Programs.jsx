import Container from '../components/common/Container'
import Button from '../components/common/Button'
import ProgramCards from '../components/programs/ProgramCards'
import { ArrowRight, HeartHandshake } from 'lucide-react'

/**
 * Public Programs Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 *
 * Recreates the exact finished design from program-cards-v3.html:
 * - 3D cursor-following tilt
 * - Photo parallax & light spotlight
 * - Animated rotating badge turning gold on hover
 * - Accordion navy detail panel with staggered bullet points
 * - Accessible button triggers with full keyboard navigation & prefers-reduced-motion
 */
export default function Programs() {
  return (
    <div className="bg-[#F8F7F3] text-[#243447]">
      {/* =========================================================================
          HERO SECTION
         ========================================================================= */}
      <section className="relative overflow-hidden pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12 border-b border-[#E8E5DD] bg-[#F8F7F3]">
        <Container size="xl">
          <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
              <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
              <span>OUR PROGRAMS</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
              Support That Creates Real Change
            </h1>

            {/* Concise Introduction */}
            <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto">
              From a safe home and quality education to healthcare and personal
              development, our programs help children build a brighter future.
            </p>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          INTERACTIVE 3D PROGRAM CARDS SECTION (program-cards-v3.html)
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E8E5DD]">
        <Container size="xl">
          <ProgramCards
            heading="How we care for every child"
            subheading="Six areas of support that give our boys a safe home, a good education, and room to grow. Select a card to see what it includes."
          />
        </Container>
      </section>

      {/* =========================================================================
          CALL TO ACTION SECTION
         ========================================================================= */}
      <section className="py-14 sm:py-20 bg-[#F8F7F3]">
        <Container size="xl">
          <div className="bg-[#10375C] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 border border-[#10375C] shadow-xl text-center max-w-4xl mx-auto space-y-5 sm:space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-[#FBCD08] text-[#10375C] flex items-center justify-center mx-auto shadow-sm">
              <HeartHandshake className="w-7 h-7" />
            </div>

            <div className="space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-semibold text-[#FBCD08] uppercase tracking-wider font-mono">
                MAKE A DIFFERENCE
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                Help Us Build a Better Future
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Every child in our care depends on generous community support
                for their education, nutritious meals, and safe home. Your
                partnership creates lasting change.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
              <Button
                variant="terracotta"
                size="lg"
                href="/about"
                className="w-full sm:w-auto justify-center"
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
                Learn About Our Mission
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/contact"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Contact Us
              </Button>
            </div>

            <p className="text-xs text-slate-400 pt-2">
              Yateem Khana Dar-ul-Taqwa & The Orphans School System • Sakhakot, KPK, Pakistan
            </p>
          </div>
        </Container>
      </section>
    </div>
  )
}
