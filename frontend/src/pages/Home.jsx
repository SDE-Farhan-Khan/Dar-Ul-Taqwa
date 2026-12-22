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

/**
 * Public Homepage for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 *
 * Enriched with three concise, focused sections:
 * 1. Hero Section (HomeHero)
 * 2. Section One — Our Programs (Care That Makes a Difference)
 * 3. Section Two — Our School (Education for a Brighter Tomorrow)
 * 4. Section Three — Support Our Mission (Together, We Can Make a Difference)
 */
export default function Home() {
  const programsPreview = [
    {
      title: 'Residential Care',
      description:
        'A safe, caring home with accommodation, daily essentials, and personal support.',
      icon: HomeIcon,
    },
    {
      title: 'Modern Education',
      description:
        'Quality education up to Grade 8, supporting knowledge, confidence, and academic growth.',
      icon: GraduationCap,
    },
    {
      title: 'Islamic Education',
      description:
        'Quran learning, Islamic studies, moral values, and character development.',
      icon: BookMarked,
    },
    {
      title: 'Food & Nutrition',
      description:
        "Nutritious daily meals to support the children's health and well-being.",
      icon: Utensils,
    },
    {
      title: 'Healthcare & Basic Needs',
      description:
        'Medical support, clothing, hygiene essentials, and everyday necessities.',
      icon: HeartPulse,
    },
    {
      title: 'Activities & Development',
      description:
        'Sports, creative learning, talent development, and community activities.',
      icon: Trophy,
    },
  ]

  return (
    <div>
      {/* Existing Verified Hero Section */}
      <HomeHero />

      {/* =========================================================================
          SECTION ONE — OUR PROGRAMS PREVIEW
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-y border-[#E8E5DD]">
        <Container size="xl">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F8F7F3] border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
              <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
              <span>OUR PROGRAMS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              Care That Makes a Difference
            </h2>

            <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
              Our programs provide residential care, education, nutrition, healthcare, and opportunities for personal development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {programsPreview.map((prog) => {
              const IconComp = prog.icon
              return (
                <div
                  key={prog.title}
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
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Explore Our Programs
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
            {/* Left Column: Heading, Narrative & Action */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
                <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
                <span>OUR SCHOOL</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#10375C] leading-snug">
                Education for a Brighter Tomorrow
              </h2>

              <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Combining modern education up to Grade 8 with Islamic learning and character development, Dar-ul-Taqwa helps children build knowledge, confidence, and positive values.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Button
                  variant="forest"
                  size="lg"
                  href="/school"
                  className="w-full sm:w-auto"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                >
                  Discover Our School
                </Button>
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
                <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                  Education up to Grade 8
                </span>
                <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                  Modern & Islamic Curriculum
                </span>
                <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                  Dedicated Physical Classrooms
                </span>
              </div>
            </div>

            {/* Right Column: Authentic Dar-ul-Taqwa Learning Environment Photography */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-2xl bg-white p-3 sm:p-3.5 border border-[#E8E5DD] shadow-md">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0A243D] border border-[#E8E5DD]">
                    <img
                      src="/images/computer-lab-students.jpg"
                      alt="Resident students learning with an instructor in the Dar-ul-Taqwa Computer Lab"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#10375C]/85 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />

                    <div className="absolute top-3 end-3 bg-white/95 backdrop-blur-xs text-[#10375C] text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-[#E8E5DD] shadow-2xs font-mono">
                      ACADEMICS
                    </div>

                    <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 text-white">
                      <div>
                        <span className="text-xs font-bold block leading-tight">
                          Modern & Islamic Learning
                        </span>
                        <span className="text-[11px] text-slate-200 block">
                          Dar-ul-Taqwa Computer Lab • Sakhakot Campus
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
                TOGETHER WE CAN
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                Together, We Can Make a Difference
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Your support helps provide education, accommodation, nutritious meals, healthcare, and essential care for children at Dar-ul-Taqwa.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
              <Button
                variant="terracotta"
                size="lg"
                href="/support-us"
                className="w-full sm:w-auto justify-center"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Support Our Mission
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/contact"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
              >
                Contact Us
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
