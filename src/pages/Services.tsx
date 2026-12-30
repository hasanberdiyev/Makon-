import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EditorialImage } from '../components/ui/EditorialImage.tsx';
import { Reveal } from '../components/ui/Reveal.tsx';
import { useI18n } from '../i18n/I18nContext.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import type { InquiryProjectType, ServiceDTO } from '../types/domain.ts';

function slugToInquiryType(slug: string): InquiryProjectType {
  if (slug.includes('interior')) return 'interior';
  if (slug.includes('architecture')) return 'architecture';
  if (slug.includes('visual')) return 'visualization';
  if (slug.includes('construction') || slug.includes('renovation')) return 'construction';
  if (slug.includes('furniture')) return 'furniture';
  return 'other';
}

export function Services() {
  const { t, pick } = useI18n();
  usePageMeta(t.meta.servicesTitle, t.meta.servicesDesc);

  const [services, setServices] = useState<ServiceDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/services')
      .then((r) => (r.ok ? r.json() : { services: [] }))
      .then((data) => {
        if (!active) return;
        setServices(Array.isArray(data.services) ? data.services : []);
      })
      .catch(() => {
        if (active) setServices([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <section className="border-b border-[#D8D0C3]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
                {t.services.eyebrow}
              </p>
              <h1 className="mt-4 font-editorial text-[44px] font-normal leading-[1.04] text-[#292925] sm:text-[60px] lg:text-[68px]">
                {t.services.heading}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-lg text-[15px] leading-relaxed text-[#292925]/78">
                {t.services.lead}
              </p>
              <p className="mt-3 text-xs italic text-[#655E4F]">
                {t.services.fullScopeNote}
              </p>
            </div>
          </div>

          {/* Quick-Jump Numbered Index */}
          {!loading && services.length > 0 && (
            <nav
              aria-label="Services index"
              className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#D8D0C3] pt-6"
            >
              {services.map((srv) => (
                <a
                  key={srv.id}
                  href={`#${srv.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-2 text-xs tracking-[0.04em] text-[#655E4F] transition-colors hover:text-[#292925]"
                >
                  <span className="tabular-nums">{srv.numberCode}</span>
                  <span>{pick(srv.titleUz, srv.titleRu)}</span>
                </a>
              ))}
            </nav>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {loading ? (
          <div className="space-y-14 py-16">
            {[0, 1, 2].map((i) => (
              <div key={i} className="grid animate-pulse grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="aspect-[4/3] bg-[#D8D0C3]/45 lg:col-span-6" />
                <div className="space-y-4 lg:col-span-5 lg:col-start-8">
                  <div className="h-8 w-1/2 bg-[#D8D0C3]/45" />
                  <div className="h-4 w-full bg-[#D8D0C3]/35" />
                  <div className="h-4 w-3/4 bg-[#D8D0C3]/35" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-[#D8D0C3]">
            {services.map((service, index) => {
              const reversed = index % 2 === 1;
              const deliverables = pick(service.deliverablesUz, service.deliverablesRu);
              const title = pick(service.titleUz, service.titleRu);
              return (
                <section
                  key={service.id}
                  id={service.slug}
                  className="scroll-mt-24 py-14 lg:py-22"
                >
                  <Reveal>
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                      <div
                        className={
                          reversed ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-6'
                        }
                      >
                        <EditorialImage
                          src={service.imageUrl}
                          alt={title}
                          aspectClassName="aspect-[4/3]"
                        />
                      </div>

                      <div
                        className={
                          reversed
                            ? 'lg:col-span-5 lg:order-1'
                            : 'lg:col-span-5 lg:col-start-8'
                        }
                      >
                        <span className="font-editorial text-2xl text-[#655E4F] tabular-nums">
                          {service.numberCode}
                        </span>
                        <h2 className="mt-2 font-editorial text-[34px] font-normal leading-tight text-[#292925] sm:text-[44px]">
                          {title}
                        </h2>
                        <p className="mt-5 text-[15px] leading-[1.75] text-[#292925]/80">
                          {pick(service.descriptionUz, service.descriptionRu)}
                        </p>

                        <div className="mt-7 border-t border-[#D8D0C3] pt-5">
                          <p className="text-[11px] font-medium tracking-[0.08em] text-[#655E4F]">
                            {t.services.deliverables}
                          </p>
                          <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-[#292925]/80 sm:grid-cols-2">
                            {deliverables.map((item) => (
                              <li key={item} className="border-b border-[#D8D0C3]/65 py-2">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Link
                          to={`/contact?type=${slugToInquiryType(service.slug)}`}
                          className="group mt-8 inline-flex min-h-[48px] items-center gap-2.5 border border-[#292925] px-6 text-xs font-medium tracking-[0.06em] text-[#292925] transition-colors hover:bg-[#292925] hover:text-[#F5F2EC]"
                        >
                          <span>{t.services.discussService}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                            strokeWidth={1.5}
                          />
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
