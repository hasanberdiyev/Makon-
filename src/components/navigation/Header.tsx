import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext.tsx';

export function Header() {
  const { t, locale, setLocale } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const navItems = [
    { to: '/studio', label: t.nav.studio },
    { to: '/projects', label: t.nav.projects },
    { to: '/services', label: t.nav.services },
    { to: '/process', label: t.nav.process },
    { to: '/contact', label: t.nav.contact },
  ];

  const mobileItems = [{ to: '/', label: t.nav.home }, ...navItems];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled || menuOpen
            ? 'border-b border-[#D8D0C3] bg-[#F5F2EC]/95 backdrop-blur-sm'
            : 'border-b border-[#D8D0C3]/65 bg-[#F5F2EC]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[72px] lg:gap-8 lg:px-12">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="shrink-0 whitespace-nowrap font-sans text-[17px] font-semibold tracking-[0.26em] text-[#292925] transition-opacity hover:opacity-75"
            aria-label="MAKON — Home"
          >
            MAKON
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <nav
            className="hidden items-center gap-7 lg:flex xl:gap-9"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `nav-link-line shrink-0 whitespace-nowrap text-[13px] font-medium tracking-[0.04em] transition-colors ${
                    isActive
                      ? 'text-[#292925]'
                      : 'text-[#292925]/72 hover:text-[#292925]'
                  }`
                }
                data-active={
                  location.pathname === item.to ||
                  (item.to === '/projects' && location.pathname.startsWith('/projects/'))
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Primary Action / Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-5">
            <div
              className="hidden items-center gap-2 text-[12px] tracking-[0.08em] sm:flex"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLocale('uz')}
                aria-pressed={locale === 'uz'}
                className={`min-h-[36px] cursor-pointer whitespace-nowrap px-1 transition-colors ${
                  locale === 'uz'
                    ? 'font-semibold text-[#292925] underline underline-offset-4'
                    : 'text-[#655E4F] hover:text-[#292925]'
                }`}
              >
                UZ
              </button>
              <span className="text-[#D8D0C3]" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => setLocale('ru')}
                aria-pressed={locale === 'ru'}
                className={`min-h-[36px] cursor-pointer whitespace-nowrap px-1 transition-colors ${
                  locale === 'ru'
                    ? 'font-semibold text-[#292925] underline underline-offset-4'
                    : 'text-[#655E4F] hover:text-[#292925]'
                }`}
              >
                RU
              </button>
            </div>

            <Link
              to="/contact"
              className="hidden shrink-0 whitespace-nowrap border border-[#292925] bg-[#292925] px-5 py-2.5 text-[12px] font-medium tracking-[0.06em] text-[#F5F2EC] transition-colors hover:bg-transparent hover:text-[#292925] lg:inline-flex"
            >
              {t.nav.cta}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#292925] transition-colors hover:text-[#827967] lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ opacity: 0, rotate: 45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -45 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="h-5 w-5" strokeWidth={1.5} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-30 flex flex-col justify-between overflow-y-auto bg-[#F5F2EC] px-6 py-8 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#D8D0C3]" aria-label="Mobile">
              {mobileItems.map((item, idx) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname === item.to ||
                      (item.to === '/projects' && location.pathname.startsWith('/projects/'));
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.04 + idx * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[60px] items-baseline gap-4 py-4 transition-colors hover:text-[#827967]"
                    >
                      <span className="text-[11px] font-medium tracking-[0.08em] text-[#655E4F] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-editorial text-[32px] leading-none ${
                          isActive
                            ? 'text-[#292925] underline decoration-[#827967] decoration-1 underline-offset-8'
                            : 'text-[#292925]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="mt-8 space-y-5 border-t border-[#D8D0C3] pt-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.06em] text-[#655E4F]">
                  {t.brand.region}
                </span>
                <div className="flex items-center gap-2 text-sm tracking-[0.08em]">
                  <button
                    type="button"
                    onClick={() => setLocale('uz')}
                    className={`min-h-[44px] cursor-pointer px-2 ${
                      locale === 'uz'
                        ? 'font-semibold text-[#292925] underline underline-offset-4'
                        : 'text-[#655E4F]'
                    }`}
                  >
                    UZ
                  </button>
                  <span className="text-[#D8D0C3]">/</span>
                  <button
                    type="button"
                    onClick={() => setLocale('ru')}
                    className={`min-h-[44px] cursor-pointer px-2 ${
                      locale === 'ru'
                        ? 'font-semibold text-[#292925] underline underline-offset-4'
                        : 'text-[#655E4F]'
                    }`}
                  >
                    RU
                  </button>
                </div>
              </div>

              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[50px] w-full items-center justify-center bg-[#292925] px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EC] transition-colors hover:bg-[#827967]"
              >
                {t.nav.cta}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
