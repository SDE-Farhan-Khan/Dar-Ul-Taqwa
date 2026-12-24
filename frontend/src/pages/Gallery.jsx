import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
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
} from 'lucide-react'

const INITIAL_VISIBLE_COUNT = 9
const LOAD_MORE_STEP = 9

/**
 * Public Gallery Page for Yateem Khana Dar-ul-Taqwa & The Orphans School System, Sakhakot.
 * Fully localized in English (LTR) and Urdu (RTL), preserving all original media & lightbox features.
 */
export default function Gallery() {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT)
  const [activeModalItem, setActiveModalItem] = useState(null)

  const badges = t('gallery.badges', { returnObjects: true })

  // Filter items: only publicly approved items matching selected category
  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (!item.isApproved) return false
    if (selectedCategory === 'all') return true
    if (selectedCategory === 'videos') return item.type === 'video'
    return item.category === selectedCategory
  })

  const visibleItems = filteredItems.slice(0, visibleCount)
  const hasMoreItems = visibleCount < filteredItems.length

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId)
    setVisibleCount(INITIAL_VISIBLE_COUNT)
  }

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

  const getLocalizedItem = (item) => ({
    ...item,
    title: t(`gallery.items.${item.id}.title`, { defaultValue: item.title }),
    description: t(`gallery.items.${item.id}.description`, {
      defaultValue: item.description,
    }),
    alt: t(`gallery.items.${item.id}.alt`, { defaultValue: item.alt }),
    placeholderLabel: t(`gallery.items.${item.id}.placeholderLabel`, {
      defaultValue: item.placeholderLabel,
    }),
    categoryLabel: t(`gallery.categories.${item.category}`, {
      defaultValue: item.categoryLabel,
    }),
  })

  const activeLocalizedModal = activeModalItem
    ? getLocalizedItem(activeModalItem)
    : null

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
              <span>{t('gallery.eyebrow')}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#10375C] leading-[1.15]">
              {t('gallery.heading')}
            </h1>

            {/* Purpose Narrative */}
            <p className="text-base sm:text-lg text-[#536471] leading-relaxed max-w-2xl mx-auto">
              {t('gallery.description')}
            </p>

            {/* Factual Sub-Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-medium text-[#536471]">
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
              const label = t(`gallery.categories.${cat.id}`, {
                defaultValue: cat.label,
              })
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0750A0] text-white border-[#0750A0] shadow-xs font-semibold'
                      : 'bg-[#F8F7F3] text-[#536471] border-[#E8E5DD] hover:bg-[#EEF4FB] hover:text-[#0750A0]'
                  }`}
                >
                  {label}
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
          {visibleItems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E8E5DD] p-10 text-center max-w-lg mx-auto space-y-2">
              <p className="text-sm sm:text-base font-medium text-[#536471]">
                {t('gallery.emptyMessage')}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {visibleItems.map((rawItem) => {
                const item = getLocalizedItem(rawItem)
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
                          onClick={() => setActiveModalItem(rawItem)}
                          className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A243D] block cursor-pointer text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0750A0]"
                          aria-label={
                            isVideo
                              ? t('gallery.watchVideoAria', { title: item.title })
                              : t('gallery.viewPhotoAria', { title: item.title })
                          }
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
                                  <Play className="w-6 h-6 fill-current" />
                                </span>
                              </div>
                            </>
                          )}

                          {/* Media Type Badge */}
                          <div className="absolute top-3 end-3 bg-white/95 backdrop-blur-xs text-[#0750A0] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#E8E5DD] shadow-2xs font-mono uppercase inline-flex items-center gap-1">
                            {isVideo ? (
                              <>
                                <Video className="w-3 h-3" />
                                <span>{t('gallery.badgeVideo')}</span>
                              </>
                            ) : (
                              <>
                                <Camera className="w-3 h-3" />
                                <span>{t('gallery.badgePhoto')}</span>
                              </>
                            )}
                          </div>
                        </button>
                      ) : (
                        /* Fallback Visual Placeholder Slot */
                        <div className="relative aspect-[16/10] w-full bg-[#EEF4FB] border-b border-[#E8E5DD] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#0750A0_1px,transparent_1px)] [background-size:16px_16px]" />
                          <div className="relative z-10 w-14 h-14 rounded-2xl bg-white text-[#0750A0] flex items-center justify-center shadow-xs border border-[#E8E5DD] mb-2.5">
                            {isVideo ? (
                              <Video className="w-6 h-6" />
                            ) : (
                              <Camera className="w-6 h-6" />
                            )}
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
                      <div className="pt-3 border-t border-[#E8E5DD] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveModalItem(rawItem)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0750A0] hover:text-[#10375C] transition-colors cursor-pointer"
                        >
                          {isVideo ? (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>{t('gallery.watchVideo')}</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>{t('gallery.viewPhoto')}</span>
                            </>
                          )}
                        </button>

                        <span className="text-[11px] font-mono text-[#798A99]">
                          {t('gallery.cardFooter')}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Pagination: Show More Button & Item Counter */}
          {filteredItems.length > INITIAL_VISIBLE_COUNT && (
            <div className="mt-10 sm:mt-12 flex flex-col items-center justify-center gap-3 text-center">
              {hasMoreItems ? (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                  className="inline-flex items-center justify-center px-6 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-[#0750A0] hover:bg-[#064284] active:bg-[#10375C] shadow-sm hover:shadow transition-all cursor-pointer"
                >
                  {t('gallery.showMore')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
                  className="inline-flex items-center justify-center px-6 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold text-[#0750A0] bg-white hover:bg-[#EEF4FB] border border-[#E8E5DD] shadow-2xs transition-all cursor-pointer"
                >
                  {t('gallery.showLess')}
                </button>
              )}

              <p className="text-xs sm:text-sm text-[#536471]">
                {t('gallery.showingCount', {
                  shown: visibleItems.length,
                  total: filteredItems.length,
                })}
              </p>
            </div>
          )}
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
                {t('gallery.safeguardingHeading')}
              </h2>
              <p className="text-xs sm:text-sm text-[#536471] leading-relaxed">
                {t('gallery.safeguardingBody')}
              </p>
            </div>

            <div className="shrink-0">
              <Button variant="forest" size="sm" href="/about">
                {t('gallery.safeguardingCta')}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================================
          ACCESSIBLE DETAIL & VIDEO PLAYER LIGHTBOX MODAL
         ========================================================================= */}
      {activeLocalizedModal && (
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
              <div className="min-w-0">
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-[#10375C] leading-snug">
                  {activeLocalizedModal.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-xl text-[#536471] hover:text-[#10375C] hover:bg-[#F8F7F3] transition-colors cursor-pointer"
                aria-label={t('gallery.closeDialog')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Real Photo / Video Player Area inside Modal */}
            {activeLocalizedModal.src ? (
              <div className="relative w-full rounded-xl overflow-hidden bg-[#0A243D] border border-[#E8E5DD]">
                {activeLocalizedModal.type === 'video' ? (
                  <video
                    key={activeLocalizedModal.src}
                    src={activeLocalizedModal.src}
                    poster={activeLocalizedModal.thumbnail || undefined}
                    controls
                    autoPlay
                    playsInline
                    className="w-full aspect-video max-h-[55dvh] object-contain bg-black"
                  >
                    {t('gallery.videoUnsupported')}
                  </video>
                ) : (
                  <img
                    src={activeLocalizedModal.src}
                    alt={activeLocalizedModal.alt}
                    className="w-full max-h-[55dvh] sm:max-h-[62dvh] object-contain bg-[#0A243D]"
                  />
                )}
              </div>
            ) : (
              <div className="relative aspect-[16/10] w-full rounded-xl bg-[#EEF4FB] border border-[#E8E5DD] flex flex-col items-center justify-center text-center p-6 overflow-hidden">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#0750A0_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 w-12 h-12 rounded-xl bg-white text-[#0750A0] flex items-center justify-center shadow-xs border border-[#E8E5DD] mb-2">
                  {activeLocalizedModal.type === 'video' ? (
                    <Play className="w-6 h-6 text-[#0750A0]" />
                  ) : (
                    <Camera className="w-6 h-6" />
                  )}
                </div>
                <span className="relative z-10 text-xs font-bold text-[#10375C]">
                  {activeLocalizedModal.placeholderLabel}
                </span>
              </div>
            )}

            <p className="text-sm text-[#536471] leading-relaxed">
              {activeLocalizedModal.description}
            </p>

            <div className="pt-1 flex justify-end">
              <Button
                variant="forest"
                size="sm"
                onClick={() => setActiveModalItem(null)}
              >
                {t('gallery.closePreview')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
