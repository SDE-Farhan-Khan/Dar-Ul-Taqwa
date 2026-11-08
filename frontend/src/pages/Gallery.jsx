import { useState, useEffect } from 'react'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
} from '../data/galleryData'
import {
  Camera,
  Video,
  Play,
  X,
  Eye,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'

/**
 * Public Gallery Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 *
 * Architecture:
 * - Data-driven model from `galleryData.js`
 * - Category filter tabs across 6 institutional categories
 * - Media-ready placeholder containers prepared for original photographs & videos
 * - Accessible detail modal dialog (with Escape key support)
 * - Strict adherence to child privacy & institutional safeguarding guidelines
 */
export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeModalItem, setActiveModalItem] = useState(null)

  // Filter items: only publicly approved items matching selected category
  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (!item.isApproved) return false
    if (selectedCategory === 'all') return true
    return item.category === selectedCategory
  })

  // Keyboard accessibility for modal (Close on Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModalItem(null)
      }
    }
    if (activeModalItem) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeModalItem])

  return (
    <div className="bg-[#F8F7F3] text-[#243447]">
      {/* =========================================================================
          HERO SECTION
         ========================================================================= */}
      <section className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-[#E8E5DD]">
        <Container size="xl">
          <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-5">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E5DD] shadow-2xs text-xs font-semibold text-[#0750A0] tracking-wider uppercase font-mono">
              <span className="w-2 h-2 rounded-full bg-[#0750A0]" />
              <span>OUR GALLERY</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
              Moments of Hope
            </h1>

            {/* Purpose Narrative */}
            <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto">
              Explore the learning environment, facilities, and activities that support the children at Dar-ul-Taqwa.
            </p>

            {/* Factual Sub-Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
              <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                6 Institutional Categories
              </span>
              <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                Photographs & Video Features
              </span>
              <span className="px-3 py-1 rounded-lg bg-white border border-[#E8E5DD]">
                Child Protection Aligned
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          CATEGORY FILTER TABS
         ========================================================================= */}
      <section className="py-6 sm:py-8 border-b border-[#E8E5DD] bg-white sticky top-20 z-30 shadow-2xs">
        <Container size="xl">
          <div className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {GALLERY_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0750A0] text-white border-[#0750A0] shadow-xs font-semibold'
                      : 'bg-[#F8F7F3] text-[#536471] border-[#E8E5DD] hover:bg-[#EEF4FB] hover:text-[#0750A0]'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================================
          RESPONSIVE GALLERY GRID
         ========================================================================= */}
      <section className="py-12 sm:py-16 lg:py-20">
        <Container size="xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {filteredItems.map((item) => {
              const isVideo = item.type === 'video'

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E8E5DD] shadow-xs hover:border-[#0750A0]/40 transition-colors flex flex-col justify-between overflow-hidden"
                >
                  {/* Card Media Container */}
                  <div>
                    {item.src ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4FB]">
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      /* Media-Ready Visual Placeholder Slot */
                      <div className="relative aspect-[16/10] w-full bg-[#EEF4FB] border-b border-[#E8E5DD] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                        {/* Architectural dot grid */}
                        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#0750A0_1px,transparent_1px)] [background-size:16px_16px]" />

                        {/* Centered Graphic Icon Badge */}
                        <div className="relative z-10 w-14 h-14 rounded-2xl bg-white text-[#0750A0] flex items-center justify-center shadow-xs border border-[#E8E5DD] mb-2.5">
                          {isVideo ? (
                            <div className="flex items-center justify-center">
                              <Video className="w-6 h-6" />
                            </div>
                          ) : (
                            <Camera className="w-6 h-6" />
                          )}
                        </div>

                        {/* Title & Placeholder Note */}
                        <span className="relative z-10 text-xs font-bold text-[#10375C] tracking-tight">
                          {item.placeholderLabel}
                        </span>
                        <span className="relative z-10 text-[10px] text-[#798A99] mt-0.5 font-medium">
                          Reserved for Verified Media
                        </span>

                        {/* Media Type Badge */}
                        <div className="absolute top-3 end-3 bg-white/95 backdrop-blur-xs text-[#0750A0] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#E8E5DD] shadow-2xs font-mono uppercase">
                          {isVideo ? 'VIDEO' : 'PHOTO'}
                        </div>
                      </div>
                    )}

                    {/* Card Content Area */}
                    <div className="p-5 sm:p-6 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#0750A0] uppercase tracking-wider font-mono bg-[#EEF4FB] px-2.5 py-0.5 rounded-md">
                          {item.categoryLabel}
                        </span>
                      </div>

                      <h2 className="text-lg font-bold tracking-tight text-[#10375C] leading-snug">
                        {item.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-[#536471] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
                    <div className="pt-3 border-t border-[#E8E5DD] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveModalItem(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0750A0] hover:text-[#10375C] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Details</span>
                      </button>

                      <span className="text-[11px] font-mono text-[#798A99]">
                        Dar-ul-Taqwa Sakhakot
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* =========================================================================
          CHILD PROTECTION & PRIVACY COMMITMENT
         ========================================================================= */}
      <section className="py-12 sm:py-16 bg-white border-t border-[#E8E5DD]">
        <Container size="xl">
          <div className="max-w-4xl mx-auto rounded-3xl p-6 sm:p-8 bg-[#F8F7F3] border border-[#E8E5DD] flex flex-col md:flex-row items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-white text-[#0750A0] flex items-center justify-center shrink-0 border border-[#E8E5DD] shadow-xs">
              <ShieldCheck className="w-7 h-7" />
            </div>

            <div className="space-y-1.5 text-center md:text-start flex-1">
              <h2 className="text-lg font-bold text-[#10375C] tracking-tight">
                Child Protection & Privacy Safeguards
              </h2>
              <p className="text-xs sm:text-sm text-[#536471] leading-relaxed">
                Yateem Khana Dar-ul-Taqwa adheres strictly to child safeguarding principles. All photography and videography of resident children are managed under supervised institutional consent. Personal names and private details are never published online.
              </p>
            </div>

            <div className="shrink-0">
              <Button variant="forest" size="sm" href="/about">
                Learn About Our Care
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          ACCESSIBLE DETAIL MODAL
         ========================================================================= */}
      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs transition-opacity"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E8E5DD] space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono">
                  {activeModalItem.categoryLabel} • {activeModalItem.type.toUpperCase()}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#10375C]">
                  {activeModalItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="p-1.5 rounded-lg text-[#536471] hover:text-[#10375C] hover:bg-[#F8F7F3] transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Media Area inside Modal */}
            <div className="relative aspect-[16/10] w-full rounded-xl bg-[#EEF4FB] border border-[#E8E5DD] flex flex-col items-center justify-center text-center p-6 overflow-hidden">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#0750A0_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10 w-12 h-12 rounded-xl bg-white text-[#0750A0] flex items-center justify-center shadow-xs border border-[#E8E5DD] mb-2">
                {activeModalItem.type === 'video' ? (
                  <Play className="w-6 h-6 text-[#0750A0] ml-0.5" />
                ) : (
                  <Camera className="w-6 h-6" />
                )}
              </div>
              <span className="relative z-10 text-xs font-bold text-[#10375C]">
                {activeModalItem.placeholderLabel}
              </span>
              <span className="relative z-10 text-[10px] text-[#798A99] mt-0.5">
                Official Media Placeholder • Sakhakot Campus
              </span>
            </div>

            <p className="text-sm text-[#536471] leading-relaxed">
              {activeModalItem.description}
            </p>

            <div className="p-3.5 rounded-xl bg-[#F8F7F3] border border-[#E8E5DD] space-y-1 text-xs text-[#536471]">
              <div className="flex items-center gap-1.5 font-semibold text-[#10375C]">
                <CheckCircle2 className="w-4 h-4 text-[#0750A0]" />
                <span>Publication Policy</span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#798A99]">
                Original photographs and institutional videos are reviewed under child protection protocols before public display.
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <Button
                variant="forest"
                size="sm"
                onClick={() => setActiveModalItem(null)}
              >
                Close Preview
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

