import { useState, useEffect, useCallback, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Container from '../common/Container'
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Heart,
  MapPin,
  Sparkles,
} from 'lucide-react'

/**
 * Slide configuration featuring authentic photography of Dar-ul-Taqwa.
 * Ordered intentionally:
 * 1. Resident Students Study (Education & Hifz)
 * 2. Pristine Interior Hall (Central Atrium)
 * 3. Courtyard & Arcade Walkway (Residential Life)
 * 4. Campus Building & Mosque (Sakhakot Campus)
 */
const SLIDES = [
  {
    image: '/images/quran-study-hall.jpg',
    tag: 'Education & Hifz',
    title: 'Modern Schooling Combined with Islamic Values',
    location: 'Jamia Masjid Study Hall',
    alt: 'Resident students studying the Holy Quran in rows at Dar-ul-Taqwa',
    motionScale: 'scale-[1.03]',
  },
  {
    image: '/images/computer-lab-students.jpg',
    tag: 'Modern Education',
    title: 'Dedicated Computer Lab & Academic Learning',
    location: 'Computer Lab',
    alt: 'Students learning on computers with an instructor at Dar-ul-Taqwa Computer Lab',
    motionScale: 'scale-[1.02]',
  },
  {
    image: '/images/campus-interior.jpg',
    tag: 'Campus Facilities',
    title: 'Pristine Architecture & Dedicated Learning Halls',
    location: 'Central Atrium',
    alt: 'Pristine marble interior of Dar-ul-Taqwa central hall',
    motionScale: 'scale-[1.02]',
  },
  {
    image: '/images/cricket-sports-team.jpg',
    tag: 'Student Life & Sports',
    title: 'A Safe, Joyful Home for 60 Resident Boys',
    location: 'Sports & Recreation',
    alt: 'Resident boys gathered together on the cricket field in matching uniforms',
    motionScale: 'scale-[1.03]',
  },
  {
    image: '/images/campus-building.jpg',
    tag: 'Sakhakot Campus',
    title: 'Jamia Masjid & Yateem Khana Dar-ul-Taqwa',
    location: 'Sakhakot, Malakand, KPK',
    alt: 'Dar-ul-Taqwa campus building and mosque exterior in Sakhakot',
    motionScale: 'scale-[1.02]',
  },
]

/**
 * TASK 15 — Refined Homepage Hero & Slideshow
 *
 * Implements:
 * - 7-second slide interval with 1.2-second buttery smooth crossfade
 * - Preloaded upcoming background images to eliminate blank frames or flash
 * - Calibrated Deep Navy left-to-right gradient overlay (90% left, 65% mid, 30% right)
 * - Strict typography hierarchy: White & Gold bold heading, #F1F5F9 17-18px body (max 600px width, line-height 1.6)
 * - Left-aligned common edge for headline, narrative, buttons, and stats
 * - Non-wrapping "Up to Grade 8" stat card with refined proportions and translucent styling
 * - Respects prefers-reduced-motion for accessibility
 * - Completely stationary foreground text, avoiding re-render shifts
 */
export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Preload all slideshow images on mount to prevent any blank frames or latency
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

  const goToSlide = (idx) => {
    setCurrentSlide(idx)
  }

  // Automatic slideshow transition: Exactly 7 seconds per slide
  useEffect(() => {
    const timer = setInterval(nextSlide, 7000)
    return () => clearInterval(timer)
  }, [nextSlide])

  // Current slide metadata for accessible controls
  const activeSlideInfo = useMemo(() => SLIDES[currentSlide], [currentSlide])

  return (
    <section
      className="relative overflow-hidden bg-[#0A243D] text-white select-none"
      aria-roledescription="carousel"
      aria-label="Dar-ul-Taqwa Highlights Slideshow"
    >
      {/* =========================================================================
          LAYER 1: BACKGROUND PHOTOGRAPHS (CROSSFADE & SUBTLE MOTION)
         ========================================================================= */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {SLIDES.map((slide, idx) => {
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
          LAYER 2: CALIBRATED DEEP NAVY OVERLAY
          Stronger gradient coverage on small mobile screens for crisp readability
         ========================================================================= */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0A243D]/95 via-[#10375C]/80 to-[#10375C]/55 md:from-[#0A243D]/90 md:via-[#10375C]/65 md:to-[#10375C]/30 pointer-events-none z-10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0A243D]/85 via-transparent to-[#0A243D]/30 pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* =========================================================================
          LAYER 3: FOREGROUND CONTENT (STATIONARY, COMMON LEFT-ALIGNED EDGE)
         ========================================================================= */}
      <div className="relative z-20 w-full py-8 sm:py-12 lg:py-16">
        <Container size="xl">
          <div className="max-w-[640px] text-left">
            {/* Operational Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#10375C]/65 backdrop-blur-md border border-[#0750A0]/50 shadow-md text-[11px] sm:text-xs font-semibold text-white mb-4 sm:mb-5 max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#FBCD08] animate-pulse shrink-0" />
              <span className="truncate">Residential Care & Education • Est. 2024</span>
            </div>

            {/* Headline with Crisp White & Logo Gold (#FBCD08) */}
            <h1
              className="text-[28px] min-[375px]:text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.12] mb-3 sm:mb-4"
              style={{ color: '#FFFFFF' }}
            >
              <span
                className="block text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
                style={{ color: '#FFFFFF' }}
              >
                A Home of Care.
              </span>
              <span
                className="block mt-1 text-[#FBCD08] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
                style={{ color: '#FBCD08' }}
              >
                A Future of Hope.
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p
              className="text-sm min-[375px]:text-[15px] sm:text-[17px] lg:text-[18px] font-normal leading-[1.6] max-w-[600px] mb-5 sm:mb-7 drop-shadow-[0_1px_5px_rgba(0,0,0,0.8)]"
              style={{ color: '#F1F5F9' }}
            >
              Established in 2024 in Sakhakot, Pakistan, Yateem Khana Dar-ul-Taqwa
              & The Orphans School System provides a safe residential home,
              education up to Grade 8, daily nutritious meals, and dedicated
              personal care, currently caring for 60 resident boys.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 mb-6 sm:mb-8">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[46px] rounded-xl font-bold text-sm bg-[#FBCD08] text-[#10375C] hover:bg-[#E5B804] active:bg-[#C99A04] shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/programs"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[46px] rounded-xl font-semibold text-sm bg-[#10375C]/65 hover:bg-[#10375C]/80 active:bg-[#10375C]/95 text-white border border-white/30 backdrop-blur-md shadow-xl hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[#FBCD08]" />
                <span>Our Programs</span>
              </Link>
            </div>

            {/* Statistics Cards — Responsive grid prevents any text overflow on 320px-380px phones */}
            <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2.5 sm:gap-4 max-w-[580px]">
              {/* Card 1: 60 Resident Boys */}
              <div className="bg-[#10375C]/65 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-white/15 shadow-lg text-left transition-all hover:bg-[#10375C]/75 min-w-0">
                <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#FBCD08] tracking-tight block drop-shadow-sm">
                  60
                </span>
                <span className="text-xs sm:text-sm text-white font-semibold block mt-1 leading-snug">
                  Resident Boys
                </span>
                <span className="text-[11px] text-slate-300 block mt-0.5 font-medium">
                  Currently Caring
                </span>
              </div>

              {/* Card 2: Education Up to Grade 8 */}
              <div className="bg-[#10375C]/65 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-white/15 shadow-lg text-left transition-all hover:bg-[#10375C]/75 min-w-0">
                <span className="text-base min-[480px]:text-lg sm:text-xl lg:text-2xl font-extrabold text-[#FBCD08] tracking-tight block drop-shadow-sm sm:whitespace-nowrap">
                  Up to Grade 8
                </span>
                <span className="text-xs sm:text-sm text-white font-semibold block mt-1 leading-snug">
                  School Education
                </span>
                <span className="text-[11px] text-slate-300 block mt-0.5 font-medium">
                  Modern & Islamic
                </span>
              </div>

              {/* Card 3: Founded in 2024 */}
              <div className="bg-[#10375C]/65 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-white/15 shadow-lg text-left transition-all hover:bg-[#10375C]/75 min-w-0">
                <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#FBCD08] tracking-tight block drop-shadow-sm">
                  2024
                </span>
                <span className="text-xs sm:text-sm text-white font-semibold block mt-1 leading-snug">
                  Founded in Sakhakot
                </span>
                <span className="text-[11px] text-slate-300 block mt-0.5 font-medium">
                  Malakand, KPK
                </span>
              </div>
            </div>
          </div>

          {/* =========================================================================
              SLIDESHOW BOTTOM CONTROLS & ACTIVE SCENE PILL
             ========================================================================= */}
          <div className="mt-7 sm:mt-10 pt-4 border-t border-white/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 max-w-full">
            {/* Active Slide Information */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 text-xs text-white min-w-0 w-full md:w-auto">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10375C]/75 backdrop-blur-md border border-[#0750A0]/50 text-[#FBCD08] font-mono text-[10px] font-bold shadow-md shrink-0">
                <Sparkles className="w-2.5 h-2.5" />
                <span>{activeSlideInfo.tag}</span>
              </span>

              <div className="flex items-center gap-1.5 text-white drop-shadow-sm min-w-0 font-medium text-xs">
                <MapPin className="w-3.5 h-3.5 text-[#FBCD08] shrink-0" />
                <span className="truncate">{activeSlideInfo.title}</span>
              </div>
            </div>

            {/* Slide Navigation Indicators & Arrows */}
            <div className="flex items-center justify-between sm:justify-end gap-3 w-full md:w-auto shrink-0">
              {/* Pagination Indicators */}
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
                {SLIDES.map((slide, idx) => {
                  const isActive = idx === currentSlide
                  return (
                    <button
                      key={slide.image}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'w-7 bg-[#FBCD08] shadow-sm'
                          : 'w-2.5 bg-white/45 hover:bg-white/80'
                      }`}
                      aria-label={`Go to slide ${idx + 1}: ${slide.tag}`}
                      aria-current={isActive}
                    />
                  )
                })}
              </div>

              <div className="flex items-center gap-2.5">
                {/* Slide Counter */}
                <div className="text-[11px] font-mono text-white/80 drop-shadow-sm">
                  <span className="text-white font-bold">0{currentSlide + 1}</span>{' '}
                  /{' '}
                  <span>0{SLIDES.length}</span>
                </div>

                {/* Prev / Next Arrows */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    className="w-9 h-9 rounded-full bg-[#10375C]/75 hover:bg-[#10375C] active:bg-[#0750A0] border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    className="w-9 h-9 rounded-full bg-[#10375C]/75 hover:bg-[#10375C] active:bg-[#0750A0] border border-white/25 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
