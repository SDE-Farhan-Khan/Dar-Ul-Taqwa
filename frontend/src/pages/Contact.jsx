import Container from '../components/common/Container'
import Button from '../components/common/Button'
import {
  MapPin,
  Phone,
  Building2,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  MessageSquare,
  ArrowRight,
} from 'lucide-react'

/**
 * Public Contact Us Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 *
 * Confirmed institutional contact facts:
 * - Organization: Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot
 * - Location: Sakhakot, Malakand, Khyber Pakhtunkhwa, Pakistan
 * - Phone: 0318 9930095 (functional tel:+923189930095 link)
 * - Transparent pre-visit coordination notice
 * - Architectural readiness for future Cloud Function form integration (no fake submit)
 * - General Sakhakot location link (no unverified coordinate markers)
 */
export default function Contact() {
  const contactCards = [
    {
      title: 'Our Location',
      icon: MapPin,
      subtitle: 'Campus Address',
      line1: 'Yateem Khana Dar-ul-Taqwa',
      line2: 'Sakhakot, Malakand, Khyber Pakhtunkhwa, Pakistan',
      actionText: 'View on Google Maps',
      actionHref: 'https://www.google.com/maps/search/?api=1&query=Sakhakot,+Malakand,+Khyber+Pakhtunkhwa,+Pakistan',
      isExternal: true,
    },
    {
      title: 'Contact by Phone',
      icon: Phone,
      subtitle: 'Official Administrative Helpline',
      line1: '0318 9930095',
      line2: 'Direct communication for general inquiries, child support, and visits',
      actionText: 'Call 0318 9930095',
      actionHref: 'tel:+923189930095',
      isExternal: false,
    },
    {
      title: 'Campus Visits',
      icon: Building2,
      subtitle: 'In-Person Coordination',
      line1: 'Visitors Welcome by Arrangement',
      line2: 'Please contact administration by phone prior to scheduling an on-site visit',
      actionText: 'Arrange a Visit by Phone',
      actionHref: 'tel:+923189930095',
      isExternal: false,
    },
  ]

  return (
    <div className="bg-[#F8F7F3] text-[#243447]">
      {/* =========================================================================
          SECTION 1 — HERO
         ========================================================================= */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-[#E8E5DD]">
        <Container size="xl">
          <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-5">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
              <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
              <span>GET IN TOUCH</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-[28px] min-[375px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
              We'd Love to Hear from You
            </h1>

            {/* Purpose Narrative */}
            <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto">
              Have questions, wish to support our mission, or want to visit Dar-ul-Taqwa? We're here to help you connect with our institution.
            </p>

            {/* Factual Sub-Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
              <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                Direct Administration Helpline
              </span>
              <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                Campus Visits by Arrangement
              </span>
              <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                Sakhakot, Malakand, KPK
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION 2 — CONTACT INFORMATION CARDS (3 Columns Desktop, 1 Mobile)
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20">
        <Container size="xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {contactCards.map((card) => {
              const IconComp = card.icon
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E8E5DD] hover:border-[#0750A0]/40 transition-colors flex flex-col justify-between space-y-5 shadow-2xs"
                >
                  <div className="space-y-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#EEF4FB] text-[#0750A0] flex items-center justify-center border border-[#E8E5DD]">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-[#798A99] uppercase tracking-wider font-mono">
                        {card.subtitle}
                      </span>
                      <h2 className="text-xl font-bold tracking-tight text-[#10375C]">
                        {card.title}
                      </h2>
                    </div>

                    <div className="space-y-1 text-sm text-[#536471]">
                      <p className="font-semibold text-[#10375C] text-base">
                        {card.line1}
                      </p>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        {card.line2}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E8E5DD]">
                    <a
                      href={card.actionHref}
                      target={card.isExternal ? '_blank' : undefined}
                      rel={card.isExternal ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-[#0750A0] bg-[#EEF4FB] hover:bg-[#0750A0] hover:text-white transition-colors"
                    >
                      <span>{card.actionText}</span>
                      {card.isExternal ? (
                        <ExternalLink className="w-3.5 h-3.5" />
                      ) : (
                        <Phone className="w-3.5 h-3.5" />
                      )}
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION 3 & 4 — DIRECT INQUIRY & LOCATION DETAILS
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-y border-[#E8E5DD]">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left: Direct Telephone Inquiry Panel */}
            <div className="lg:col-span-7 bg-[#F8F7F3] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#E8E5DD] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E5DD] text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono shadow-2xs">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>DIRECT INQUIRIES</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#10375C]">
                  Direct Administrative Assistance
                </h2>

                <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
                  To ensure complete accountability and immediate attention, all visitor inquiries, admissions coordination, and donation arrangements are handled directly by telephone with our administration.
                </p>

                <div className="space-y-2.5 pt-2">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#243447]">
                    <CheckCircle2 className="w-4 h-4 text-[#0750A0] shrink-0 mt-0.5" />
                    <span>Direct discussion for orphan child sponsorship and welfare support</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#243447]">
                    <CheckCircle2 className="w-4 h-4 text-[#0750A0] shrink-0 mt-0.5" />
                    <span>Information on manual physical admission forms for resident boys</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#243447]">
                    <CheckCircle2 className="w-4 h-4 text-[#0750A0] shrink-0 mt-0.5" />
                    <span>Arranging on-site campus visits for donors and community elders</span>
                  </div>
                </div>
              </div>

              {/* Functional Telephone Action Callout */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8E5DD] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-xs text-center sm:text-left">
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#798A99] font-semibold block">
                    CALL DIRECTLY
                  </span>
                  <a
                    href="tel:+923189930095"
                    className="text-xl sm:text-2xl font-bold text-[#10375C] hover:text-[#0750A0] transition-colors"
                  >
                    0318 9930095
                  </a>
                </div>

                <a
                  href="tel:+923189930095"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-5 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-[#0750A0] hover:bg-[#064284] transition-colors shadow-xs shrink-0 w-full sm:w-auto"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
              </div>

              {/* Form Readiness Note (No misleading fake submit) */}
              <div className="p-4 rounded-xl bg-white/70 border border-[#E8E5DD] text-xs text-[#536471] space-y-1">
                <span className="font-semibold text-[#10375C] block">
                  Online Messaging System (Scheduled for Future Release):
                </span>
                <p className="text-[11px] text-[#798A99] leading-relaxed">
                  A secure online contact form will be integrated in an upcoming update with verified backend cloud notification services. For immediate assistance, please use our telephone helpline.
                </p>
              </div>
            </div>

            {/* Right: Tasteful Location Card & General Map Link */}
            <div className="lg:col-span-5 bg-[#F8F7F3] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#E8E5DD] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E5DD] text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono shadow-2xs">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>CAMPUS LOCATION</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#10375C]">
                  Sakhakot, Pakistan
                </h2>

                <p className="text-sm text-[#536471] leading-relaxed">
                  Dar-ul-Taqwa is situated in Sakhakot, Malakand District, Khyber Pakhtunkhwa. The institution houses our physical classrooms, Jamia Masjid, and student residential dormitories.
                </p>

                {/* Authentic Campus Photograph Card */}
                <div className="relative aspect-[4/3] w-full rounded-2xl bg-[#0A243D] border border-[#E8E5DD] overflow-hidden">
                  <img
                    src="/images/campus-building.jpg"
                    alt="Jamia Masjid Yateem Khana Dar-ul-Taqwa campus building in Sakhakot, Malakand"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#10375C]/90 via-[#10375C]/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="absolute bottom-3 inset-x-3 flex items-center gap-2.5 text-white">
                    <div className="w-9 h-9 rounded-xl bg-[#FBCD08] text-[#10375C] flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-sm font-bold block leading-tight">
                        Sakhakot, Malakand
                      </span>
                      <span className="text-xs text-slate-200 block">
                        Khyber Pakhtunkhwa, Pakistan
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sakhakot,+Malakand,+Khyber+Pakhtunkhwa,+Pakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-semibold text-[#10375C] bg-white hover:bg-[#F8F7F3] border border-[#E8E5DD] shadow-xs hover:border-[#0750A0]/40 transition-colors"
                >
                  <span>Open Sakhakot in Google Maps</span>
                  <ExternalLink className="w-4 h-4 text-[#0750A0]" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION 5 — CLOSING CALL TO ACTION
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F8F7F3]">
        <Container size="xl">
          <div className="bg-[#10375C] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 border border-[#10375C] shadow-xl text-center max-w-4xl mx-auto space-y-5 sm:space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-[#FBCD08] text-[#10375C] flex items-center justify-center mx-auto shadow-sm">
              <ShieldCheck className="w-7 h-7" />
            </div>

            <div className="space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-semibold text-[#FBCD08] uppercase tracking-wider font-mono">
                GET IN TOUCH TODAY
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                Partner With Us in Transforming Young Lives
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Whether you wish to sponsor a resident boy, learn about our curriculum, or visit our campus in Sakhakot, our administration welcomes your call.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
              <Button
                variant="terracotta"
                size="lg"
                href="tel:+923189930095"
                className="w-full sm:w-auto justify-center"
                iconLeft={<Phone className="w-4 h-4 text-[#10375C]" />}
              >
                Call 0318 9930095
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
              Yateem Khana Dar-ul-Taqwa & The Orphans School System • Sakhakot, Malakand, KPK, Pakistan
            </p>
          </div>
        </Container>
      </section>
    </div>
  )
}

