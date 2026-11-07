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

/**
 * Public About Us Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 *
 * Implements:
 * 1. Hero Section (Aangan Care inspired 2-column layout with educational placeholder)
 * 2. Our Story (Established 2024 in Sakhakot, factual narrative without unverified claims)
 * 3. Our Mission (Clean, readable mission statement)
 * 4. Our Vision (Vision statement featuring "Every Orphan Deserves a Better Future.")
 * 5. Our Core Values (4 consistent cards with Lucide icons)
 * 6. Our Commitment & CTA (Residential care, education, moral development, well-being)
 */
export default function About() {
  const coreValues = [
    {
      title: 'Compassion and Care',
      icon: HeartHandshake,
      description:
        'Treating every child with familial warmth, empathy, and continuous emotional support, ensuring every resident boy feels safe, loved, and valued.',
    },
    {
      title: 'Quality Education',
      icon: GraduationCap,
      description:
        'Providing structured formal academic schooling up to Grade 8, building foundational literacy, critical thinking, and intellectual confidence.',
    },
    {
      title: 'Islamic Values and Character',
      icon: Compass,
      description:
        'Cultivating moral integrity, spiritual grounding, honest conduct, and civic duty through daily Islamic guidance, ethical mentorship, and Quranic education.',
    },
    {
      title: 'Dignity and Responsibility',
      icon: ShieldCheck,
      description:
        'Safeguarding the personal dignity, privacy, and self-worth of every child while fostering personal responsibility, discipline, and future leadership.',
    },
  ]

  const commitments = [
    {
      title: 'Safe Residential Sanctuary',
      icon: Home,
      text: 'Secure, hygienic dormitory accommodation with clean bedding, 24/7 adult supervision, and a peaceful domestic setting.',
    },
    {
      title: 'Formal Academic Schooling',
      icon: GraduationCap,
      text: 'Comprehensive education up to Grade 8 with physical classrooms, textbooks, stationery, and qualified teaching staff.',
    },
    {
      title: 'Nutritious Meals & Dining',
      icon: Utensils,
      text: 'Three wholesome, freshly prepared daily meals designed to meet the nutritional requirements of growing young boys.',
    },
    {
      title: 'Healthcare & Well-being',
      icon: HeartPulse,
      text: 'Routine health checkups, preventative hygiene education, clean drinking water, and timely medical attention.',
    },
    {
      title: 'Moral & Spiritual Mentorship',
      icon: Sparkles,
      text: 'Daily Quranic study, ethical Islamic teachings, character building, and social responsibility in a respectful brotherhood.',
    },
  ]

  return (
    <div className="bg-[#F8F7F3] text-[#243447]">
      {/* =========================================================================
          1. HERO SECTION (Inspired by Aangan Care reference)
         ========================================================================= */}
      <section className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-[#E8E5DD]">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Heading & Narrative */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-start">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
                <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
                <span>ABOUT DAR-UL-TAQWA</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
                More Than a Shelter.{' '}
                <span className="block mt-1 text-[#0750A0]">
                  A Foundation for Life.
                </span>
              </h1>

              {/* Short Purpose Introduction */}
              <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto lg:mx-0">
                <strong className="font-semibold text-[#10375C]">
                  Yateem Khana Dar-ul-Taqwa & The Orphans School System
                </strong>{' '}
                was established in 2024 in Sakhakot, Pakistan. We are dedicated to providing orphan children with a secure residential sanctuary, comprehensive formal education up to Grade 8, Islamic values, wholesome nutrition, and the personal care needed to thrive with dignity and purpose.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Button
                  variant="forest"
                  size="lg"
                  href="/#programs"
                  className="w-full sm:w-auto"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                >
                  Our Programs
                </Button>

                <Button
                  variant="terracotta"
                  size="lg"
                  href="/#support-us"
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
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  }
                >
                  Support Our Mission
                </Button>
              </div>
            </div>

            {/* Right Column: Educational / Institutional Photograph */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-2xl bg-white p-3 sm:p-3.5 border border-[#E8E5DD] shadow-md">
                  <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#EEF4FB] border border-[#E8E5DD]">
                    {/* Educational Classroom Setting Placeholder */}
                    <img
                      src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80"
                      alt="Boys engaged in academic learning (illustrative educational placeholder)"
                      className="w-full h-full object-cover rounded-xl"
                      loading="eager"
                    />

                    {/* Gradient Overlay for Legibility */}
                    <div
                      className="absolute inset-0 rounded-xl bg-gradient-to-t from-[#10375C]/90 via-[#10375C]/20 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Badge: Top Right */}
                    <div className="absolute top-3 end-3 bg-white/95 backdrop-blur-xs text-[#10375C] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#E8E5DD] shadow-sm">
                      📍 Sakhakot, KPK
                    </div>

                    {/* Badge: Top Left */}
                    <div className="absolute top-3 start-3 bg-[#10375C]/90 backdrop-blur-xs text-white text-[11px] font-medium px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 border border-white/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08]" />
                      <span>Care & Education</span>
                    </div>

                    {/* Bottom Honest Attribution Notice */}
                    <div className="absolute bottom-3 inset-x-3 bg-white/95 backdrop-blur-xs rounded-lg p-2.5 sm:p-3 border border-[#E8E5DD] shadow-sm space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#10375C]">
                          Educational Environment
                        </span>
                        <span className="text-[10px] uppercase font-mono font-bold text-[#8F7200] bg-[#FEFAEB] px-2 py-0.5 rounded border border-[#FBCD08]/40">
                          Illustrative
                        </span>
                      </div>
                      <p className="text-[10.5px] text-[#536471] leading-tight">
                        Placeholder image representing classroom study. Official photographs of Dar-ul-Taqwa facilities and students will be published upon verified institutional consent.
                      </p>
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
              BACKGROUND & ORIGINS
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              Our Story
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#536471] leading-relaxed text-justify sm:text-start">
              <p>
                <strong className="text-[#10375C] font-semibold">Dar-ul-Taqwa</strong> was founded in 2024 in Sakhakot, Khyber Pakhtunkhwa, to address the profound challenges faced by orphan children in the region. In many vulnerable communities, losing a father or primary provider abruptly halts a young boy's schooling and deprives him of nutritional security, emotional mentorship, and safe shelter.
              </p>
              <p>
                Recognizing that real transformation requires more than temporary handouts, Dar-ul-Taqwa was established as an integrated institution combining full residential care, formal curriculum schooling up to Grade 8, Islamic moral upbringing, and daily welfare support.
              </p>
              <p>
                The institution currently provides a caring residential home for 60 boys. Every resident is supported with safe dormitory housing, physical classroom instruction, three balanced daily meals, clean clothing, and healthcare monitoring. Admissions are conducted through physical application forms and in-person assessments, ensuring support reaches children who need it most.
              </p>
            </div>

            {/* Factual Information Grid (strictly verified details only) */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
              <div className="p-3.5 rounded-xl bg-[#F8F7F3] border border-[#E8E5DD]">
                <span className="text-xs font-medium text-[#798A99] block">Founded</span>
                <span className="text-lg sm:text-xl font-bold text-[#10375C] block mt-0.5">2024</span>
                <span className="text-[10px] text-[#536471] block mt-0.5">Sakhakot, KPK</span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8F7F3] border border-[#E8E5DD]">
                <span className="text-xs font-medium text-[#798A99] block">Current Residents</span>
                <span className="text-lg sm:text-xl font-bold text-[#10375C] block mt-0.5">60 Boys</span>
                <span className="text-[10px] text-[#536471] block mt-0.5">Full Residential</span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8F7F3] border border-[#E8E5DD]">
                <span className="text-xs font-medium text-[#798A99] block">Education</span>
                <span className="text-lg sm:text-xl font-bold text-[#10375C] block mt-0.5">Grade 1–8</span>
                <span className="text-[10px] text-[#536471] block mt-0.5">Modern & Islamic</span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8F7F3] border border-[#E8E5DD]">
                <span className="text-xs font-medium text-[#798A99] block">Admissions</span>
                <span className="text-lg sm:text-xl font-bold text-[#10375C] block mt-0.5">Manual</span>
                <span className="text-[10px] text-[#536471] block mt-0.5">Physical Campus Forms</span>
              </div>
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
              GUIDING PRINCIPLES
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              Our Mission & Vision
            </h2>
            <p className="text-sm sm:text-base text-[#536471]">
              The core convictions that direct every decision, classroom hour, and care initiative at Dar-ul-Taqwa.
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
                    PURPOSE IN ACTION
                  </span>
                  <h3 className="text-2xl font-bold text-[#10375C]">Our Mission</h3>
                </div>

                <blockquote className="text-base sm:text-lg text-[#10375C] font-medium leading-relaxed border-s-4 border-[#0750A0] ps-4 py-1 italic bg-[#EEF4FB]/50 rounded-e-lg">
                  "To provide orphan and underprivileged children with a safe home, quality education, Islamic teachings, proper care, and opportunities to build a better future."
                </blockquote>

                <p className="text-sm text-[#536471] leading-relaxed">
                  We turn this mission into daily reality by maintaining dedicated residential supervision, qualified teachers in physical classrooms, structured health and nutrition routines, and genuine compassion that helps each child overcome hardship.
                </p>
              </div>

              <div className="pt-2 border-t border-[#E8E5DD] flex items-center gap-2 text-xs font-medium text-[#0750A0]">
                <CheckCircle2 className="w-4 h-4 text-[#0750A0] shrink-0" />
                <span>Safe Home • Quality Schooling • Moral Guidance</span>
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
                    OUR LONG-TERM ASPIRATION
                  </span>
                  <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                </div>

                <blockquote className="text-base sm:text-lg text-white font-medium leading-relaxed border-s-4 border-[#FBCD08] ps-4 py-1 italic bg-white/5 rounded-e-lg">
                  "To create a society where every orphan child has access to care, protection, education, dignity, and opportunities for success."
                </blockquote>

                <p className="text-sm text-slate-300 leading-relaxed">
                  We envision a community where an orphan child's future is not limited by circumstances of birth or early loss, but propelled by sound learning, ethical leadership, and self-sufficiency.
                </p>
              </div>

              {/* Required Statement Callout */}
              <div className="pt-4 border-t border-white/15">
                <div className="p-3.5 rounded-xl bg-white/10 border border-[#FBCD08]/40 text-center">
                  <p className="text-sm sm:text-base font-bold text-[#FBCD08] tracking-wide">
                    "Every Orphan Deserves a Better Future."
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
              STANDARDS OF CARE
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
              Our Core Values
            </h2>
            <p className="text-sm sm:text-base text-[#536471]">
              Four foundational pillars that govern our institutional ethos, care environment, and student interactions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val) => {
              const IconComp = val.icon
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
                      Core Commitment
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
            {/* Left: Detailed Commitment Breakdown */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
                  DEDICATED SERVICE
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#10375C]">
                  Our Ongoing Commitment
                </h2>
                <p className="text-sm sm:text-base text-[#536471] leading-relaxed">
                  At Dar-ul-Taqwa, we commit ourselves to the holistic well-being of every orphan in our charge. We focus on continuous improvement across five critical dimensions:
                </p>
              </div>

              <div className="space-y-3.5">
                {commitments.map((item) => {
                  const ItemIcon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="bg-white p-4 rounded-xl border border-[#E8E5DD] flex items-start gap-3.5 shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#EEF4FB] text-[#0750A0] flex items-center justify-center shrink-0 mt-0.5">
                        <ItemIcon className="w-4.5 h-4.5" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-sm font-bold text-[#10375C]">{item.title}</h4>
                        <p className="text-xs text-[#536471] leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right: Call to Action Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#10375C] text-white rounded-2xl p-7 sm:p-9 border border-[#10375C] shadow-xl space-y-6 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#FBCD08] text-[#10375C] flex items-center justify-center mx-auto shadow-sm">
                  <HeartHandshake className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    Partner With Our Mission
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Every child deserves a secure home, nutritious meals, and quality education. Discover how you can visit our campus, learn about our academic programs, or support a resident boy's schooling.
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <Button
                    variant="terracotta"
                    size="md"
                    href="/#support-us"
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
                      >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    }
                  >
                    Support Our Mission
                  </Button>

                  <Button
                    variant="outline"
                    size="md"
                    href="/#programs"
                    className="w-full justify-center !border-white/30 !text-white hover:!bg-white/10"
                    iconRight={<ArrowRight className="w-4 h-4" />}
                  >
                    Explore Our Programs
                  </Button>
                </div>

                <p className="text-[11px] text-slate-400 pt-1">
                  Yateem Khana Dar-ul-Taqwa • Sakhakot, Malakand, KPK, Pakistan
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}

