import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { EditorialImage } from '../components/ui/EditorialImage.tsx';
import { Reveal } from '../components/ui/Reveal.tsx';
import { ProjectCard } from '../components/projects/ProjectCard.tsx';
import { useI18n } from '../i18n/I18nContext.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import type { ProjectDTO, ServiceDTO } from '../types/domain.ts';

export function Home() {
  const { t, pick } = useI18n();
  usePageMeta(t.meta.homeTitle, t.meta.homeDesc);

  const [projects, setProjects] = useState<ProjectDTO[]>([]);
  const [services, setServices] = useState<ServiceDTO[]>([]);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/projects').then((r) => (r.ok ? r.json() : { projects: [] })),
      fetch('/api/services').then((r) => (r.ok ? r.json() : { services: [] })),
    ])
      .then(([pData, sData]) => {
        if (!active) return;
        const allProjects: ProjectDTO[] = Array.isArray(pData.projects) ? pData.projects : [];
        const featured = allProjects.filter((p) => p.isFeatured);
        setProjects(featured.length > 0 ? featured.slice(0, 4) : allProjects.slice(0, 4));
        setServices(Array.isArray(sData.services) ? sData.services : []);
      })
      .catch(() => {
        if (!active) return;
        setProjects([]);
        setServices([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const activeService = services[activeServiceIdx] ?? services[0] ?? null;

  return (
    <div>
      {/* 1. Hero Section — Monograph Masthead + Panoramic Courtyard Frame */}
      <section className="border-b border-[#D8D0C3]">
        {/* Upper Editorial Masthead */}
        <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12 lg:px-12 lg:pb-10 lg:pt-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#655E4F]">
                {t.home.heroKicker}
              </p>
              <h1 className="mt-5 max-w-[16ch] font-editorial text-[42px] font-normal leading-[1.02] tracking-[-0.025em] text-[#292925] sm:text-[58px] lg:mt-6 lg:max-w-[17ch] lg:text-[68px] xl:text-[78px]">
                {t.home.heroHeadline}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-end lg:col-span-4 lg:pb-1.5"
            >
              <p className="max-w-[40ch] text-[15px] leading-[1.68] text-[#292925]/78">
                {t.home.heroLead}
              </p>

              {/* Desktop CTAs inline with lead copy */}
              <div className="mt-7 hidden flex-wrap items-center gap-6 lg:flex">
                <Link
                  to="/projects"
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#292925] px-7 text-[13px] font-medium tracking-[0.05em] text-[#F5F2EC] transition-colors hover:bg-[#827967]"
                >
                  <span>{t.home.heroPrimaryCta}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center border-b border-[#292925]/55 pb-1 text-[13px] font-medium tracking-[0.04em] text-[#292925] transition-colors hover:border-[#292925]"
                >
                  {t.home.heroSecondaryCta}
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Expansive Architectural Hero Photograph */}
        <div className="mx-auto max-w-[1440px] sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <EditorialImage
              src="hero_courtyard_villa"
              alt="MAKON — Contemporary travertine courtyard residence in Uzbekistan"
              aspectClassName="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] lg:max-h-[560px]"
              eager
            />
          </motion.div>

          {/* Mobile/Tablet CTA block placed directly beneath photograph */}
          <div className="flex flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:px-0 lg:hidden">
            <Link
              to="/projects"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#292925] px-7 text-[13px] font-medium tracking-[0.05em] text-[#F5F2EC] transition-colors hover:bg-[#827967] sm:w-auto"
            >
              <span>{t.home.heroPrimaryCta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center border border-[#D8D0C3] px-7 text-[13px] font-medium tracking-[0.04em] text-[#292925] transition-colors hover:border-[#292925] sm:w-auto"
            >
              {t.home.heroSecondaryCta}
            </Link>
          </div>

          {/* Quiet Monograph Caption Strip */}
          <div className="flex items-center justify-between gap-4 border-t border-[#D8D0C3] px-5 py-4 text-[12px] tracking-[0.06em] text-[#655E4F] sm:px-0 lg:py-5">
            <span>{t.brand.tagline}</span>
            <div className="flex items-center gap-6">
              <span className="hidden sm:inline">{t.brand.region}</span>
              <a
                href="#studio-intro"
                className="inline-flex items-center gap-1.5 text-[#292925] transition-colors hover:text-[#827967]"
                aria-label="Scroll to studio introduction"
              >
                <span className="hidden text-[11px] tracking-[0.1em] md:inline">
                  {t.home.introEyebrow}
                </span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Studio Introduction */}
      <section
        id="studio-intro"
        className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <EditorialImage
                src="studio_atelier_table"
                alt="MAKON material library with travertine, oak, linen, and architectural plans"
                aspectClassName="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/4]"
              />
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
                {t.home.introEyebrow}
              </p>
              <h2 className="mt-4 font-editorial text-[34px] font-normal leading-[1.08] text-[#292925] sm:text-[46px] lg:text-[50px]">
                {t.home.introHeading}
              </h2>
              <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.75] text-[#292925]/78">
                {t.home.introBody}
              </p>
              <Link
                to="/studio"
                className="group mt-8 inline-flex min-h-[44px] items-center gap-2 border-b border-[#292925] pb-1 text-[13px] font-medium tracking-[0.05em] text-[#292925] transition-colors hover:border-[#827967] hover:text-[#827967]"
              >
                <span>{t.home.introLink}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Featured Projects — Asymmetric Monograph Grid */}
      <section className="border-t border-[#D8D0C3]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col justify-between gap-5 border-b border-[#D8D0C3] pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
                {t.home.featuredEyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-[34px] font-normal leading-tight text-[#292925] sm:text-[48px]">
                {t.home.featuredHeading}
              </h2>
            </div>
            <Link
              to="/projects"
              className="group inline-flex min-h-[44px] w-fit items-center gap-2 text-[13px] font-medium tracking-[0.05em] text-[#292925] transition-colors hover:text-[#827967]"
            >
              <span>{t.home.featuredLink}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>

          {loading ? (
            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="animate-pulse md:col-span-7">
                <div className="aspect-[16/10] bg-[#D8D0C3]/45" />
                <div className="mt-5 h-6 w-1/2 bg-[#D8D0C3]/45" />
              </div>
              <div className="animate-pulse md:col-span-5">
                <div className="aspect-[4/5] bg-[#D8D0C3]/45" />
                <div className="mt-5 h-6 w-1/2 bg-[#D8D0C3]/45" />
              </div>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-12 md:items-start lg:gap-x-12 lg:gap-y-20">
              {projects.map((project, index) => {
                // Editorial staggered cadence: 7/5 then 5/7
                const layoutClasses = [
                  'md:col-span-7',
                  'md:col-span-5 md:mt-16',
                  'md:col-span-5',
                  'md:col-span-7 md:mt-8',
                ][index % 4];
                const aspectClasses = [
                  'aspect-[4/3] md:aspect-[16/10]',
                  'aspect-[4/3] md:aspect-[4/5]',
                  'aspect-[4/3] md:aspect-[4/5]',
                  'aspect-[4/3] md:aspect-[16/10]',
                ][index % 4];
                return (
                  <Reveal
                    key={project.id}
                    delay={index * 0.05}
                    className={layoutClasses}
                  >
                    <ProjectCard
                      project={project}
                      indexCode={String(index + 1).padStart(2, '0')}
                      aspectClassName={aspectClasses}
                    />
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Services Overview — Numbered Editorial List with Live Visual Preview */}
      <section className="border-t border-[#D8D0C3] bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col justify-between gap-5 border-b border-[#D8D0C3] pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
                {t.home.servicesEyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-[34px] font-normal leading-tight text-[#292925] sm:text-[48px]">
                {t.home.servicesHeading}
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex min-h-[44px] w-fit items-center gap-2 text-[13px] font-medium tracking-[0.05em] text-[#292925] transition-colors hover:text-[#827967]"
            >
              <span>{t.home.servicesLink}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Desktop Sticky Architectural Preview */}
            <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
              <div className="relative overflow-hidden bg-[#F5F2EC] aspect-[4/5]">
                <AnimatePresence mode="wait">
                  {activeService && (
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full"
                    >
                      <EditorialImage
                        src={activeService.imageUrl}
                        alt={pick(activeService.titleUz, activeService.titleRu)}
                        aspectClassName="aspect-[4/5]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {activeService && (
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#D8D0C3] pt-3 text-xs text-[#655E4F]">
                  <span className="tabular-nums">{activeService.numberCode}</span>
                  <span>{pick(activeService.titleUz, activeService.titleRu)}</span>
                </div>
              )}
            </div>

            {/* Numbered Editorial Services List */}
            <div className="divide-y divide-[#D8D0C3] border-b border-[#D8D0C3] lg:col-span-7 lg:border-t">
              {services.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                const title = pick(service.titleUz, service.titleRu);
                return (
                  <Link
                    key={service.id}
                    to={`/services#${service.slug}`}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onFocus={() => setActiveServiceIdx(idx)}
                    className={`group block py-6 transition-colors sm:py-7 lg:px-4 ${
                      isActive ? 'lg:bg-[#F5F2EC]/70' : 'hover:bg-[#F5F2EC]/45'
                    }`}
                  >
                    {/* Mobile / Tablet visual preview */}
                    <div className="mb-4 overflow-hidden lg:hidden">
                      <EditorialImage
                        src={service.imageUrl}
                        alt={title}
                        aspectClassName="aspect-[16/9]"
                        className="group-hover:[&_img]:scale-[1.03]"
                      />
                    </div>

                    <div className="grid grid-cols-12 items-baseline gap-x-4 gap-y-2">
                      <span
                        className={`col-span-2 text-xs font-medium tracking-[0.08em] tabular-nums transition-colors sm:col-span-1 ${
                          isActive ? 'text-[#292925]' : 'text-[#655E4F]'
                        }`}
                      >
                        {service.numberCode}
                      </span>
                      <div className="col-span-8 sm:col-span-9">
                        <h3 className="font-editorial text-[26px] leading-snug text-[#292925] transition-colors group-hover:text-[#827967] sm:text-[32px]">
                          {title}
                        </h3>
                        <p className="mt-2 max-w-[50ch] text-sm leading-relaxed text-[#292925]/72">
                          {pick(service.shortDescUz, service.shortDescRu)}
                        </p>
                      </div>
                      <span className="col-span-2 flex justify-end self-center text-[#292925]/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#292925]">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Studio Philosophy */}
      <section className="bg-[#292925] text-[#F5F2EC]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-28">
          <Reveal>
            <p className="text-[12px] font-medium tracking-[0.12em] text-[#D8D0C3]/80">
              {t.home.philosophyEyebrow}
            </p>
            <blockquote className="mt-7 max-w-4xl font-editorial text-[32px] font-normal leading-[1.14] text-[#F5F2EC] sm:text-[46px] lg:text-[54px]">
              “{t.home.philosophyQuote}”
            </blockquote>
            <p className="mt-7 max-w-2xl text-[15px] leading-[1.75] text-[#F5F2EC]/78">
              {t.home.philosophyBody}
            </p>

            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#F5F2EC]/20 pt-10 md:grid-cols-3 md:gap-12">
              {t.home.pillars.map((pillar) => (
                <div key={pillar.num}>
                  <span className="text-xs tracking-[0.1em] text-[#D8D0C3]/75 tabular-nums">
                    {pillar.num}
                  </span>
                  <h3 className="mt-3 font-editorial text-2xl text-[#F5F2EC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F5F2EC]/75">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Process Preview */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-col justify-between gap-5 border-b border-[#D8D0C3] pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
              {t.home.processEyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-[34px] font-normal leading-tight text-[#292925] sm:text-[48px]">
              {t.home.processHeading}
            </h2>
          </div>
          <Link
            to="/process"
            className="group inline-flex min-h-[44px] w-fit items-center gap-2 text-[13px] font-medium tracking-[0.05em] text-[#292925] transition-colors hover:text-[#827967]"
          >
            <span>{t.home.processLink}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.slice(0, 4).map((step) => (
            <div key={step.num} className="border-t border-[#D8D0C3] pt-5">
              <span className="text-xs font-medium tracking-[0.08em] text-[#655E4F] tabular-nums">
                {step.num}
              </span>
              <h3 className="mt-3 font-editorial text-2xl text-[#292925]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#292925]/72">
                {step.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Contact CTA */}
      <section className="border-t border-[#D8D0C3] bg-[#D8D0C3]/30">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <Reveal>
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[12px] font-medium tracking-[0.12em] text-[#655E4F]">
                  {t.home.ctaEyebrow}
                </p>
                <h2 className="mt-3 font-editorial text-[36px] font-normal leading-[1.08] text-[#292925] sm:text-[50px]">
                  {t.home.ctaHeading}
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#292925]/78">
                  {t.home.ctaBody}
                </p>
              </div>
              <div className="lg:col-span-5 lg:justify-self-end">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 bg-[#292925] px-8 text-[13px] font-medium tracking-[0.06em] text-[#F5F2EC] transition-colors hover:bg-[#827967] sm:w-auto"
                >
                  <span>{t.home.ctaButton}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
