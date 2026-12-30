import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { EditorialImage } from '../components/ui/EditorialImage.tsx';
import { ProjectCard } from '../components/projects/ProjectCard.tsx';
import { Lightbox } from '../components/projects/Lightbox.tsx';
import { useI18n } from '../i18n/I18nContext.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import type { ProjectDTO } from '../types/domain.ts';

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { t, pick } = useI18n();

  const [project, setProject] = useState<ProjectDTO | null>(null);
  const [related, setRelated] = useState<ProjectDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    setLoading(true);
    setNotFound(false);

    Promise.all([
      fetch(`/api/projects/${encodeURIComponent(slug)}`),
      fetch('/api/projects'),
    ])
      .then(async ([detailRes, allRes]) => {
        if (!active) return;
        if (detailRes.status === 404 || !detailRes.ok) {
          setNotFound(true);
          setProject(null);
          return;
        }
        const detailData = await detailRes.json();
        const allData = allRes.ok ? await allRes.json() : { projects: [] };
        const current: ProjectDTO = detailData.project;
        setProject(current);
        const allList: ProjectDTO[] = Array.isArray(allData.projects) ? allData.projects : [];
        const others = allList.filter((item) => item.slug !== current.slug);
        const sameCat = others.filter((item) => item.category === current.category);
        setRelated((sameCat.length >= 2 ? sameCat : others).slice(0, 2));
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const title = project ? pick(project.titleUz, project.titleRu) : t.meta.projectsTitle;
  const summary = project ? pick(project.summaryUz, project.summaryRu) : t.meta.projectsDesc;
  usePageMeta(`${title} — MAKON`, summary);

  if (loading) {
    return (
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="animate-pulse space-y-8">
          <div className="h-4 w-36 bg-[#D8D0C3]/45" />
          <div className="h-14 w-2/3 bg-[#D8D0C3]/45" />
          <div className="aspect-[16/9] w-full bg-[#D8D0C3]/45" />
        </div>
      </div>
    );
  }

  if (notFound || !project) {
    return (
      <div className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12">
        <h1 className="font-editorial text-4xl text-[#292925]">
          {t.projectDetail.notFound}
        </h1>
        <Link
          to="/projects"
          className="mt-8 inline-flex items-center gap-2 border-b border-[#292925] pb-1 text-sm text-[#292925]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          <span>{t.projectDetail.backToProjects}</span>
        </Link>
      </div>
    );
  }

  const gallery =
    project.galleryImages.length > 0 ? project.galleryImages : [project.coverImage];
  const materials = pick(project.materialsUz, project.materialsRu);
  const location = pick(project.locationUz, project.locationRu);

  return (
    <div>
      {/* Top Meta & Title */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-12 sm:px-8 lg:px-12 lg:pt-16">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs tracking-[0.06em] text-[#827967] transition-colors hover:text-[#292925]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>{t.projectDetail.backToProjects}</span>
        </Link>

        <h1 className="mt-8 font-editorial text-[44px] font-normal leading-[1.04] text-[#292925] sm:text-[60px] lg:text-[72px]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#292925]/75">
          {summary}
        </p>

        {/* Unboxed Spec Strip */}
        <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-[#D8D0C3] py-6 sm:grid-cols-4">
          <div>
            <dt className="text-[11px] tracking-[0.08em] text-[#827967]">
              {t.projectDetail.location}
            </dt>
            <dd className="mt-1.5 text-sm text-[#292925]">{location}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.08em] text-[#827967]">
              {t.projectDetail.category}
            </dt>
            <dd className="mt-1.5 text-sm text-[#292925]">
              {t.projects.filters[project.category]}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.08em] text-[#827967]">
              {t.projectDetail.year}
            </dt>
            <dd className="mt-1.5 text-sm text-[#292925] tabular-nums">{project.year}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.08em] text-[#827967]">
              {t.projectDetail.area}
            </dt>
            <dd className="mt-1.5 text-sm text-[#292925] tabular-nums">
              {project.areaSqm} {t.projects.areaUnit}
            </dd>
          </div>
        </dl>
      </section>

      {/* Hero Cover Image */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => setLightboxIdx(0)}
          className="group relative block w-full cursor-zoom-in overflow-hidden text-left"
          aria-label={`${title} — fullscreen view`}
        >
          <EditorialImage
            src={project.coverImage}
            alt={title}
            aspectClassName="aspect-[16/9]"
            eager
            className="group-hover:[&_img]:scale-[1.015]"
          />
          <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center bg-[#292925]/75 text-[#F5F2EC] opacity-0 transition-opacity group-hover:opacity-100">
            <Expand className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </button>
      </section>

      {/* Narrative & Materials */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="font-editorial text-3xl text-[#292925]">
                {t.projectDetail.overview}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#292925]/80">
                {pick(project.descriptionUz, project.descriptionRu)}
              </p>
            </div>
            <div className="border-t border-[#D8D0C3] pt-10">
              <h2 className="font-editorial text-3xl text-[#292925]">
                {t.projectDetail.concept}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#292925]/80">
                {pick(project.conceptUz, project.conceptRu)}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-[#D8D0C3] bg-[#FFFFFF] p-7">
              <h2 className="font-editorial text-2xl text-[#292925]">
                {t.projectDetail.materials}
              </h2>
              <ul className="mt-5 divide-y divide-[#D8D0C3] text-sm text-[#292925]/80">
                {materials.map((mat) => (
                  <li key={mat} className="py-3 first:pt-0 last:pb-0">
                    {mat}
                  </li>
                ))}
              </ul>

              {project.isSample && (
                <p className="mt-6 border-t border-[#D8D0C3] pt-5 text-xs leading-relaxed text-[#827967]">
                  {t.projectDetail.sampleDisclaimer}
                </p>
              )}

              <Link
                to={`/contact?type=${project.category === 'architecture' ? 'architecture' : 'interior'}`}
                className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#292925] px-5 text-xs font-medium tracking-[0.06em] text-[#F5F2EC] transition-colors hover:bg-[#827967]"
              >
                <span>{t.projectDetail.discussCta}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Gallery Grid */}
      {gallery.length > 1 && (
        <section className="border-t border-[#D8D0C3] bg-[#FFFFFF]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <h2 className="font-editorial text-3xl text-[#292925]">
              {t.projectDetail.gallery}
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative block cursor-zoom-in overflow-hidden text-left"
                >
                  <EditorialImage
                    src={img}
                    alt={`${title} — ${idx + 1}`}
                    aspectClassName="aspect-[4/3]"
                    className="group-hover:[&_img]:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="border-t border-[#D8D0C3]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <h2 className="font-editorial text-3xl text-[#292925] sm:text-4xl">
              {t.projectDetail.related}
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        images={gallery}
        activeIndex={lightboxIdx}
        altPrefix={title}
        onClose={() => setLightboxIdx(null)}
        onChange={(next) => setLightboxIdx(next)}
      />
    </div>
  );
}
