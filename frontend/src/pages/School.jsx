import { useTranslation } from 'react-i18next'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import {
  GraduationCap,
  BookMarked,
  School as SchoolIcon,
  Trophy,
  ArrowRight,
} from 'lucide-react'

const HIGHLIGHT_MEDIA = [
  { icon: GraduationCap, image: '/images/computer-lab-students.jpg' },
  { icon: BookMarked, image: '/images/quran-study-hall.jpg' },
  { icon: SchoolIcon, image: '/images/students-study-rows.jpg' },
  { icon: Trophy, image: '/images/prize-winners-group.jpg' },
]

/**
 * Public Our School Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 * Fully localized in English (LTR) and Urdu (RTL).
 */
export default function School() {
  const { t } = useTranslation()
  const badges = t('school.badges', { returnObjects: true })
  const highlights = t('school.highlights', { returnObjects: true })

  return (
    <div className="bg-[#F8F7F3] text-[#243447]">
      {/* =========================================================================
          SECTION A — HERO
         ========================================================================= */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-[#E8E5DD]">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Start Column: Heading, Narrative & Action */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-start">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
                <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
                <span>{t('school.eyebrow')}</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-[28px] min-[375px]:text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
                {t('school.heading')}
              </h1>

              {/* Narrative Description */}
              <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-xl mx-auto lg:mx-0">
                {t('school.description')}
              </p>

              {/* Action Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Button
                  variant="forest"
                  size="lg"
                  href="/programs"
                  className="w-full sm:w-auto"
                  iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
                >
                  {t('school.cta')}
                </Button>
              </div>

              {/* Confirmed Quick Badges */}
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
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

            {/* End Column: Authentic Classroom & Teacher Guidance Photography */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-2xl bg-white p-3 sm:p-3.5 border border-[#E8E5DD] shadow-md">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0A243D] border border-[#E8E5DD]">
                    <img
                      src="/images/classroom-teacher-guidance.jpg"
                      alt={t('school.heroImageAlt')}
                      className="w-full h-full object-cover"
                      loading="eager"
                    />

                    {/* Corner Tag */}
                    <div className="absolute top-3 end-3 bg-white/95 backdrop-blur-xs text-[#10375C] text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-[#E8E5DD] shadow-2xs font-mono">
                      {t('school.heroImageTag')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION B — EDUCATIONAL HIGHLIGHTS (4 Cards)
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E8E5DD]">
        <Container size="xl">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12 space-y-2.5">
            <span className="text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
              {t('school.highlightsEyebrow')}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              {t('school.highlightsHeading')}
            </h2>
            <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
              {t('school.highlightsSubheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch max-w-5xl mx-auto">
            {Array.isArray(highlights) &&
              highlights.map((item, idx) => {
                const media = HIGHLIGHT_MEDIA[idx] || HIGHLIGHT_MEDIA[0]
                const IconComp = media.icon
                return (
                  <div
                    key={item.title}
                    className="bg-[#F8F7F3] rounded-2xl border border-[#E8E5DD] hover:border-[#0750A0]/40 transition-colors flex flex-col overflow-hidden shadow-2xs"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A243D] border-b border-[#E8E5DD]">
                      <img
                        src={media.image}
                        alt={item.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    <div className="p-6 sm:p-7 space-y-3 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white text-[#0750A0] flex items-center justify-center border border-[#E8E5DD] shadow-2xs shrink-0">
                          <IconComp className="w-5 h-5" />
                        </div>

                        <h3 className="text-xl font-bold tracking-tight text-[#10375C]">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-sm text-[#536471] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
          </div>
        </Container>
      </section>

      {/* =========================================================================
          SECTION C — SCHOOL COMMITMENT & CALL TO ACTION
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F8F7F3]">
        <Container size="xl">
          <div className="bg-[#10375C] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 border border-[#10375C] shadow-xl text-center max-w-4xl mx-auto space-y-5 sm:space-y-6">
            <div className="space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-semibold text-[#FBCD08] uppercase tracking-wider font-mono">
                {t('school.commitmentEyebrow')}
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                {t('school.commitmentHeading')}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t('school.commitmentBody')}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
              <Button
                variant="terracotta"
                size="lg"
                href="/programs"
                className="w-full sm:w-auto justify-center"
                iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
              >
                {t('school.ctaPrograms')}
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/about"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
              >
                {t('school.ctaAbout')}
              </Button>
            </div>

            <div className="pt-3 border-t border-white/10 text-xs text-slate-400 space-y-1">
              <p>
                <strong className="text-slate-300">{t('school.admissionsLabel')}</strong>{' '}
                {t('school.admissionsText')}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
