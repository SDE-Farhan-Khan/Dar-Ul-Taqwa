import Container from '../components/common/Container'
import Button from '../components/common/Button'
import {
  GraduationCap,
  BookMarked,
  School as SchoolIcon,
  Trophy,
  ArrowRight,
} from 'lucide-react'

/**
 * Public Our School Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 *
 * Confirmed institutional facts:
 * - Founded in 2024 in Sakhakot, Malakand, KPK, Pakistan
 * - Currently caring for 60 resident boys (all residential)
 * - Education provided up to Grade 8 (dual modern & Islamic curriculum)
 * - Admissions handled manually through physical forms at campus
 * - Moral development and character education prioritized
 */
export default function School() {
  const highlights = [
    {
      title: 'Modern Education',
      description:
        'Quality school education up to Grade 8, supporting knowledge, confidence, and academic growth.',
      icon: GraduationCap,
      image: '/images/computer-lab-students.jpg',
      alt: 'Students learning digital skills in the Dar-ul-Taqwa Computer Lab',
    },
    {
      title: 'Islamic Education',
      description:
        'Quran learning, Islamic studies, moral guidance, and character development.',
      icon: BookMarked,
      image: '/images/quran-study-hall.jpg',
      alt: 'Resident students studying the Holy Quran in rows inside the Jamia Masjid hall',
    },
    {
      title: 'Learning Environment',
      description:
        'A supportive educational setting that encourages learning, discipline, and personal growth.',
      icon: SchoolIcon,
      image: '/images/students-study-rows.jpg',
      alt: 'Resident boys focused on their daily studies in organized classroom rows',
    },
    {
      title: 'Activities & Development',
      description:
        'Educational activities, recreation, and opportunities for students to develop their abilities.',
      icon: Trophy,
      image: '/images/prize-winners-group.jpg',
      alt: 'Dar-ul-Taqwa students proudly holding their academic and speech competition trophies',
    },
  ]

  return (
    <div className="bg-[#F8F7F3] text-[#243447]">
      {/* =========================================================================
          SECTION A — HERO
         ========================================================================= */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-[#E8E5DD]">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Heading, Narrative & Action */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-start">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
                <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
                <span>OUR SCHOOL</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-[28px] min-[375px]:text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
                Education for a Brighter Tomorrow
              </h1>

              {/* Narrative Description */}
              <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-xl mx-auto lg:mx-0">
                At Dar-ul-Taqwa, we combine modern education with Islamic learning and character development to help children build knowledge, confidence, and a brighter future.
              </p>

              {/* Action Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Button
                  variant="forest"
                  size="lg"
                  href="/programs"
                  className="w-full sm:w-auto"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                >
                  Explore Our Programs
                </Button>
              </div>

              {/* Confirmed Quick Badges */}
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
                <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                  Education up to Grade 8
                </span>
                <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                  Currently Caring for 60 Resident Boys
                </span>
                <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                  Sakhakot, Pakistan
                </span>
              </div>
            </div>

            {/* Right Column: Authentic Classroom & Teacher Guidance Photography */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-2xl bg-white p-3 sm:p-3.5 border border-[#E8E5DD] shadow-md">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0A243D] border border-[#E8E5DD]">
                    <img
                      src="/images/classroom-teacher-guidance.jpg"
                      alt="Teacher guiding resident boys during daily study sessions at Dar-ul-Taqwa, Sakhakot"
                      className="w-full h-full object-cover"
                      loading="eager"
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#10375C]/85 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Corner Tag */}
                    <div className="absolute top-3 end-3 bg-white/95 backdrop-blur-xs text-[#10375C] text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-[#E8E5DD] shadow-2xs font-mono">
                      ACADEMICS
                    </div>

                    {/* Caption */}
                    <div className="absolute bottom-3 inset-x-3 text-white">
                      <span className="text-xs font-bold block leading-tight">
                        Guided Learning & Mentorship
                      </span>
                      <span className="text-[11px] text-slate-200 block">
                        Dedicated educators supporting resident students • Sakhakot
                      </span>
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
              CURRICULUM & CARE
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              Educational Highlights
            </h2>
            <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
              Our academic model blends essential modern subjects with timeless Islamic ethics in a supportive residential setting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch max-w-5xl mx-auto">
            {highlights.map((item) => {
              const IconComp = item.icon
              return (
                <div
                  key={item.title}
                  className="bg-[#F8F7F3] rounded-2xl border border-[#E8E5DD] hover:border-[#0750A0]/40 transition-colors flex flex-col overflow-hidden shadow-2xs"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A243D] border-b border-[#E8E5DD]">
                    <img
                      src={item.image}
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
                INSTITUTIONAL COMMITMENT
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                Dedicated to Educational Excellence & Moral Growth
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                At Dar-ul-Taqwa, every child receives personalized attention in a structured, values-driven environment. We are committed to nurturing boys who are academically capable, ethically grounded, and prepared to serve their communities.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
              <Button
                variant="terracotta"
                size="lg"
                href="/programs"
                className="w-full sm:w-auto justify-center"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                View Care Programs
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/about"
                className="w-full sm:w-auto justify-center !border-white/30 !text-white hover:!bg-white/10"
              >
                About Dar-ul-Taqwa
              </Button>
            </div>

            <div className="pt-3 border-t border-white/10 text-xs text-slate-400 space-y-1">
              <p>
                <strong className="text-slate-300">Admissions Note:</strong> Student admissions are handled manually through physical forms at our campus in Sakhakot.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}

