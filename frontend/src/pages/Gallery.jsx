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
 * - Category filter tabs across 6 institutional categories + dedicated Video Features filter
 * - Full authentic photo gallery & playable HTML5 video lightbox modal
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
    if (selectedCategory === 'videos') return item.type === 'video'
    return item.category === selectedCategory
  })

  // Keyboard accessibility & body scroll lock for lightbox modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModalItem(null)
      }
    }
    if (activeModalItem) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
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
              Explore authentic photographs and video highlights from our classrooms, Jamia Masjid, dining hall, sports field, and campus life in Sakhakot.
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
                Sakhakot Campus Archive
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          CATEGORY FILTER TABS (Synced to Navbar h-16 sm:h-20)
         ========================================================================= */}
      <section className="py-3.5 sm:py-5 border-b border-[#E8E5DD] bg-white/95 backdrop-blur-sm sticky top-16 sm:top-20 z-30 shadow-2xs">
        <Container size="xl">
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center justify-start lg:justify-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
            {GALLERY_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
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
              const previewSrc = isVideo ? item.thumbnail : item.src

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E8E5DD] shadow-xs hover:border-[#0750A0]/40 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card Media Container */}
                  <div>
                    {item.src && previewSrc ? (
                      <button
                        type="button"
                        onClick={() => setActiveModalItem(item)}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A243D] block cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0750A0]"
                        aria-label={isVideo ? `Watch video: ${item.title}` : `View photo: ${item.title}`}
                      >
                        <img
                          src={previewSrc}
                          alt={item.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />

                        {isVideo && (
                          <>
                            <div
                              className="absolute inset-0 bg-[#10375C]/35 group-hover:bg-[#10375C]/25 transition-colors"
                              aria-hidden="true"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="w-14 h-14 rounded-full bg-[#FBCD08] text-[#10375C] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                                <Play className="w-6 h-6 fill-current ml-0.5" />
                              </span>
                            </div>
                          </>
                        )}

                        {/* Media Type Badge */}
                        <div className="absolute top-3 end-3 bg-white/95 backdrop-blur-xs text-[#0750A0] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#E8E5DD] shadow-2xs font-mono uppercase inline-flex items-center gap-1">
                          {isVideo ? (
                            <>
                              <Video className="w-3 h-3" />
                              <span>VIDEO</span>
                            </>
                          ) : (
                            <>
                              <Camera className="w-3 h-3" />
                              <span>PHOTO</span>
                            </>
                          )}
                        </div>
                      </button>
                    ) : (
                      /* Fallback Visual Placeholder Slot */
                      <div className="relative aspect-[16/10] w-full bg-[#EEF4FB] border-b border-[#E8E5DD] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#0750A0_1px,transparent_1px)] [background-size:16px_16px]" />
                        <div className="relative z-10 w-14 h-14 rounded-2xl bg-white text-[#0750A0] flex items-center justify-center shadow-xs border border-[#E8E5DD] mb-2.5">
                          {isVideo ? <Video className="w-6 h-6" /> : <Camera className="w-6 h-6" />}
                        </div>
                        <span className="relative z-10 text-xs font-bold text-[#10375C] tracking-tight">
                          {item.placeholderLabel}
                        </span>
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
                        {isVideo ? (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Watch Video</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Photo</span>
                          </>
                        )}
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
          ACCESSIBLE DETAIL & VIDEO PLAYER LIGHTBOX MODAL
         ========================================================================= */}
      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs transition-opacity"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90dvh] overflow-y-auto p-4 sm:p-7 shadow-2xl border border-[#E8E5DD] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <span className="text-[11px] sm:text-xs font-semibold text-[#0750A0] uppercase tracking-wider font-mono block">
                  {activeModalItem.categoryLabel} • {activeModalItem.type.toUpperCase()}
                </span>
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-[#10375C] leading-snug">
                  {activeModalItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-xl text-[#536471] hover:text-[#10375C] hover:bg-[#F8F7F3] transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Real Photo / Video Player Area inside Modal */}
            {activeModalItem.src ? (
              <div className="relative w-full rounded-xl overflow-hidden bg-[#0A243D] border border-[#E8E5DD]">
                {activeModalItem.type === 'video' ? (
                  <video
                    key={activeModalItem.src}
                    src={activeModalItem.src}
                    poster={activeModalItem.thumbnail || undefined}
                    controls
                    autoPlay
                    playsInline
                    className="w-full aspect-video max-h-[55dvh] object-contain bg-black"
                  >
                    Your browser does not support video playback.
                  </video>
                ) : (
                  <img
                    src={activeModalItem.src}
                    alt={activeModalItem.alt}
                    className="w-full max-h-[55dvh] sm:max-h-[62dvh] object-contain bg-[#0A243D]"
                  />
                )}
              </div>
            ) : (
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
              </div>
            )}

            <p className="text-sm text-[#536471] leading-relaxed">
              {activeModalItem.description}
            </p>

            <div className="p-3.5 rounded-xl bg-[#F8F7F3] border border-[#E8E5DD] space-y-1 text-xs text-[#536471]">
              <div className="flex items-center gap-1.5 font-semibold text-[#10375C]">
                <CheckCircle2 className="w-4 h-4 text-[#0750A0]" />
                <span>Verified Institutional Media • Sakhakot Campus</span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#798A99]">
                All photographs and videos are published under institutional supervision in accordance with Dar-ul-Taqwa child safeguarding guidelines.
              </p>
            </div>

            <div className="pt-1 flex justify-end">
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
