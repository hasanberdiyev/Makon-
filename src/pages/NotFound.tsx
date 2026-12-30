import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';

export function NotFound() {
  const { t } = useI18n();
  usePageMeta(t.meta.notFoundTitle, t.notFound.body);

  return (
    <section className="mx-auto flex min-h-[68vh] max-w-[1440px] flex-col justify-center px-5 py-24 sm:px-8 lg:px-12">
      <p className="font-editorial text-7xl text-[#827967] tabular-nums sm:text-8xl">
        {t.notFound.code}
      </p>
      <h1 className="mt-4 max-w-2xl font-editorial text-4xl text-[#292925] sm:text-5xl">
        {t.notFound.heading}
      </h1>
      <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#292925]/75">
        {t.notFound.body}
      </p>
      <div className="mt-10 flex flex-wrap gap-5">
        <Link
          to="/"
          className="inline-flex min-h-[48px] items-center bg-[#292925] px-7 text-xs font-medium tracking-[0.06em] text-[#F5F2EC] transition-colors hover:bg-[#827967]"
        >
          {t.notFound.homeButton}
        </Link>
        <Link
          to="/projects"
          className="inline-flex min-h-[48px] items-center border border-[#292925] px-7 text-xs font-medium tracking-[0.06em] text-[#292925] transition-colors hover:bg-[#292925] hover:text-[#F5F2EC]"
        >
          {t.notFound.projectsButton}
        </Link>
      </div>
    </section>
  );
}
