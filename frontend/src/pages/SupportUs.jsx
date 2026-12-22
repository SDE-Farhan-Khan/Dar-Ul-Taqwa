import Container from '../components/common/Container'
import Button from '../components/common/Button'
import {
  GraduationCap,
  Utensils,
  Home,
  Shirt,
  HeartPulse,
  HeartHandshake,
  Phone,
  MapPin,
  ArrowDown,
  ArrowRight,
  Clock,
  Building,
  CheckCircle2,
} from 'lucide-react'

/**
 * Public Support Us / Donate Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 *
 * Confirmed institutional details:
 * - Direct Helpline: 0318 9930095
 * - Location: Sakhakot, Khyber Pakhtunkhwa, Pakistan
 * - Currently caring for 60 resident boys
 * - No fake checkout or simulated payment gateways
 * - Prepared for future verified payment channel integration
 */
export default function SupportUs() {
  const supportCategories = [
    {
      title: 'Sponsor Education',
      description: 'Help provide learning resources and educational opportunities.',
      icon: GraduationCap,
    },
    {
      title: 'Food & Nutrition',
      description: 'Support nutritious daily meals for resident children.',
      icon: Utensils,
    },
    {
      title: 'Residential Care',
      description: 'Contribute towards accommodation and essential living facilities.',
      icon: Home,
    },
    {
      title: 'Clothing & School Supplies',
      description: 'Help provide uniforms, clothing, books, and learning materials.',
      icon: Shirt,
    },
    {
      title: 'Healthcare',
      description: "Support medical care and children's well-being.",
      icon: HeartPulse,
    },
    {
      title: 'General Donations',
      description: "Contribute towards the institution's overall educational and welfare needs.",
      icon: HeartHandshake,
    },
  ]

  return (
    <div className="bg-[#F8F7F3] text-[#243447]">
      {/* =========================================================================
          SECTION A — HERO
         ========================================================================= */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-[#E8E5DD]">
        <Container size="xl">
          <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-5">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
              <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
              <span>MAKE A DIFFERENCE</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-[28px] min-[375px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
              Your Support Changes Lives
            </h1>

            {/* Purpose Narrative */}
            <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto">
              Your generosity helps Dar-ul-Taqwa provide education, residential care, nutritious meals, healthcare, and a brighter future for children.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Button
                variant="terracotta"
                size="lg"
                href="#ways-to-support"
                className="w-full sm:w-auto"
                iconRight={<ArrowDown className="w-4 h-4" />}
              >
                Ways to Support
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="#donation-info"
                className="w-full sm:w-auto"
              >
                Donation Information
              </Button>
            </div>

            {/* Factual Sub-Bar */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
              <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                Direct Coordination
              </span>
              <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                100% Dedicated to Resident Boys
              </span>
              <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                Sakhakot, KPK
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION B — WAYS TO SUPPORT (6 Cards)
         ========================================================================= */}
      <section id="ways-to-support" className="py-12 sm:py-16 lg:py-20 scroll-mt-24">
        <Container size="xl">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12 space-y-2.5">
            <span className="text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
              AREAS OF NEED
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              Ways to Support
            </h2>
            <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
              Every contribution directly sustains the daily lives, education, and health of the resident boys at Dar-ul-Taqwa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {supportCategories.map((cat) => {
              const IconComp = cat.icon
              return (
                <div
                  key={cat.title}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E8E5DD] hover:border-[#0750A0]/40 transition-colors flex flex-col justify-between space-y-4 shadow-2xs"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-[#EEF4FB] text-[#0750A0] flex items-center justify-center border border-[#E8E5DD]">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-[#10375C]">
                      {cat.title}
                    </h3>

                    <p className="text-sm text-[#536471] leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E8E5DD]/70">
                    <a
                      href="#donation-info"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0750A0] hover:text-[#10375C] transition-colors"
                    >
                      <span>Inquire About This Need</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION C — DONATION INFORMATION
         ========================================================================= */}
      <section id="donation-info" className="py-12 sm:py-16 lg:py-20 bg-white border-y border-[#E8E5DD] scroll-mt-24">
        <Container size="xl">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2.5">
              <span className="text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
                TRANSPARENCY & COORDINATION
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
                Donation Information
              </h2>
              <p className="text-sm sm:text-base text-[#536471] max-w-2xl mx-auto leading-relaxed">
                To ensure complete accountability and clarity, all donations and support arrangements are coordinated directly through our verified administration helpline.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Helpline Contact Card */}
              <div className="bg-[#F8F7F3] rounded-2xl p-6 sm:p-8 border border-[#E8E5DD] flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-white text-[#0750A0] flex items-center justify-center border border-[#E8E5DD] shadow-2xs">
                    <Phone className="w-6 h-6" />
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-[#798A99] uppercase tracking-wider font-mono">
                      OFFICIAL ADMINISTRATIVE HELPLINE
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#10375C] tracking-tight">
                      <a
                        href="tel:03189930095"
                        className="hover:text-[#0750A0] transition-colors"
                      >
                        0318 9930095
                      </a>
                    </h3>
                  </div>

                  <p className="text-sm text-[#536471] leading-relaxed">
                    Our administrative team is available to discuss specific child sponsorship, ration contributions, or general institutional support.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E5DD]">
                  <a
                    href="tel:03189930095"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-[#0750A0] hover:bg-[#064284] transition-colors shadow-xs"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call 0318 9930095</span>
                  </a>
                </div>
              </div>

              {/* Institution Location & Channel Readiness Card */}
              <div className="bg-[#F8F7F3] rounded-2xl p-6 sm:p-8 border border-[#E8E5DD] flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-white text-[#0750A0] flex items-center justify-center border border-[#E8E5DD] shadow-2xs">
                    <MapPin className="w-6 h-6" />
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-[#798A99] uppercase tracking-wider font-mono">
                      CAMPUS LOCATION
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#10375C]">
                      Sakhakot, KPK, Pakistan
                    </h3>
                  </div>

                  <p className="text-sm text-[#536471] leading-relaxed">
                    Yateem Khana Dar-ul-Taqwa & The Orphans School System is located in Sakhakot, Malakand District, Khyber Pakhtunkhwa.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E5DD]">
                  <div className="p-3 rounded-xl bg-white border border-[#E8E5DD] text-xs text-[#536471] space-y-1">
                    <span className="font-semibold text-[#10375C] block">Direct Banking Channels:</span>
                    <p className="text-[11px] leading-relaxed">
                      Official bank account details and electronic payment arrangements will be listed here following institutional authorization.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION D — VISIT OUR INSTITUTION
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F8F7F3]">
        <Container size="xl">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-7 sm:p-10 border border-[#E8E5DD] shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-3.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FB] text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
                  <Building className="w-3.5 h-3.5" />
                  <span>TRANSPARENT VISITS</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#10375C]">
                  Visit Our Institution
                </h2>

                <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
                  We welcome visitors, community elders, and prospective donors to visit Dar-ul-Taqwa in Sakhakot. You are invited to learn about our academic curriculum, see our residential quarters, and meet our students and staff, subject to the institution's visiting arrangements.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-medium text-[#536471]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0750A0]" />
                    Campus Tours Available
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0750A0]" />
                    Meet Our Educators
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0750A0]" />
                    Full Institutional Openness
                  </span>
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-[#F8F7F3] rounded-2xl border border-[#E8E5DD] text-center space-y-3">
                <Clock className="w-8 h-8 text-[#0750A0]" />
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#798A99] font-mono">
                    SCHEDULE A VISIT
                  </span>
                  <p className="text-xs text-[#536471]">
                    Please contact our administration prior to your visit.
                  </p>
                </div>
                <a
                  href="tel:03189930095"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#0750A0] hover:bg-[#064284] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>0318 9930095</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION E — CLOSING CALL TO ACTION
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-t border-[#E8E5DD]">
        <Container size="xl">
          <div className="bg-[#10375C] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 border border-[#10375C] shadow-xl text-center max-w-4xl mx-auto space-y-5 sm:space-y-6">
            <div className="space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-semibold text-[#FBCD08] uppercase tracking-wider font-mono">
                GIVE WITH CONFIDENCE
              </span>

              {/* Main Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                Be a Reason for Their Smile
              </h2>

              {/* Supporting Urdu Phrase (generous line-height prevents Nastaliq glyph clipping on mobile) */}
              <p
                dir="rtl"
                lang="ur"
                className="text-xl min-[380px]:text-2xl sm:text-3xl md:text-4xl font-semibold text-[#FBCD08] leading-[2.2] pt-2 pb-2 font-['Noto_Nastaliq_Urdu','Urdu_Typesetting','Arabic_Typesetting','Amiri',serif]"
              >
                ان یتیم بچوں کی مسکراہٹ کا سبب بنیں
              </p>

              {/* Encouragement Narrative */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Every boy in our care depends on the kindness of community members to pursue education, receive nutritious meals, and live in a dignified home. Contact our administration today to arrange your support.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
              <Button
                variant="terracotta"
                size="lg"
                href="tel:03189930095"
                className="w-full sm:w-auto justify-center"
                iconLeft={<Phone className="w-4 h-4 text-[#10375C]" />}
              >
                Call Helpline: 0318 9930095
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/programs"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Explore Programs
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

