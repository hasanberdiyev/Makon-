import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EditorialImage } from '../components/ui/EditorialImage.tsx';
import { Reveal } from '../components/ui/Reveal.tsx';
import { useI18n } from '../i18n/I18nContext.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import type { TeamMemberDTO } from '../types/domain.ts';

export function Studio() {
  const { t, pick } = useI18n();
  usePageMeta(t.meta.studioTitle, t.meta.studioDesc);

  const [team, setTeam] = useState<TeamMemberDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/team')
      .then((r) => (r.ok ? r.json() : { team: [] }))
      .then((data) => {
        if (!active) return;
        setTeam(Array.isArray(data.team) ? data.team : []);
      })
      .catch(() => {
        if (active) setTeam([]);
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
      {/* Header */}
      <section className="border-b border-[#D8D0C3]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
            {t.studio.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl font-editorial text-[42px] font-normal leading-[1.06] text-[#292925] sm:text-[56px] lg:text-[64px]">
            {t.studio.heading}
          </h1>
          <p className="mt-7 max-w-2xl text-[15px] leading-[1.75] text-[#292925]/75">
            {t.studio.lead}
          </p>
        </div>
      </section>

      {/* Story + Visual */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <EditorialImage
              src="project_commercial_gallery"
              alt="Minimalist arched plaster gallery space"
              aspectClassName="aspect-[4/3]"
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="font-editorial text-3xl text-[#292925] sm:text-4xl">
              {t.studio.storyHeading}
            </h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#292925]/80">
              {t.studio.storyP1}
            </p>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#292925]/80">
              {t.studio.storyP2}
            </p>

            <div className="mt-10 border-t border-[#D8D0C3] pt-8">
              <h3 className="font-editorial text-2xl text-[#292925]">
                {t.studio.philosophyHeading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#292925]/75">
                {t.studio.philosophyText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-[#D8D0C3] bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <h2 className="font-editorial text-[34px] text-[#292925] sm:text-[44px]">
            {t.studio.valuesHeading}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.studio.values.map((val) => (
              <Reveal key={val.num} className="border-t border-[#D8D0C3] pt-5">
                <span className="text-xs font-medium tracking-[0.08em] text-[#655E4F] tabular-nums">
                  {val.num}
                </span>
                <h3 className="mt-3 font-editorial text-2xl text-[#292925]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#292925]/75">
                  {val.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D8D0C3] pb-7 lg:flex-row lg:items-end">
          <h2 className="font-editorial text-[34px] text-[#292925] sm:text-[44px]">
            {t.studio.teamHeading}
          </h2>
          <p className="max-w-md text-xs leading-relaxed text-[#655E4F]">
            {t.studio.teamNote}
          </p>
        </div>

        {loading ? (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="animate-pulse border-t border-[#D8D0C3] pt-6">
                <div className="h-20 w-20 bg-[#D8D0C3]/45" />
                <div className="mt-5 h-6 w-2/3 bg-[#D8D0C3]/45" />
                <div className="mt-2 h-4 w-1/2 bg-[#D8D0C3]/35" />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {team.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between border-b border-[#D8D0C3] pb-8"
              >
                <div>
                  <div className="flex h-20 w-20 items-center justify-center border border-[#D8D0C3] bg-[#FFFFFF] font-editorial text-2xl tracking-wider text-[#292925]">
                    {member.initials}
                  </div>
                  <h3 className="mt-6 font-editorial text-[26px] leading-snug text-[#292925]">
                    {pick(member.nameUz, member.nameRu)}
                  </h3>
                  <p className="mt-1.5 text-xs tracking-[0.04em] text-[#655E4F]">
                    {pick(member.roleUz, member.roleRu)}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#292925]/78">
                    {pick(member.bioUz, member.bioRu)}
                  </p>
                </div>
                <p className="mt-6 flex flex-wrap items-center gap-x-2 text-xs text-[#655E4F]">
                  <span>{pick(member.specialtyUz, member.specialtyRu)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{member.yearsLabel}</span>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Experience & Approach */}
      <section className="bg-[#292925] text-[#F5F2EC]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-[34px] text-[#F5F2EC] sm:text-[42px]">
                {t.studio.approachHeading}
              </h2>
            </div>
            <div className="divide-y divide-[#F5F2EC]/18 lg:col-span-8">
              {t.studio.approachItems.map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 gap-3 py-6 first:pt-0 sm:grid-cols-12"
                >
                  <h3 className="font-editorial text-2xl text-[#F5F2EC] sm:col-span-5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F5F2EC]/75 sm:col-span-7">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 border-t border-[#F5F2EC]/18 pt-10">
            <Link
              to="/process"
              className="group inline-flex items-center gap-2 text-sm font-medium tracking-[0.05em] text-[#F5F2EC] hover:text-[#D8D0C3]"
            >
              <span>{t.home.processLink}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
