import { useTranslation } from 'react-i18next'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import {
  HeartHandshake,
  GraduationCap,
  Compass,
  ShieldCheck,
  Home,
  Utensils,
  HeartPulse,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

const VALUE_ICONS = [HeartHandshake, GraduationCap, Compass, ShieldCheck]
const COMMITMENT_ICONS = [Home, GraduationCap, Utensils, HeartPulse, Sparkles]

/**
 * Public About Us Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 * Fully localized in English (LTR) and Urdu (RTL).
 */
export default function About() {
  const { t } = useTranslation()
  const facts = t('about.facts', { returnObjects: true })
  const coreValues = t('about.coreValues', { returnObjects: true })
  const commitments = t('about.commitments', { returnObjects: true })

  return (
    <div className="bg-[#F8F7F3] text-[#243447]">
      {/* =========================================================================
          1. HERO SECTION
         ========================================================================= */}
      <section className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-[#E8E5DD]">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Start Column: Heading & Narrative */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-start">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
                <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
                <span>{t('about.eyebrow')}</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-[28px] min-[375px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
                {t('about.headlinePart1')}{' '}
                <span className="block mt-1 text-[#0750A0]">
                  {t('about.headlinePart2')}
                </span>
              </h1>

              {/* Short Purpose Introduction */}
              <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto lg:mx-0">
                <strong className="font-semibold text-[#10375C]">
                  {t('about.introOrg')}
                </strong>{' '}
                {t('about.introBody')}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Button
                  variant="forest"
                  size="lg"
                  href="/programs"
                  className="w-full sm:w-auto"
                  iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
                >
                  {t('about.ctaPrograms')}
                </Button>

                <Button
                  variant="terracotta"
                  size="lg"
                  href="/support-us"
                  className="w-full sm:w-auto"
                  iconLeft={
                    <svg
                      className="w-4 h-4 text-[#10375C]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  }
                >
                  {t('about.ctaSupport')}
                </Button>
              </div>
            </div>

            {/* End Column: Authentic Institutional Campus Photograph */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-2xl bg-white p-2.5 sm:p-3.5 border border-[#E8E5DD] shadow-md">
                  <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#0A243D] border border-[#E8E5DD]">
                    <img
                      src="/images/campus-building.jpg"
                      alt={t('about.heroImageAlt')}
                      className="w-full h-full object-cover rounded-xl"
                      loading="eager"
                    />

                    {/* Subtle Gradient Overlay */}
                    <div
                      className="absolute inset-0 rounded-xl bg-gradient-to-t from-[#10375C]/45 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Badge: Top End */}
                    <div className="absolute top-2.5 end-2.5 sm:top-3 sm:end-3 bg-white/95 backdrop-blur-xs text-[#10375C] text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#E8E5DD] shadow-sm">
                      📍 {t('about.badgeLocation')}
                    </div>

                    {/* Badge: Top Start */}
                    <div className="absolute top-2.5 start-2.5 sm:top-3 sm:start-3 bg-[#10375C]/90 backdrop-blur-xs text-white text-[10px] sm:text-[11px] font-medium px-2.5 sm:px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 border border-white/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                      <span>{t('about.badgeCare')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          2. OUR STORY SECTION
         ========================================================================= */}
      <section className="py-14 sm:py-20 border-b border-[#E8E5DD] bg-white">
        <Container size="xl">
          <div className="max-w-3xl mx-auto space-y-6 text-center lg:text-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FB] text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
              {t('about.storyEyebrow')}
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              {t('about.storyHeading')}
            </h2>

            <div className="space-y-4 text-sm sm:text-base lg:text-lg text-[#536471] leading-relaxed text-start">
              <p>
                <strong className="text-[#10375C] font-semibold">
                  {t('about.storyP1Org')}
                </strong>{' '}
                {t('about.storyP1Rest')}
              </p>
              <p>{t('about.storyP2')}</p>
              <p>{t('about.storyP3')}</p>
            </div>

            {/* Factual Information Grid */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
              {Array.isArray(facts) &&
                facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="p-3.5 rounded-xl bg-[#F8F7F3] border border-[#E8E5DD]"
                  >
                    <span className="text-xs font-medium text-[#798A99] block">
                      {fact.label}
                    </span>
                    <span className="text-lg sm:text-xl font-bold text-[#10375C] block mt-0.5 urdu-ui">
                      {fact.value}
                    </span>
                    <span className="text-[11px] text-[#536471] block mt-0.5">
                      {fact.sub}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          3 & 4. MISSION & VISION SECTION
         ========================================================================= */}
      <section className="py-14 sm:py-20 border-b border-[#E8E5DD] bg-[#F8F7F3]">
        <Container size="xl">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
              {t('about.principlesEyebrow')}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              {t('about.principlesHeading')}
            </h2>
            <p className="text-sm sm:text-base text-[#536471]">
              {t('about.principlesSubheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Our Mission Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8E5DD] shadow-xs flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#EEF4FB] text-[#0750A0] flex items-center justify-center">
                  <Compass className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0750A0] font-mono">
                    {t('about.missionEyebrow')}
                  </span>
                  <h3 className="text-2xl font-bold text-[#10375C]">
                    {t('about.missionHeading')}
                  </h3>
                </div>

                <blockquote className="text-base sm:text-lg text-[#10375C] font-medium leading-relaxed border-s-4 border-[#0750A0] ps-4 py-2 italic bg-[#EEF4FB]/50 rounded-e-lg">
                  {t('about.missionQuote')}
                </blockquote>

                <p className="text-sm text-[#536471] leading-relaxed">
                  {t('about.missionBody')}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E8E5DD] flex items-center gap-2 text-xs font-medium text-[#0750A0]">
                <CheckCircle2 className="w-4 h-4 text-[#0750A0] shrink-0" />
                <span>{t('about.missionFooter')}</span>
              </div>
            </div>

            {/* Our Vision Card */}
            <div className="bg-[#10375C] text-white rounded-2xl p-6 sm:p-8 border border-[#10375C] shadow-md flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 text-[#FBCD08] flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#FBCD08] font-mono">
                    {t('about.visionEyebrow')}
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    {t('about.visionHeading')}
                  </h3>
                </div>

                <blockquote className="text-base sm:text-lg text-white font-medium leading-relaxed border-s-4 border-[#FBCD08] ps-4 py-2 italic bg-white/5 rounded-e-lg">
                  {t('about.visionQuote')}
                </blockquote>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {t('about.visionBody')}
                </p>
              </div>

              {/* Required Statement Callout */}
              <div className="pt-4 border-t border-white/15">
                <div className="p-3.5 rounded-xl bg-white/10 border border-[#FBCD08]/40 text-center">
                  <p className="text-sm sm:text-base font-bold text-[#FBCD08] tracking-wide">
                    {t('about.visionCallout')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          5. OUR CORE VALUES SECTION
         ========================================================================= */}
      <section className="py-14 sm:py-20 border-b border-[#E8E5DD] bg-white">
        <Container size="xl">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
              {t('about.valuesEyebrow')}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              {t('about.valuesHeading')}
            </h2>
            <p className="text-sm sm:text-base text-[#536471]">
              {t('about.valuesSubheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.isArray(coreValues) &&
              coreValues.map((val, idx) => {
                const IconComp = VALUE_ICONS[idx] || HeartHandshake
                return (
                  <div
                    key={val.title}
                    className="bg-[#F8F7F3] rounded-2xl p-6 border border-[#E8E5DD] hover:border-[#0750A0]/40 transition-colors flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="w-11 h-11 rounded-xl bg-white text-[#0750A0] flex items-center justify-center border border-[#E8E5DD] shadow-2xs">
                        <IconComp className="w-5 h-5" />
                      </div>

                      <h3 className="text-lg font-bold text-[#10375C] tracking-tight">
                        {val.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#536471] leading-relaxed">
                        {val.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#E8E5DD]/70">
                      <span className="text-[11px] font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
                        {t('about.valuesBadge')}
                      </span>
                    </div>
                  </div>
                )
              })}
          </div>
        </Container>
      </section>

      {/* =========================================================================
          6. OUR COMMITMENT & FINAL CALL TO ACTION
         ========================================================================= */}
      <section className="py-14 sm:py-20 bg-[#F8F7F3]">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Start: Detailed Commitment Breakdown */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
                  {t('about.commitmentEyebrow')}
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
                  {t('about.commitmentHeading')}
                </h2>
                <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
                  {t('about.commitmentSubheading')}
                </p>
              </div>

              <div className="space-y-3.5">
                {Array.isArray(commitments) &&
                  commitments.map((item, idx) => {
                    const ItemIcon = COMMITMENT_ICONS[idx] || Home
                    return (
                      <div
                        key={item.title}
                        className="bg-white p-4 rounded-xl border border-[#E8E5DD] flex items-start gap-3.5 shadow-2xs"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#EEF4FB] text-[#0750A0] flex items-center justify-center shrink-0 mt-0.5">
                          <ItemIcon className="w-4.5 h-4.5" />
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="text-sm font-bold text-[#10375C]">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#536471] leading-relaxed">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>

            {/* End: Call to Action Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#10375C] text-white rounded-2xl p-7 sm:p-9 border border-[#10375C] shadow-xl space-y-6 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#FBCD08] text-[#10375C] flex items-center justify-center mx-auto shadow-sm">
                  <HeartHandshake className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {t('about.partnerHeading')}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {t('about.partnerBody')}
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <Button
                    variant="terracotta"
                    size="md"
                    href="/support-us"
                    className="w-full justify-center"
                    iconLeft={
                      <svg
                        className="w-4 h-4 text-[#10375C]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    }
                  >
                    {t('about.partnerCtaSupport')}
                  </Button>

                  <Button
                    variant="outline"
                    size="md"
                    href="/programs"
                    className="w-full justify-center !border-white/30 !text-white hover:!bg-white/10"
                    iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
                  >
                    {t('about.partnerCtaPrograms')}
                  </Button>
                </div>

                <p className="text-[11px] text-slate-400 pt-1">
                  {t('about.partnerFooter')}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
