import { useTranslation } from 'react-i18next'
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

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sakhakot,+Malakand,+Khyber+Pakhtunkhwa,+Pakistan'

/**
 * Public Contact Us Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 * Fully localized in English (LTR) and Urdu (RTL). Phone numbers & URLs preserved accurately.
 */
export default function Contact() {
  const { t } = useTranslation()
  const badges = t('contact.badges', { returnObjects: true })
  const inquiriesPoints = t('contact.inquiriesPoints', { returnObjects: true })

  const contactCards = [
    {
      key: 'location',
      icon: MapPin,
      subtitle: t('contact.cards.location.subtitle'),
      title: t('contact.cards.location.title'),
      line1: t('contact.cards.location.line1'),
      line2: t('contact.cards.location.line2'),
      actionText: t('contact.cards.location.actionText'),
      actionHref: MAPS_URL,
      isExternal: true,
      isPhoneLine: false,
    },
    {
      key: 'phone',
      icon: Phone,
      subtitle: t('contact.cards.phone.subtitle'),
      title: t('contact.cards.phone.title'),
      line1: t('contact.cards.phone.line1'),
      line2: t('contact.cards.phone.line2'),
      actionText: t('contact.cards.phone.actionText'),
      actionHref: 'tel:+923189930095',
      isExternal: false,
      isPhoneLine: true,
    },
    {
      key: 'visits',
      icon: Building2,
      subtitle: t('contact.cards.visits.subtitle'),
      title: t('contact.cards.visits.title'),
      line1: t('contact.cards.visits.line1'),
      line2: t('contact.cards.visits.line2'),
      actionText: t('contact.cards.visits.actionText'),
      actionHref: 'tel:+923189930095',
      isExternal: false,
      isPhoneLine: false,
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
              <span>{t('contact.eyebrow')}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-[28px] min-[375px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
              {t('contact.heading')}
            </h1>

            {/* Purpose Narrative */}
            <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto">
              {t('contact.description')}
            </p>

            {/* Factual Sub-Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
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
          SECTION 2 — CONTACT INFORMATION CARDS
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20">
        <Container size="xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {contactCards.map((card) => {
              const IconComp = card.icon
              return (
                <div
                  key={card.key}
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
                      <p
                        className={`font-semibold text-[#10375C] text-base ${
                          card.isPhoneLine ? 'ltr-preserve inline-block' : ''
                        }`}
                      >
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
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 min-h-[42px] rounded-xl text-xs font-semibold text-[#0750A0] bg-[#EEF4FB] hover:bg-[#0750A0] hover:text-white transition-colors"
                    >
                      <span>{card.actionText}</span>
                      {card.isExternal ? (
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <Phone className="w-3.5 h-3.5 shrink-0" />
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
            {/* Start: Direct Telephone Inquiry Panel */}
            <div className="lg:col-span-7 bg-[#F8F7F3] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#E8E5DD] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E5DD] text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono shadow-2xs">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t('contact.inquiriesBadge')}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#10375C]">
                  {t('contact.inquiriesHeading')}
                </h2>

                <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
                  {t('contact.inquiriesBody')}
                </p>

                <div className="space-y-2.5 pt-2">
                  {Array.isArray(inquiriesPoints) &&
                    inquiriesPoints.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#243447]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0750A0] shrink-0 mt-1" />
                        <span>{point}</span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Functional Telephone Action Callout */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8E5DD] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-xs text-center sm:text-start">
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#798A99] font-semibold block">
                    {t('contact.callDirectly')}
                  </span>
                  <a
                    href="tel:+923189930095"
                    className="text-xl sm:text-2xl font-bold text-[#10375C] hover:text-[#0750A0] transition-colors ltr-preserve inline-block"
                  >
                    {t('common.phoneDisplay')}
                  </a>
                </div>

                <a
                  href="tel:+923189930095"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-5 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-[#0750A0] hover:bg-[#064284] transition-colors shadow-xs shrink-0 w-full sm:w-auto"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{t('contact.callNow')}</span>
                </a>
              </div>

              {/* Form Readiness Note */}
              <div className="p-4 rounded-xl bg-white/70 border border-[#E8E5DD] text-xs text-[#536471] space-y-1">
                <span className="font-semibold text-[#10375C] block">
                  {t('contact.onlineMessagingLabel')}
                </span>
                <p className="text-[11px] text-[#798A99] leading-relaxed">
                  {t('contact.onlineMessagingText')}
                </p>
              </div>
            </div>

            {/* End: Campus Location Card & General Map Link */}
            <div className="lg:col-span-5 bg-[#F8F7F3] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#E8E5DD] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E5DD] text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono shadow-2xs">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t('contact.campusBadge')}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#10375C]">
                  {t('contact.campusHeading')}
                </h2>

                <p className="text-sm text-[#536471] leading-relaxed">
                  {t('contact.campusBody')}
                </p>

                {/* Authentic Campus Photograph Card */}
                <div className="relative aspect-[4/3] w-full rounded-2xl bg-[#0A243D] border border-[#E8E5DD] overflow-hidden">
                  <img
                    src="/images/campus-building.jpg"
                    alt={t('contact.campusImageAlt')}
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
                        {t('contact.campusImageTitle')}
                      </span>
                      <span className="text-xs text-slate-200 block">
                        {t('contact.campusImageSubtitle')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 min-h-[44px] rounded-xl text-sm font-semibold text-[#10375C] bg-white hover:bg-[#F8F7F3] border border-[#E8E5DD] shadow-xs hover:border-[#0750A0]/40 transition-colors"
                >
                  <span>{t('contact.openMaps')}</span>
                  <ExternalLink className="w-4 h-4 text-[#0750A0] shrink-0" />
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
                {t('contact.closingEyebrow')}
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                {t('contact.closingHeading')}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t('contact.closingBody')}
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
                {t('contact.closingCallCta')}
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/programs"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
                iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
              >
                {t('contact.closingProgramsCta')}
              </Button>
            </div>

            <p className="text-xs text-slate-400 pt-2">
              {t('contact.closingFooter')}
            </p>
          </div>
        </Container>
      </section>
    </div>
  )
}
