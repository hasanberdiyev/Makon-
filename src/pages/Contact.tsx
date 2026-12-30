import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { ContactForm } from '../components/forms/ContactForm.tsx';
import { useI18n } from '../i18n/I18nContext.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import type { InquiryProjectType } from '../types/domain.ts';

const ALLOWED_TYPES: InquiryProjectType[] = [
  'interior',
  'architecture',
  'visualization',
  'construction',
  'furniture',
  'other',
];

export function Contact() {
  const { t } = useI18n();
  const [searchParams] = useSearchParams();
  usePageMeta(t.meta.contactTitle, t.meta.contactDesc);

  const paramType = searchParams.get('type') as InquiryProjectType | null;
  const defaultType: InquiryProjectType =
    paramType && ALLOWED_TYPES.includes(paramType) ? paramType : 'interior';

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="border-b border-[#D8D0C3] pb-10">
        <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
          {t.contact.eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-editorial text-[44px] font-normal leading-[1.06] text-[#292925] sm:text-[60px]">
          {t.contact.heading}
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#292925]/75">
          {t.contact.lead}
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <ContactForm defaultProjectType={defaultType} />
        </div>

        <aside className="space-y-10 lg:col-span-5">
          <div className="border-t border-[#D8D0C3] pt-8 lg:border-t-0 lg:pt-0">
            <h2 className="font-editorial text-3xl text-[#292925]">
              {t.contact.infoHeading}
            </h2>

            <dl className="mt-8 divide-y divide-[#D8D0C3] border-y border-[#D8D0C3]">
              <div className="py-5">
                <dt className="text-xs tracking-[0.06em] text-[#655E4F]">
                  {t.contact.telegramLabel}
                </dt>
                <dd className="mt-1.5">
                  <a
                    href="https://t.me/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm text-[#292925] underline decoration-[#D8D0C3] underline-offset-4 transition-colors hover:decoration-[#292925]"
                  >
                    {t.contact.telegramHandle}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-xs tracking-[0.06em] text-[#655E4F]">
                  {t.contact.phoneInfoLabel}
                </dt>
                <dd className="mt-1.5 text-sm text-[#292925] tabular-nums">
                  {t.contact.phonePlaceholderValue}
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-xs tracking-[0.06em] text-[#655E4F]">
                  {t.contact.addressLabel}
                </dt>
                <dd className="mt-1.5 text-sm text-[#292925]">
                  {t.contact.addressPlaceholderValue}
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-xs tracking-[0.06em] text-[#655E4F]">
                  {t.contact.hoursLabel}
                </dt>
                <dd className="mt-1.5 text-sm text-[#292925]">
                  {t.contact.hoursValue}
                </dd>
              </div>
            </dl>
          </div>

          {/* Architectural Map Placeholder Frame */}
          <div className="relative overflow-hidden border border-[#D8D0C3] bg-[#FFFFFF] p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #D8D0C3 1px, transparent 1px), linear-gradient(to bottom, #D8D0C3 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            <div className="relative flex min-h-[200px] flex-col items-center justify-center text-center">
              <div className="flex h-11 w-11 items-center justify-center border border-[#292925] bg-[#F5F2EC]">
                <MapPin className="h-4 w-4 text-[#292925]" strokeWidth={1.5} />
              </div>
              <p className="mt-4 font-editorial text-2xl text-[#292925]">
                {t.contact.mapTitle}
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#292925]/70">
                {t.contact.mapNote}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
