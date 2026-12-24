import { useState, useEffect, useCallback, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Container from '../common/Container'
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MapPin,
  Pause,
  Play,
} from 'lucide-react'

/**
 * Slide media configuration featuring authentic photography of Dar-ul-Taqwa.
 * Localized captions and alt texts are pulled from i18n (`hero.slides`).
 */
const SLIDES = [
  {
    image: '/images/quran-study-hall.jpg',
    motionScale: 'scale-[1.03]',
  },
  {
    image: '/images/computer-lab-students.jpg',
    motionScale: 'scale-[1.02]',
  },
  {
    image: '/images/campus-interior.jpg',
    motionScale: 'scale-[1.02]',
  },
  {
    image: '/images/cricket-sports-team.jpg',
    motionScale: 'scale-[1.03]',
  },
  {
    image: '/images/campus-building.jpg',
    motionScale: 'scale-[1.02]',
  },
]

/**
 * Homepage Hero & Slideshow (Bilingual EN / UR + RTL-aware)
 */
export default function HomeHero() {
  const { t, i18n } = useTranslation()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const isRtl = i18n.dir() === 'rtl'

  // Preload all slideshow images on mount to prevent blank frames
  useEffect(() => {
    SLIDES.forEach((slide) => {
      const img = new Image()
      img.src = slide.image
    })
  }, [])

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
  }, [])

  // Automatic slideshow transition: 7 seconds per slide when not paused
  useEffect(() => {
    if (isPaused) return undefined
    const timer = setInterval(nextSlide, 7000)
    return () => clearInterval(timer)
  }, [nextSlide, isPaused])

  const localizedSlides = useMemo(() => {
    const translated = t('hero.slides', { returnObjects: true })
    return SLIDES.map((slide, idx) => ({
      ...slide,
      location: translated?.[idx]?.location || '',
      alt: translated?.[idx]?.alt || '',
    }))
  }, [t])

  const heroStats = useMemo(
    () => [
      { value: t('hero.stats.boysValue'), label: t('hero.stats.boysLabel') },
      { value: t('hero.stats.gradeValue'), label: t('hero.stats.gradeLabel') },
      { value: t('hero.stats.yearValue'), label: t('hero.stats.yearLabel') },
    ],
    [t]
  )

  const activeSlideInfo = localizedSlides[currentSlide]
  const formattedCurrent = String(currentSlide + 1).padStart(2, '0')
  const formattedTotal = String(SLIDES.length).padStart(2, '0')

  return (
    <section
      className="relative overflow-hidden bg-[#081F36] text-white select-none flex flex-col justify-between"
      aria-roledescription="carousel"
      aria-label={t('hero.carouselAria')}
    >
      {/* =========================================================================
          LAYER 1: BACKGROUND PHOTOGRAPHS (CROSSFADE & SUBTLE MOTION)
         ========================================================================= */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {localizedSlides.map((slide, idx) => {
          const isActive = idx === currentSlide
          return (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className={`w-full h-full object-cover transition-transform duration-[7000ms] ease-out motion-reduce:transform-none motion-reduce:transition-none ${
                  isActive ? slide.motionScale : 'scale-100'
                }`}
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </div>
          )
        })}
      </div>

      {/* =========================================================================
          LAYER 2: CALIBRATED DEEP NAVY OVERLAY (RTL-aware gradient direction)
         ========================================================================= */}
      <div
        className={`absolute inset-0 pointer-events-none z-10 ${
          isRtl
            ? 'bg-gradient-to-l from-[#071C31]/95 via-[#0B2846]/80 to-[#0B2846]/45 md:from-[#071C31]/92 md:via-[#0B2846]/68 md:to-[#0B2846]/30'
            : 'bg-gradient-to-r from-[#071C31]/95 via-[#0B2846]/80 to-[#0B2846]/45 md:from-[#071C31]/92 md:via-[#0B2846]/68 md:to-[#0B2846]/30'
        }`}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#071C31]/90 via-transparent to-[#071C31]/30 pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* =========================================================================
          LAYER 3: MAIN HERO CONTENT & SLIDESHOW CONTROLS
         ========================================================================= */}
      <div className="relative z-20 w-full pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-24 lg:pb-12">
        <Container size="xl">
          <div className="max-w-[660px] text-start">
            {/* Clean Location Eyebrow */}
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-slate-200 mb-4 sm:mb-5">
              <MapPin className="w-3.5 h-3.5 text-[#FBCD08] shrink-0" />
              <span>{t('hero.eyebrow')}</span>
            </div>

            {/* Bold Two-Line Headline */}
            <h1
              className="text-[32px] min-[375px]:text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold tracking-tight leading-[1.08] mb-5 sm:mb-6"
              style={{ color: '#FFFFFF' }}
            >
              <span
                className="block text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
                style={{ color: '#FFFFFF' }}
              >
                {t('hero.headlineLine1')}
              </span>
              <span
                className="block mt-1 text-[#FBCD08] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
                style={{ color: '#FBCD08' }}
              >
                {t('hero.headlineLine2')}
              </span>
            </h1>

            {/* Concise Narrative */}
            <p
              className="text-sm min-[375px]:text-base sm:text-lg lg:text-[19px] font-normal leading-[1.6] max-w-[540px] mb-7 sm:mb-9 drop-shadow-[0_1px_5px_rgba(0,0,0,0.65)]"
              style={{ color: '#E2E8F0' }}
            >
              {t('hero.description')}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
              <Link
                to="/programs"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-xl font-bold text-sm bg-[#FBCD08] text-[#10375C] hover:bg-[#E5B804] active:bg-[#C99A04] shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
              >
                <span>{t('hero.ctaPrimary')}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-xl font-semibold text-sm bg-[#0A243D]/45 hover:bg-white/10 active:bg-white/15 text-white border border-white/35 backdrop-blur-sm transition-all duration-150 cursor-pointer"
              >
                <span>{t('hero.ctaSecondary')}</span>
              </Link>
            </div>
          </div>

          {/* End-Aligned Minimal Slideshow Controls */}
          <div className="mt-10 sm:mt-14 lg:mt-16 flex flex-wrap items-center justify-start sm:justify-end gap-3 sm:gap-4">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm min-w-0">
              <span className="font-mono font-bold text-[#FBCD08] tracking-wider shrink-0 ltr-preserve">
                {formattedCurrent} / {formattedTotal}
              </span>
              <span className="font-semibold text-white/95 truncate drop-shadow-sm">
                {activeSlideInfo.location}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prevSlide}
                className="w-10 h-10 rounded-full bg-[#081F36]/55 hover:bg-white/15 active:bg-white/20 border border-white/35 text-white flex items-center justify-center transition-colors cursor-pointer backdrop-blur-xs"
                aria-label={t('hero.prevSlide')}
              >
                <ChevronLeft className="w-4 h-4 rtl-flip" />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="w-10 h-10 rounded-full bg-[#081F36]/55 hover:bg-white/15 active:bg-white/20 border border-white/35 text-white flex items-center justify-center transition-colors cursor-pointer backdrop-blur-xs"
                aria-label={isPaused ? t('hero.playSlideshow') : t('hero.pauseSlideshow')}
                aria-pressed={isPaused}
              >
                {isPaused ? (
                  <Play className="w-4 h-4" />
                ) : (
                  <Pause className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={nextSlide}
                className="w-10 h-10 rounded-full bg-[#081F36]/55 hover:bg-white/15 active:bg-white/20 border border-white/35 text-white flex items-center justify-center transition-colors cursor-pointer backdrop-blur-xs"
                aria-label={t('hero.nextSlide')}
              >
                <ChevronRight className="w-4 h-4 rtl-flip" />
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* =========================================================================
          LAYER 4: FULL-WIDTH BOTTOM STATS STRIP
         ========================================================================= */}
      <div className="relative z-20 w-full bg-[#071C31]/85 backdrop-blur-md border-t border-white/10">
        <Container size="xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15 py-2 sm:py-5">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline justify-center gap-2.5 sm:gap-3 py-3 sm:py-1 px-3"
              >
                <span className="text-2xl sm:text-[26px] lg:text-3xl font-extrabold text-[#FBCD08] tracking-tight whitespace-nowrap urdu-ui">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-200 whitespace-nowrap">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  )
}
