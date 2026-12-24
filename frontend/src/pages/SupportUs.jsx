import { useTranslation } from 'react-i18next'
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

const SUPPORT_ICONS = [
  GraduationCap,
  Utensils,
  Home,
  Shirt,
  HeartPulse,
  HeartHandshake,
]

/**
 * Public Support Us / Donate Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 * Fully localized in English (LTR) and Urdu (RTL).
 */
export default function SupportUs() {
  const { t } = useTranslation()
  const badges = t('supportUs.badges', { returnObjects: true })
  const supportCategories = t('supportUs.categories', { returnObjects: true })
  const visitHighlights = t('supportUs.visitHighlights', { returnObjects: true })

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
              <span>{t('supportUs.eyebrow')}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-[28px] min-[375px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
              {t('supportUs.heading')}
            </h1>

            {/* Purpose Narrative */}
            <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto">
              {t('supportUs.description')}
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
                {t('supportUs.ctaWays')}
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="#donation-info"
                className="w-full sm:w-auto"
              >
                {t('supportUs.ctaInfo')}
              </Button>
            </div>

            {/* Factual Sub-Bar */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
              {Array.isArray(badges) &&
                badges.map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]"
                  >
                    {badge}
                  </span>
                ))}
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
              {t('supportUs.waysEyebrow')}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              {t('supportUs.waysHeading')}
            </h2>
            <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
              {t('supportUs.waysSubheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {Array.isArray(supportCategories) &&
              supportCategories.map((cat, idx) => {
                const IconComp = SUPPORT_ICONS[idx] || HeartHandshake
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
                        <span>{t('supportUs.inquireLink')}</span>
                        <ArrowRight className="w-3.5 h-3.5 rtl-flip" />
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
                {t('supportUs.infoEyebrow')}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
                {t('supportUs.infoHeading')}
              </h2>
              <p className="text-sm sm:text-base text-[#536471] max-w-2xl mx-auto leading-relaxed">
                {t('supportUs.infoSubheading')}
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
                      {t('supportUs.helplineEyebrow')}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#10375C] tracking-tight urdu-ui">
                      <a
                        href="tel:+923189930095"
                        className="hover:text-[#0750A0] transition-colors ltr-preserve inline-block"
                      >
                        {t('common.phoneDisplay')}
                      </a>
                    </h3>
                  </div>

                  <p className="text-sm text-[#536471] leading-relaxed">
                    {t('supportUs.helplineBody')}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E5DD]">
                  <a
                    href="tel:+923189930095"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-[#0750A0] hover:bg-[#064284] transition-colors shadow-xs"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>{t('supportUs.helplineCta')}</span>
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
                      {t('supportUs.locationEyebrow')}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#10375C]">
                      {t('supportUs.locationHeading')}
                    </h3>
                  </div>

                  <p className="text-sm text-[#536471] leading-relaxed">
                    {t('supportUs.locationBody')}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E5DD]">
                  <div className="p-3 rounded-xl bg-white border border-[#E8E5DD] text-xs text-[#536471] space-y-1">
                    <span className="font-semibold text-[#10375C] block">
                      {t('supportUs.bankingLabel')}
                    </span>
                    <p className="text-[11px] leading-relaxed">
                      {t('supportUs.bankingText')}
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
                  <span>{t('supportUs.visitBadge')}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#10375C]">
                  {t('supportUs.visitHeading')}
                </h2>

                <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
                  {t('supportUs.visitBody')}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-medium text-[#536471]">
                  {Array.isArray(visitHighlights) &&
                    visitHighlights.map((item) => (
                      <span key={item} className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0750A0] shrink-0" />
                        <span>{item}</span>
                      </span>
                    ))}
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-[#F8F7F3] rounded-2xl border border-[#E8E5DD] text-center space-y-3">
                <Clock className="w-8 h-8 text-[#0750A0]" />
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#798A99] font-mono">
                    {t('supportUs.scheduleEyebrow')}
                  </span>
                  <p className="text-xs text-[#536471]">
                    {t('supportUs.scheduleText')}
                  </p>
                </div>
                <a
                  href="tel:+923189930095"
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl text-xs font-semibold text-white bg-[#0750A0] hover:bg-[#064284] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span className="ltr-preserve">{t('common.phoneDisplay')}</span>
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
                {t('supportUs.closingEyebrow')}
              </span>

              {/* Main Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                {t('supportUs.closingHeading')}
              </h2>

              {/* Supporting Urdu Phrase */}
              <p
                dir="rtl"
                lang="ur"
                className="text-xl min-[380px]:text-2xl sm:text-3xl md:text-4xl font-semibold text-[#FBCD08] leading-[2.2] pt-2 pb-2 font-['Noto_Nastaliq_Urdu','Urdu_Typesetting','Arabic_Typesetting','Amiri',serif]"
              >
                {t('supportUs.closingUrduPhrase')}
              </p>

              {/* Encouragement Narrative */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t('supportUs.closingBody')}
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
                {t('supportUs.closingCallCta')}
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/programs"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
                iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
              >
                {t('supportUs.closingProgramsCta')}
              </Button>
            </div>

            <p className="text-xs text-slate-400 pt-2">
              {t('supportUs.closingFooter')}
            </p>
          </div>
        </Container>
      </section>
    </div>
  )
}
