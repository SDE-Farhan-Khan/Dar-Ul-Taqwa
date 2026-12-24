import { useTranslation } from 'react-i18next'
import HomeHero from '../components/home/HomeHero'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import {
  Home as HomeIcon,
  GraduationCap,
  BookMarked,
  Utensils,
  HeartPulse,
  Trophy,
  ArrowRight,
  HeartHandshake,
} from 'lucide-react'

const PROGRAM_ICONS = {
  'residential-care': HomeIcon,
  'modern-education': GraduationCap,
  'islamic-education': BookMarked,
  'food-nutrition': Utensils,
  'healthcare-basic-needs': HeartPulse,
  'activities-development': Trophy,
}

/**
 * Public Homepage for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 * Fully localized in English (LTR) and Urdu (RTL).
 */
export default function Home() {
  const { t } = useTranslation()
  const programsPreview = t('home.programsPreview', { returnObjects: true })
  const schoolBadges = t('home.schoolBadges', { returnObjects: true })

  return (
    <div>
      {/* Verified Hero Slideshow Section */}
      <HomeHero />

      {/* =========================================================================
          SECTION ONE — OUR PROGRAMS PREVIEW
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-y border-[#E8E5DD]">
        <Container size="xl">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F8F7F3] border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
              <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
              <span>{t('home.programsBadge')}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              {t('home.programsHeading')}
            </h2>

            <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
              {t('home.programsSubheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {Array.isArray(programsPreview) &&
              programsPreview.map((prog) => {
                const IconComp = PROGRAM_ICONS[prog.id] || HomeIcon
                return (
                  <div
                    key={prog.id}
                    className="bg-[#F8F7F3] rounded-2xl p-6 sm:p-7 border border-[#E8E5DD] hover:border-[#0750A0]/40 transition-colors flex flex-col justify-between space-y-4 shadow-2xs"
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 rounded-xl bg-white text-[#0750A0] flex items-center justify-center border border-[#E8E5DD] shadow-2xs">
                        <IconComp className="w-6 h-6" />
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#10375C]">
                        {prog.title}
                      </h3>

                      <p className="text-sm text-[#536471] leading-relaxed">
                        {prog.description}
                      </p>
                    </div>
                  </div>
                )
              })}
          </div>

          <div className="mt-10 sm:mt-12 text-center">
            <Button
              variant="forest"
              size="lg"
              href="/programs"
              iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
            >
              {t('home.programsCta')}
            </Button>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION TWO — OUR SCHOOL PREVIEW
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F8F7F3] border-b border-[#E8E5DD]">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Start Column: Heading, Narrative & Action */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
                <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
                <span>{t('home.schoolBadge')}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#10375C] leading-snug">
                {t('home.schoolHeading')}
              </h2>

              <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-xl mx-auto lg:mx-0">
                {t('home.schoolDescription')}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Button
                  variant="forest"
                  size="lg"
                  href="/school"
                  className="w-full sm:w-auto"
                  iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
                >
                  {t('home.schoolCta')}
                </Button>
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
                {Array.isArray(schoolBadges) &&
                  schoolBadges.map((badge) => (
                    <span
                      key={badge}
                      className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]"
                    >
                      {badge}
                    </span>
                  ))}
              </div>
            </div>

            {/* End Column: Authentic Dar-ul-Taqwa Learning Environment Photography */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-2xl bg-white p-3 sm:p-3.5 border border-[#E8E5DD] shadow-md">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0A243D] border border-[#E8E5DD]">
                    <img
                      src="/images/computer-lab-students.jpg"
                      alt={t('home.schoolImageAlt')}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#10375C]/85 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />

                    <div className="absolute top-3 end-3 bg-white/95 backdrop-blur-xs text-[#10375C] text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-[#E8E5DD] shadow-2xs font-mono">
                      {t('home.schoolImageTag')}
                    </div>

                    <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 text-white">
                      <div>
                        <span className="text-xs font-bold block leading-tight">
                          {t('home.schoolImageTitle')}
                        </span>
                        <span className="text-[11px] text-slate-200 block">
                          {t('home.schoolImageSubtitle')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION THREE — SUPPORT OUR MISSION (CTA)
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <Container size="xl">
          <div className="bg-[#10375C] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 border border-[#10375C] shadow-xl text-center max-w-4xl mx-auto space-y-5 sm:space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-[#FBCD08] text-[#10375C] flex items-center justify-center mx-auto shadow-sm">
              <HeartHandshake className="w-7 h-7" />
            </div>

            <div className="space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-semibold text-[#FBCD08] uppercase tracking-wider font-mono">
                {t('home.ctaEyebrow')}
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                {t('home.ctaHeading')}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t('home.ctaDescription')}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
              <Button
                variant="terracotta"
                size="lg"
                href="/support-us"
                className="w-full sm:w-auto justify-center"
                iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
              >
                {t('home.ctaPrimary')}
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/contact"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
              >
                {t('home.ctaSecondary')}
              </Button>
            </div>

            <p className="text-xs text-slate-400 pt-2">
              {t('home.ctaFooter')}
            </p>
          </div>
        </Container>
      </section>
    </div>
  )
}
