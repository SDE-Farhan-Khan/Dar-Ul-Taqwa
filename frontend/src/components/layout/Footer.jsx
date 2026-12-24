import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Container from '../common/Container'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Reusable Footer component with full English & Urdu localization and RTL alignment.
 */
export default function Footer({ onOpenPortalNotice }) {
  const { t } = useTranslation()
  const careItems = t('footer.careItems', { returnObjects: true })

  return (
    <footer className="bg-[#10375C] text-white pt-14 pb-8 border-t border-[#0750A0]/40">
      <Container size="xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 pb-10 border-b border-white/10">
          {/* Column 1: Organization Name, Logo & Summary */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Link to="/" aria-label={t('nav.brandHomeAria')}>
                <img
                  src="/dar-ul-taqwa-logo.jpg"
                  alt={t('common.logoAlt')}
                  className="w-12 h-12 rounded-full object-cover border border-[#FBCD08] shadow-sm shrink-0 mt-0.5"
                />
              </Link>
              <div>
                <span className="text-lg font-bold tracking-tight text-white block leading-snug urdu-ui">
                  {t('common.brandShort')}
                </span>
                <span className="text-xs text-[#FBCD08] font-medium block mt-0.5 leading-snug">
                  {t('footer.brandSub')}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t('footer.summary')}
            </p>

            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#FBCD08]/30 text-[#FBCD08] text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08] shrink-0" />
                <span>{t('footer.badge')}</span>
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FBCD08] mb-3.5">
              {t('footer.exploreHeading')}
            </h4>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-[#FBCD08] transition-colors inline-block py-1">
                  {t('footer.links.home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FBCD08] transition-colors inline-block py-1">
                  {t('footer.links.about')}
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#FBCD08] transition-colors inline-block py-1">
                  {t('footer.links.programs')}
                </Link>
              </li>
              <li>
                <Link to="/school" className="hover:text-[#FBCD08] transition-colors inline-block py-1">
                  {t('footer.links.school')}
                </Link>
              </li>
              <li>
                <Link to="/support-us" className="hover:text-[#FBCD08] transition-colors inline-block py-1">
                  {t('footer.links.supportUs')}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#FBCD08] transition-colors inline-block py-1">
                  {t('footer.links.gallery')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FBCD08] transition-colors inline-block py-1">
                  {t('footer.links.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Verified Care & Facilities */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FBCD08] mb-3.5">
              {t('footer.careHeading')}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {Array.isArray(careItems) &&
                careItems.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FBCD08] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
            </ul>
          </div>

          {/* Column 4: Location & Verified Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FBCD08] mb-3.5">
              {t('footer.locationHeading')}
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[#FBCD08] shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{t('common.locationFull')}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#FBCD08] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a
                  href="tel:+923189930095"
                  className="hover:text-[#FBCD08] font-semibold tracking-wide transition-colors ltr-preserve"
                >
                  {t('common.phoneDisplay')}
                </a>
              </div>

              <div className="pt-2 border-t border-white/10 text-xs text-slate-400 space-y-1">
                <p>
                  <strong className="text-slate-300">{t('footer.physicalVisitsLabel')}</strong>{' '}
                  {t('footer.physicalVisitsText')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Admissions Information & Portal Access */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center md:text-start">
          <p>{t('footer.copyright', { year: CURRENT_YEAR })}</p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
            <span className="text-[#FBCD08]">
              {t('footer.admissionsNote')}
            </span>
            <button
              type="button"
              onClick={onOpenPortalNotice}
              className="text-slate-400 hover:text-[#FBCD08] underline font-medium cursor-pointer py-1"
              title={t('footer.portalTooltip')}
            >
              {t('common.portalFull')}
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
