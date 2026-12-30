import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext.tsx';

export function Footer() {
  const { t, locale, setLocale } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D8D0C3] bg-[#F5F2EC] text-[#292925]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-block font-sans text-xl font-semibold tracking-[0.28em] text-[#292925]"
            >
              MAKON
            </Link>
            <p className="mt-4 font-editorial text-2xl leading-snug text-[#292925]">
              {t.footer.statement}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#292925]/72">
              {t.brand.region}
            </p>
            <div className="mt-6 flex items-center gap-3 text-xs tracking-[0.08em]">
              <button
                type="button"
                onClick={() => setLocale('uz')}
                className={`min-h-[40px] cursor-pointer py-1 transition-colors ${
                  locale === 'uz'
                    ? 'font-semibold text-[#292925] underline underline-offset-4'
                    : 'text-[#655E4F] hover:text-[#292925]'
                }`}
              >
                O‘zbekcha
              </button>
              <span className="text-[#D8D0C3]">/</span>
              <button
                type="button"
                onClick={() => setLocale('ru')}
                className={`min-h-[40px] cursor-pointer py-1 transition-colors ${
                  locale === 'ru'
                    ? 'font-semibold text-[#292925] underline underline-offset-4'
                    : 'text-[#655E4F] hover:text-[#292925]'
                }`}
              >
                Русский
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-medium tracking-[0.08em] text-[#655E4F]">
              {t.footer.navigation}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#292925]/80">
              <li>
                <Link to="/studio" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.nav.studio}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link to="/services" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/process" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.nav.process}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-medium tracking-[0.08em] text-[#655E4F]">
              {t.footer.services}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#292925]/80">
              <li>
                <Link to="/services#interior-design" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.contact.projectTypes.interior}
                </Link>
              </li>
              <li>
                <Link to="/services#architecture-exterior" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.contact.projectTypes.architecture}
                </Link>
              </li>
              <li>
                <Link to="/services#3d-visualization" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.contact.projectTypes.visualization}
                </Link>
              </li>
              <li>
                <Link to="/services#renovation-construction" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.contact.projectTypes.construction}
                </Link>
              </li>
              <li>
                <Link to="/services#furniture-styling" className="inline-flex min-h-[36px] items-center hover:text-[#292925]">
                  {t.contact.projectTypes.furniture}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.08em] text-[#655E4F]">
              {t.footer.contact}
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#292925]/80">
              <p>{t.contact.addressPlaceholderValue}</p>
              <p className="tabular-nums">{t.contact.phonePlaceholderValue}</p>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-[#292925] underline decoration-[#D8D0C3] underline-offset-4 transition-colors hover:decoration-[#292925]"
              >
                {t.contact.telegramHandle}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#D8D0C3] pt-7 text-xs text-[#655E4F] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {year} {t.footer.rights}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.demoNote}</span>
          </div>
          <Link
            to="/admin"
            className="inline-flex min-h-[36px] w-fit items-center transition-colors hover:text-[#292925]"
          >
            {t.nav.admin}
          </Link>
        </div>
      </div>
    </footer>
  );
}
