import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal.tsx';
import { useI18n } from '../i18n/I18nContext.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';

export function Process() {
  const { t } = useI18n();
  usePageMeta(t.meta.processTitle, t.meta.processDesc);

  return (
    <div>
      <section className="border-b border-[#D8D0C3]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
            {t.process.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-editorial text-[44px] font-normal leading-tight text-[#292925] sm:text-[60px]">
            {t.process.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#292925]/75">
            {t.process.lead}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
        <div className="divide-y divide-[#D8D0C3]">
          {t.process.steps.map((step, index) => (
            <Reveal key={step.num} delay={index * 0.03}>
              <article className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
                <div className="lg:col-span-2">
                  <span className="font-editorial text-4xl text-[#655E4F] tabular-nums lg:text-5xl">
                    {step.num}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="font-editorial text-3xl text-[#292925]">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#655E4F]">{step.summary}</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-[15px] leading-relaxed text-[#292925]/80">
                    {step.details}
                  </p>
                </div>
                <div className="lg:col-span-2">
                  <p className="text-[11px] font-medium tracking-[0.06em] text-[#655E4F]">
                    {t.process.outputLabel}
                  </p>
                  <p className="mt-2 text-sm text-[#292925]">{step.output}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-[#D8D0C3] bg-[#292925] text-[#F5F2EC]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-editorial text-[36px] leading-tight text-[#F5F2EC] sm:text-[48px]">
                {t.process.ctaHeading}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#F5F2EC]/75">
                {t.process.ctaBody}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[50px] items-center gap-2.5 bg-[#F5F2EC] px-8 text-xs font-medium tracking-[0.06em] text-[#292925] transition-colors hover:bg-[#D8D0C3]"
            >
              <span>{t.process.ctaButton}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
