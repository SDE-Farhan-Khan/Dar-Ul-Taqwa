import Container from '../components/common/Container'
import Button from '../components/common/Button'
import {
  Home,
  GraduationCap,
  BookMarked,
  Utensils,
  HeartPulse,
  Trophy,
  ArrowRight,
  HeartHandshake,
} from 'lucide-react'

/**
 * Public Programs Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 *
 * Displays exactly six core programs in a clean 3-column by 2-row grid:
 * 1. Residential Care
 * 2. Modern Education
 * 3. Islamic Education
 * 4. Food & Nutrition
 * 5. Healthcare & Basic Needs
 * 6. Activities & Development
 *
 * Each card features a media-ready placeholder slot prepared for future original photography.
 */
export default function Programs() {
  const programs = [
    {
      id: 'residential-care',
      title: 'Residential Care',
      description:
        'A safe, caring home with accommodation, daily essentials, and personal support.',
      icon: Home,
    },
    {
      id: 'modern-education',
      title: 'Modern Education',
      description:
        'Quality education up to Grade 8, supporting knowledge, confidence, and academic growth.',
      icon: GraduationCap,
    },
    {
      id: 'islamic-education',
      title: 'Islamic Education',
      description:
        'Quran learning, Islamic studies, moral values, and character development.',
      icon: BookMarked,
    },
    {
      id: 'food-nutrition',
      title: 'Food & Nutrition',
      description:
        "Nutritious daily meals to support the children's health and well-being.",
      icon: Utensils,
    },
    {
      id: 'healthcare-basic-needs',
      title: 'Healthcare & Basic Needs',
      description:
        'Medical support, clothing, hygiene essentials, and everyday necessities.',
      icon: HeartPulse,
    },
    {
      id: 'activities-development',
      title: 'Activities & Development',
      description:
        'Sports, creative learning, talent development, and community activities.',
      icon: Trophy,
    },
  ]

  return (
    <div className="bg-[#F8F7F3] text-[#243447]">
      {/* =========================================================================
          HERO SECTION
         ========================================================================= */}
      <section className="relative overflow-hidden pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12 border-b border-[#E8E5DD]">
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
              From a safe home and quality education to healthcare and personal development, our programs help children build a brighter future.
            </p>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          PROGRAMS GRID SECTION (3 Columns Desktop, 2 Tablet, 1 Mobile)
         ========================================================================= */}
      <section className="py-8 sm:py-10 lg:py-14">
        <Container size="xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {programs.map((prog) => {
              const IconComp = prog.icon
              return (
                <div
                  key={prog.id}
                  id={prog.id}
                  className="bg-white rounded-2xl border border-[#E8E5DD] shadow-xs hover:border-[#0750A0]/40 transition-colors flex flex-col h-full overflow-hidden"
                >
                  {/* Media Placeholder Slot (compact, prepared for original photography) */}
                  <div className="relative aspect-[16/7] w-full bg-[#EEF4FB] border-b border-[#E8E5DD] flex items-center justify-center overflow-hidden">
                    {/* Architectural dot grid */}
                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#0750A0_1px,transparent_1px)] [background-size:16px_16px]" />

                    {/* Program Icon Container */}
                    <div className="relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white text-[#0750A0] flex items-center justify-center shadow-xs border border-[#E8E5DD]">
                      <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                  </div>

                  {/* Card Content Area - equal height via flex-1 */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-start space-y-2">
                    <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#10375C] leading-snug">
                      {prog.title}
                    </h2>
                    <p className="text-sm text-[#536471] leading-relaxed">
                      {prog.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================================
          CALL TO ACTION SECTION
         ========================================================================= */}
      <section className="py-14 sm:py-20 border-t border-[#E8E5DD] bg-white">
        <Container size="xl">
          <div className="bg-[#10375C] text-white rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#10375C] shadow-xl text-center max-w-4xl mx-auto space-y-6">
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
                Every child in our care depends on generous community support for their education, nutritious meals, and safe home. Your partnership creates lasting change.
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
                href="tel:03189930095"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Contact Us (0318 9930095)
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
