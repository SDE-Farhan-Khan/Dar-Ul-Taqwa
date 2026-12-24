import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '../locales/en.json'
import ur from '../locales/ur.json'

export const LANGUAGE_STORAGE_KEY = 'dar-ul-taqwa-lang'
export const SUPPORTED_LANGUAGES = ['en', 'ur']
export const DEFAULT_LANGUAGE = 'en'

const URDU_FONT_LINK_ID = 'dar-ul-taqwa-urdu-fonts'
const URDU_FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap'

/**
 * Lazily injects Urdu web fonts (Noto Nastaliq Urdu + Noto Sans Arabic for compact UI)
 * only when Urdu is active, keeping initial English loads lightweight.
 */
function ensureUrduFontsLoaded() {
  if (typeof document === 'undefined') return
  if (document.getElementById(URDU_FONT_LINK_ID)) return

  const link = document.createElement('link')
  link.id = URDU_FONT_LINK_ID
  link.rel = 'stylesheet'
  link.href = URDU_FONT_HREF
  document.head.appendChild(link)
}

function getSavedLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved
    }
  } catch {
    // Ignore storage access restrictions (e.g. private browsing modes)
  }
  return DEFAULT_LANGUAGE
}

function normalizeLanguage(lng) {
  if (!lng) return DEFAULT_LANGUAGE
  const base = String(lng).toLowerCase().split('-')[0]
  return SUPPORTED_LANGUAGES.includes(base) ? base : DEFAULT_LANGUAGE
}

/**
 * Synchronizes <html lang>, <html dir>, document title, meta description,
 * localStorage persistence, and on-demand Urdu font loading.
 */
export function applyLanguageToDocument(lng) {
  const normalized = normalizeLanguage(lng)
  const isUrdu = normalized === 'ur'

  if (typeof document !== 'undefined') {
    const html = document.documentElement
    html.setAttribute('lang', normalized)
    html.setAttribute('dir', isUrdu ? 'rtl' : 'ltr')

    if (isUrdu) {
      ensureUrduFontsLoaded()
    }

    const localizedTitle = i18n.t('meta.title', { lng: normalized })
    if (localizedTitle && localizedTitle !== 'meta.title') {
      document.title = localizedTitle
    }

    const localizedDescription = i18n.t('meta.description', { lng: normalized })
    if (localizedDescription && localizedDescription !== 'meta.description') {
      let metaDesc = document.querySelector('meta[name="description"]')
      if (!metaDesc) {
        metaDesc = document.createElement('meta')
        metaDesc.setAttribute('name', 'description')
        document.head.appendChild(metaDesc)
      }
      metaDesc.setAttribute('content', localizedDescription)
    }
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, normalized)
    } catch {
      // Ignore storage write errors
    }
  }
}

const initialLanguage = getSavedLanguage()

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      ur: { translation: ur },
    },
    lng: initialLanguage,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: SUPPORTED_LANGUAGES,
    interpolation: {
      escapeValue: false, // React already escapes values safely
    },
    react: {
      useSuspense: false,
    },
    returnNull: false,
    returnEmptyString: false,
  })

  i18n.on('languageChanged', (lng) => {
    applyLanguageToDocument(lng)
  })
}

applyLanguageToDocument(i18n.language || initialLanguage)

export default i18n
