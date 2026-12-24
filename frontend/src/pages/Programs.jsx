import { useTranslation } from 'react-i18next'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import ProgramCards from '../components/programs/ProgramCards'
import { ArrowRight, HeartHandshake } from 'lucide-react'

/**
 * Public Programs Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 * Fully localized in English (LTR) and Urdu (RTL).
 */
export default function Programs() {
  const { t } = useTranslation()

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
              <span>{t('programs.eyebrow')}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
              {t('programs.heading')}
            </h1>

            {/* Concise Introduction */}
            <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto">
              {t('programs.subheading')}
            </p>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          INTERACTIVE 3D PROGRAM CARDS SECTION
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E8E5DD]">
        <Container size="xl">
          <ProgramCards
            heading={t('programs.cardsHeading')}
            subheading={t('programs.cardsSubheading')}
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
                {t('programs.ctaEyebrow')}
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                {t('programs.ctaHeading')}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t('programs.ctaBody')}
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
                    aria-hidden="true"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                }
              >
                {t('programs.ctaMission')}
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/contact"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
                iconRight={<ArrowRight className="w-4 h-4 rtl-flip" />}
              >
                {t('programs.ctaContact')}
              </Button>
            </div>

            <p className="text-xs text-slate-400 pt-2">
              {t('programs.ctaFooter')}
            </p>
          </div>
        </Container>
      </section>
    </div>
  )
}
