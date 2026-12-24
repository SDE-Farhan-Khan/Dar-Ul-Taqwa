import { useTranslation } from 'react-i18next'

/**
 * Compact, accessible Language Switcher for Navbar (Desktop & Mobile).
 * Displays: English | اردو
 *
 * - Switches language seamlessly via i18next without page reload
 * - Preserves current route and persists selection in localStorage
 * - Clearly indicates active language with high-contrast styling
 * - Full keyboard navigation & screen-reader labels
 */
export default function LanguageSwitcher({ className = '' }) {
  const { i18n, t } = useTranslation()
  const activeLang = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0]

  const handleSelect = (lng) => {
    if (activeLang !== lng) {
      i18n.changeLanguage(lng)
    }
  }

  return (
    <div
      role="group"
      aria-label={t('common.languageSwitcherAria')}
      dir="ltr"
      className={`inline-flex items-center rounded-lg border border-[#E8E5DD] bg-[#F8F7F3] p-0.5 text-xs shrink-0 ${className}`}
    >
      <button
        type="button"
        lang="en"
        onClick={() => handleSelect('en')}
        aria-pressed={activeLang === 'en'}
        aria-label={t('common.switchToEnglish')}
        className={`px-2 py-1 min-h-[30px] rounded-md font-sans font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0750A0] ${
          activeLang === 'en'
            ? 'bg-[#0750A0] text-white shadow-2xs'
            : 'text-[#536471] hover:text-[#10375C]'
        }`}
      >
        English
      </button>

      <span className="px-0.5 text-[#CBD5E1] select-none" aria-hidden="true">
        |
      </span>

      <button
        type="button"
        lang="ur"
        onClick={() => handleSelect('ur')}
        aria-pressed={activeLang === 'ur'}
        aria-label={t('common.switchToUrdu')}
        className={`px-2 py-1 min-h-[30px] rounded-md urdu-ui font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0750A0] ${
          activeLang === 'ur'
            ? 'bg-[#0750A0] text-white shadow-2xs'
            : 'text-[#536471] hover:text-[#10375C]'
        }`}
      >
        اردو
      </button>
    </div>
  )
}
