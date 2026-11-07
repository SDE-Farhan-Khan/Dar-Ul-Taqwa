import Container from '../common/Container'
import Button from '../common/Button'

/**
 * Dar-ul-Taqwa Homepage Hero Section.
 * Aligned with verified organizational data and established design tokens:
 * Primary Blue (#0750A0), Deep Navy (#10375C), Restrained Gold (#FBCD08), Warm Ivory (#F8F7F3).
 *
 * Content accuracy:
 * - Headline: "A Home of Care. A Future of Hope."
 * - Full organization: Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot
 * - Established: 2024 in Sakhakot, Pakistan
 * - Students: Up to 60 residential boys (flexible residential capacity)
 * - Education: Up to Grade 8
 * - Admissions: Manual, through physical forms at campus
 * - Licensed educational placeholder with honest disclaimer (no unverified claims)
 */
export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[#F8F7F3] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Mission Narrative & Action CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 text-center lg:text-start">
            {/* Verified Operational Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E5DD] shadow-xs text-xs font-medium text-[#10375C]">
              <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
              <span>Residential Care & Education • Established 2024</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#10375C] leading-[1.12]">
              A Home of Care.{' '}
              <span className="block mt-1 sm:mt-2 text-[#0750A0]">
                A Future of Hope.
              </span>
            </h1>

            {/* Supporting Description with Confirmed Details */}
            <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Established in 2024 in Sakhakot, Pakistan, <strong className="font-semibold text-[#10375C]">Yateem Khana Dar-ul-Taqwa & The Orphans School System</strong> provides a safe residential home, structured education up to Grade 8, daily nutritious meals, and dedicated personal care for up to 60 residential boys.
            </p>

            {/* Action Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <Button
                variant="forest"
                size="lg"
                href="#about"
                className="w-full sm:w-auto"
                iconRight={
                  <svg
                    className="w-4 h-4 opacity-90 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                }
              >
                Explore Our Work
              </Button>

              <Button
                variant="terracotta"
                size="lg"
                href="#support-us"
                className="w-full sm:w-auto"
                iconLeft={
                  <svg
                    className="w-4 h-4 text-[#10375C]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                }
              >
                Support Our Mission
              </Button>
            </div>

            {/* Confirmed Institutional Metrics */}
            <div className="pt-6 sm:pt-8 border-t border-[#E8E5DD] grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#E8E5DD] shadow-xs text-center lg:text-start">
                <span className="text-xl sm:text-2xl font-bold text-[#10375C] tracking-tight block">
                  Up to 60
                </span>
                <span className="text-xs text-[#536471] block mt-0.5 font-medium">
                  Resident Boys
                </span>
                <span className="text-[10px] text-[#798A99] block mt-0.5">
                  Full Residential
                </span>
              </div>

              <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#E8E5DD] shadow-xs text-center lg:text-start">
                <span className="text-xl sm:text-2xl font-bold text-[#10375C] tracking-tight block">
                  Grade 1–8
                </span>
                <span className="text-xs text-[#536471] block mt-0.5 font-medium">
                  School Education
                </span>
                <span className="text-[10px] text-[#798A99] block mt-0.5">
                  Physical Curriculum
                </span>
              </div>

              <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#E8E5DD] shadow-xs text-center lg:text-start">
                <span className="text-xl sm:text-2xl font-bold text-[#10375C] tracking-tight block">
                  2024
                </span>
                <span className="text-xs text-[#536471] block mt-0.5 font-medium">
                  Founded in Sakhakot
                </span>
                <span className="text-[10px] text-[#798A99] block mt-0.5">
                  Malakand, KPK
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Educational Learning Image with Contextual Framing */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Photo Frame Container */}
              <div className="relative rounded-2xl bg-white p-3 sm:p-3.5 border border-[#E8E5DD] shadow-md">
                <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#EEF4FB] border border-[#E8E5DD]">
                  {/* Licensed Educational Learning Environment Placeholder */}
                  <img
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80"
                    alt="Educational classroom environment (illustrative placeholder)"
                    className="w-full h-full object-cover rounded-xl"
                    loading="eager"
                  />

                  {/* Gradient Overlay for Legibility */}
                  <div
                    className="absolute inset-0 rounded-xl bg-gradient-to-t from-[#10375C]/90 via-[#10375C]/20 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Contextual Badge: Top Left */}
                  <div className="absolute top-3.5 start-3.5 bg-[#10375C]/90 backdrop-blur-xs text-white text-[11px] font-medium px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 border border-white/15">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                    <span>Residential Care • Up to 60 Boys</span>
                  </div>

                  {/* Contextual Badge: Top Right */}
                  <div className="absolute top-3.5 end-3.5 bg-white/95 backdrop-blur-xs text-[#10375C] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#E8E5DD] shadow-sm">
                    📍 Sakhakot, KPK
                  </div>

                  {/* Bottom Information Notice (Honest Attribution) */}
                  <div className="absolute bottom-3 inset-x-3 bg-white/95 backdrop-blur-xs rounded-lg p-3 border border-[#E8E5DD] shadow-md space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#10375C]">
                        Learning & Residential Campus
                      </span>
                      <span className="text-[10px] uppercase font-mono font-bold text-[#8F7200] bg-[#FEFAEB] px-2 py-0.5 rounded border border-[#FBCD08]/40">
                        Illustrative
                      </span>
                    </div>
                    <p className="text-[11px] text-[#536471] leading-tight">
                      Placeholder image depicting a learning setting. Official verified photographs of Dar-ul-Taqwa facilities and students will be added upon authorized documentation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
