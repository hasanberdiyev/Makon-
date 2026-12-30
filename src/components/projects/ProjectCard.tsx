import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EditorialImage } from '../ui/EditorialImage.tsx';
import { useI18n } from '../../i18n/I18nContext.tsx';
import type { ProjectDTO } from '../../types/domain.ts';

interface ProjectCardProps {
  project: ProjectDTO;
  aspectClassName?: string;
  indexCode?: string;
}

export function ProjectCard({
  project,
  aspectClassName = 'aspect-[4/3]',
  indexCode,
}: ProjectCardProps) {
  const { t, pick } = useI18n();
  const title = pick(project.titleUz, project.titleRu);
  const location = pick(project.locationUz, project.locationRu);
  const categoryLabel = t.projects.filters[project.category];

  return (
    <article className="group">
      <Link to={`/projects/${project.slug}`} className="block focus-visible:outline-offset-4">
        <div className="relative overflow-hidden bg-[#D8D0C3]/35">
          <EditorialImage
            src={project.coverImage}
            alt={`${title} — ${location}`}
            aspectClassName={aspectClassName}
            className="group-hover:[&_img]:scale-[1.035]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#292925]/0 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#292925]/10"
          />
        </div>

        <div className="mt-4 flex items-start justify-between gap-4 border-b border-[#D8D0C3] pb-5 transition-colors group-hover:border-[#292925]/55">
          <div className="min-w-0">
            <div className="flex items-baseline gap-3">
              {indexCode && (
                <span className="shrink-0 text-[11px] font-medium tracking-[0.08em] text-[#655E4F] tabular-nums">
                  {indexCode}
                </span>
              )}
              <h3 className="font-editorial text-[26px] leading-[1.12] text-[#292925] transition-colors group-hover:text-[#655E4F] sm:text-[32px]">
                {title}
              </h3>
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] leading-snug text-[#655E4F]">
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{location}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {project.areaSqm} {t.projects.areaUnit}
              </span>
              {project.isSample && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="italic">{t.projects.sampleTag}</span>
                </>
              )}
            </p>
          </div>
          <span
            className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#655E4F] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#292925]"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </article>
  );
}
