import { useCallback, useEffect, useState } from 'react';
import { ProjectCard } from '../components/projects/ProjectCard.tsx';
import { Reveal } from '../components/ui/Reveal.tsx';
import { useI18n } from '../i18n/I18nContext.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import type { ProjectCategory, ProjectDTO } from '../types/domain.ts';

type FilterValue = 'all' | ProjectCategory;

const EDITORIAL_LAYOUT = [
  { col: 'md:col-span-7', aspect: 'aspect-[4/3] md:aspect-[16/10]' },
  { col: 'md:col-span-5 md:mt-16', aspect: 'aspect-[4/3] md:aspect-[4/5]' },
  { col: 'md:col-span-5', aspect: 'aspect-[4/3] md:aspect-[4/5]' },
  { col: 'md:col-span-7 md:mt-10', aspect: 'aspect-[4/3] md:aspect-[16/10]' },
  { col: 'md:col-span-6', aspect: 'aspect-[4/3]' },
  { col: 'md:col-span-6 md:mt-12', aspect: 'aspect-[4/3]' },
];

export function Projects() {
  const { t } = useI18n();
  usePageMeta(t.meta.projectsTitle, t.meta.projectsDesc);

  const [filter, setFilter] = useState<FilterValue>('all');
  const [projects, setProjects] = useState<ProjectDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProjects = useCallback(async (selected: FilterValue) => {
    setLoading(true);
    setError(null);
    try {
      const qs = selected === 'all' ? '' : `?category=${encodeURIComponent(selected)}`;
      const res = await fetch(`/api/projects${qs}`);
      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      setProjects(Array.isArray(data.projects) ? data.projects : []);
    } catch {
      setError(t.projects.errorState);
    } finally {
      setLoading(false);
    }
  }, [t.projects.errorState]);

  useEffect(() => {
    loadProjects(filter);
  }, [filter, loadProjects]);

  const filterOptions: FilterValue[] = ['all', 'residential', 'commercial', 'architecture'];

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="border-b border-[#D8D0C3] pb-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
              {t.projects.eyebrow}
            </p>
            <h1 className="mt-4 font-editorial text-[44px] font-normal leading-[1.04] text-[#292925] sm:text-[60px] lg:text-[68px]">
              {t.projects.heading}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-lg text-[15px] leading-relaxed text-[#292925]/78">
              {t.projects.lead}
            </p>
            <p className="mt-3 text-xs italic text-[#655E4F]">
              {t.projects.sampleBanner}
            </p>
          </div>
        </div>

        {/* Category Filter Controls */}
        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt)}
                  className={`min-h-[44px] cursor-pointer whitespace-nowrap border-b pb-1 text-[13px] tracking-[0.05em] transition-colors ${
                    active
                      ? 'border-[#292925] font-medium text-[#292925]'
                      : 'border-transparent text-[#655E4F] hover:text-[#292925]'
                  }`}
                >
                  {t.projects.filters[opt]}
                </button>
              );
            })}
          </div>
          {!loading && !error && (
            <span className="text-xs tracking-[0.08em] text-[#655E4F] tabular-nums">
              {String(projects.length).padStart(2, '0')}
            </span>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-12">
          <div className="animate-pulse md:col-span-7">
            <div className="aspect-[16/10] bg-[#D8D0C3]/45" />
            <div className="mt-5 h-7 w-1/2 bg-[#D8D0C3]/45" />
          </div>
          <div className="animate-pulse md:col-span-5">
            <div className="aspect-[4/5] bg-[#D8D0C3]/45" />
            <div className="mt-5 h-7 w-1/2 bg-[#D8D0C3]/45" />
          </div>
        </div>
      ) : error ? (
        <div className="mt-14 border border-[#D8D0C3] bg-[#FFFFFF] px-8 py-14 text-center">
          <p className="text-sm text-[#292925]/80">{error}</p>
          <button
            type="button"
            onClick={() => loadProjects(filter)}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center border border-[#292925] px-6 text-xs font-medium tracking-[0.06em] text-[#292925] hover:bg-[#292925] hover:text-[#F5F2EC]"
          >
            {t.projects.retry}
          </button>
        </div>
      ) : projects.length === 0 ? (
        <div className="mt-14 border-b border-[#D8D0C3] pb-16 text-center">
          <p className="font-editorial text-2xl text-[#292925]/75">
            {t.projects.emptyState}
          </p>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-12 md:items-start lg:gap-x-12 lg:gap-y-20">
          {projects.map((project, idx) => {
            const slot =
              projects.length >= 2
                ? EDITORIAL_LAYOUT[idx % EDITORIAL_LAYOUT.length]
                : { col: 'md:col-span-8', aspect: 'aspect-[16/10]' };
            return (
              <Reveal
                key={project.id}
                delay={(idx % 2) * 0.05}
                className={slot.col}
              >
                <ProjectCard
                  project={project}
                  indexCode={String(idx + 1).padStart(2, '0')}
                  aspectClassName={slot.aspect}
                />
              </Reveal>
            );
          })}
        </div>
      )}
    </div>
  );
}
