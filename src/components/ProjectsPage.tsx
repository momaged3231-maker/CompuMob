import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  MessageCircle,
  Upload,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPUMOB_MAPS_PROFILE } from '../data/googleReviews';
import {
  filterProjectsByCategory,
  getLocalizedProjects,
  PORTFOLIO_UI,
  type PortfolioProject,
  type ProjectCategoryId,
} from '../data/projects';
import { CONTACT_PHONES, type ServiceItem } from '../data/services';
import type { Locale } from '../i18n/types';
import { buildWhatsAppUrl } from '../utils/contact';
import {
  mergePortfolioProjects,
  type CmsProjectRecord,
  type PortfolioDisplayMode,
} from '../utils/cmsValidation';
import {
  InteractiveTiltStage,
  MagneticWrap,
  PRECISION_EASE,
  ScrollReveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';

interface ProjectsPageProps {
  locale: Locale;
  services: ServiceItem[];
  initialProjectId?: string | null;
  customProjects?: CmsProjectRecord[];
  portfolioDisplayMode?: PortfolioDisplayMode;
  onBackHome: () => void;
  onOpenAdmin: () => void;
  onRequestConsultation: (serviceTitle?: string) => void;
}

const CATEGORY_ORDER: ProjectCategoryId[] = [
  'all',
  'cctv',
  'networking',
  'smart-security',
  'audio-pos',
  'ups-it',
];

export function ProjectsPage({
  locale,
  services,
  initialProjectId,
  customProjects = [],
  portfolioDisplayMode = 'combined',
  onBackHome,
  onOpenAdmin,
  onRequestConsultation,
}: ProjectsPageProps) {
  const isRtl = locale === 'ar';
  const ui = PORTFOLIO_UI[locale];
  const allProjects = useMemo(() => {
    const builtIn = getLocalizedProjects(locale);
    return mergePortfolioProjects(
      customProjects,
      builtIn,
      portfolioDisplayMode,
    );
  }, [locale, customProjects, portfolioDisplayMode]);

  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    initialProjectId ?? null,
  );
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [brokenUrls, setBrokenUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialProjectId) {
      setSelectedProjectId(initialProjectId);
      setActivePhotoIndex(0);
    }
  }, [initialProjectId]);

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(allProjects, activeCategory),
    [allProjects, activeCategory],
  );

  const selectedProject: PortfolioProject | undefined = useMemo(
    () => allProjects.find((p) => p.id === selectedProjectId),
    [allProjects, selectedProjectId],
  );

  const featuredProject = allProjects[0];

  // Keyboard navigation inside lightbox modal (ESC / Left / Right)
  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProjectId(null);
      } else if (event.key === 'ArrowRight') {
        setActivePhotoIndex((prev) =>
          (prev + 1) % selectedProject.photos.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) =>
          (prev - 1 + selectedProject.photos.length) %
          selectedProject.photos.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const openProjectModal = (projectId: string) => {
    setSelectedProjectId(projectId);
    setActivePhotoIndex(0);
  };

  const handleRequestSimilarVisit = (project: PortfolioProject) => {
    const matchingService = services.find((s) => s.slug === project.serviceSlug);
    setSelectedProjectId(null);
    onRequestConsultation(matchingService?.title);
  };

  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div
      data-testid="projects-page"
      className="bg-slate-50 dark:bg-slate-950"
    >
      {/* Editorial Split Hero */}
      <section className="tech-bg-hero border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-12 lg:pb-16">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6 sm:mb-8"
          >
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              {ui.homeCrumb}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 dark:text-slate-100 font-semibold">
              {ui.projectsCrumb}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
            {/* Left Typographic Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: PRECISION_EASE }}
              className="lg:col-span-6 flex flex-col justify-between gap-6 sm:gap-8"
            >
              <div className="space-y-4 sm:space-y-5">
                <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
                  {ui.eyebrow}
                </p>
                <h1 className="text-[1.85rem] sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-950 dark:text-white tracking-tight leading-[1.18] sm:leading-[1.15] text-balance">
                  {ui.heading}
                </h1>
                <p className="text-[15px] sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  {ui.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-1 sm:pt-2">
                <MagneticWrap className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => onRequestConsultation()}
                    className="cta-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-xl sm:rounded-lg text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] shadow-md shadow-blue-600/20 hover:shadow-lg transition-all duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <span>{ui.requestSiteVisit}</span>
                    <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                  </button>
                </MagneticWrap>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 rounded-xl sm:rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 active:scale-[0.97] transition-all duration-150 cursor-pointer whitespace-nowrap"
                >
                  <BackArrow className="w-4 h-4" aria-hidden="true" />
                  <span>{ui.backHomeBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  data-testid="projects-open-admin"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 sm:py-3 rounded-xl sm:rounded-lg text-sm font-semibold text-[#0052cc] dark:text-blue-400 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-800 active:scale-[0.97] transition-all duration-150 cursor-pointer whitespace-nowrap"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {(
                      {
                        ar: 'رفع وإدارة الأعمال',
                        en: 'Manage Projects',
                        de: 'Projekte verwalten',
                        fr: 'Gérer les projets',
                        ru: 'Управление проектами',
                      } satisfies Record<Locale, string>
                    )[locale]}
                  </span>
                </button>
              </div>
            </motion.div>

            {/* Right Featured Installation Photo Showcase with 3D Tilt */}
            {featuredProject && (
              <InteractiveTiltStage
                maxTilt={5}
                parallaxOffset={18}
                className="lg:col-span-6 w-full"
              >
                <button
                  type="button"
                  onClick={() => openProjectModal(featuredProject.id)}
                  aria-label={`${ui.viewProjectBtn}: ${featuredProject.title}`}
                  className="group relative block w-full h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {!brokenUrls[featuredProject.photos[0].src] ? (
                    <OptimizedImage
                      src={featuredProject.photos[0].src}
                      alt={featuredProject.photos[0].alt}
                      priority
                      sizes="(max-width: 1024px) 94vw, 600px"
                      wrapperClassName="absolute inset-0"
                      onFatalError={() =>
                        setBrokenUrls((prev) => ({
                          ...prev,
                          [featuredProject.photos[0].src]: true,
                        }))
                      }
                      className="w-full h-full object-cover group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center p-8 text-slate-300 font-semibold">
                      {featuredProject.title}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-300">
                      <span>{ui.featuredLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredProject.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{featuredProject.year}</span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {featuredProject.title}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 group-hover:text-blue-300 transition-colors pt-1">
                      <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {ui.viewProjectBtn} ({ui.photosCount(featuredProject.photos.length)})
                      </span>
                    </span>
                  </div>
                </button>
              </InteractiveTiltStage>
            )}
          </div>

          {/* Full-Width 4-Column Proof Strip Below Hero Split */}
          <StaggerContainer
            staggerDelay={0.07}
            className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <StaggerItem className="space-y-1">
              <p className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white tabular-nums">
                {ui.proof.projectsValue}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {ui.proof.projectsDesc}
              </p>
            </StaggerItem>
            <StaggerItem className="space-y-1">
              <p className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
                {ui.proof.areasValue}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {ui.proof.areasDesc}
              </p>
            </StaggerItem>
            <StaggerItem className="space-y-1">
              <p className="text-xl sm:text-2xl font-extrabold text-[#0052cc] dark:text-blue-400">
                {ui.proof.tiandyValue}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {ui.proof.tiandyDesc}
              </p>
            </StaggerItem>
            <StaggerItem className="space-y-1">
              <a
                href={COMPUMOB_MAPS_PROFILE.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col space-y-1"
              >
                <p className="text-xl sm:text-2xl font-extrabold text-amber-500 tabular-nums group-hover:underline">
                  {ui.proof.ratingValue}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {ui.proof.ratingDesc}
                </p>
              </a>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Filterable Portfolio Gallery Section */}
      <section className="py-12 sm:py-14 lg:py-20 tech-bg-band border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Segmented Control */}
          <ScrollReveal className="mb-8 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label={ui.projectsCrumb}
              className="inline-flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              {CATEGORY_ORDER.map((categoryId) => {
                const count =
                  categoryId === 'all'
                    ? allProjects.length
                    : allProjects.filter((p) => p.category === categoryId).length;
                const isSelected = activeCategory === categoryId;
                const label =
                  categoryId === 'all'
                    ? ui.allFilterLabel
                    : ui.categories[categoryId];

                return (
                  <button
                    key={categoryId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-testid={`project-filter-${categoryId}`}
                    onClick={() => setActiveCategory(categoryId)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isSelected
                        ? 'bg-[#0052cc] text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`text-xs tabular-nums ${
                        isSelected
                          ? 'text-blue-100'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Media-First Project Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: PRECISION_EASE }}
              data-testid="projects-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
            >
              {filteredProjects.map((project, idx) => {
                const isHeroBento = activeCategory === 'all' && idx === 0;
                const cover = project.photos[0];

                return (
                  <SpotlightCard
                    key={project.id}
                    as="article"
                    testId={`project-card-${project.id}`}
                    className={`group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0052cc]/60 dark:hover:border-blue-500/60 ${
                      isHeroBento ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    {/* Clickable Photo Frame */}
                    <button
                      type="button"
                      onClick={() => openProjectModal(project.id)}
                      aria-label={`${ui.viewProjectBtn}: ${project.title}`}
                      className={`relative w-full overflow-hidden bg-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
                        isHeroBento ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      {!brokenUrls[cover.src] ? (
                        <OptimizedImage
                          src={cover.src}
                          alt={cover.alt}
                          sizes={
                            isHeroBento
                              ? '(max-width: 768px) 94vw, 760px'
                              : '(max-width: 768px) 94vw, (max-width: 1024px) 46vw, 390px'
                          }
                          onFatalError={() =>
                            setBrokenUrls((prev) => ({
                              ...prev,
                              [cover.src]: true,
                            }))
                          }
                          className="w-full h-full object-cover group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center p-6 text-slate-300 text-sm font-semibold">
                          {project.title}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 px-4 py-3 flex items-center justify-between gap-2 text-xs text-slate-200">
                        <span dir="ltr" className="font-medium truncate">
                          {project.specsLine}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0 font-semibold text-white tabular-nums">
                          <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{ui.photosCount(project.photos.length)}</span>
                        </span>
                      </div>
                    </button>

                    {/* Project Copy & Action */}
                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        {/* Unboxed Metadata Line */}
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                          <span className="text-[#0052cc] dark:text-blue-400 font-semibold">
                            {ui.categories[project.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.location}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white leading-snug">
                          {project.title}
                        </h3>

                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => openProjectModal(project.id)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline cursor-pointer"
                        >
                          <span>{ui.viewProjectBtn}</span>
                          <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {project.duration}
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Fullscreen Project Photo Gallery & Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            data-testid="project-lightbox-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25, ease: PRECISION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#0052cc] dark:text-blue-400">
                      {ui.categories[selectedProject.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {selectedProject.location}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.clientType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.year}</span>
                  </div>
                  <h2
                    id="project-modal-title"
                    className="text-base sm:text-xl font-bold text-slate-950 dark:text-white truncate mt-0.5"
                  >
                    {selectedProject.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label={ui.closeModalLabel}
                  data-testid="close-project-modal"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Main Lightbox Photo Viewer */}
              <div className="p-5 sm:p-6 space-y-6">
                <div className="space-y-3">
                  <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <OptimizedImage
                      key={selectedProject.photos[activePhotoIndex].src}
                      src={selectedProject.photos[activePhotoIndex].src}
                      alt={selectedProject.photos[activePhotoIndex].alt}
                      priority
                      sizes="(max-width: 1024px) 94vw, 960px"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 sm:p-5 flex items-end justify-between gap-4">
                      <p className="text-xs sm:text-sm text-white leading-relaxed">
                        {selectedProject.photos[activePhotoIndex].caption}
                      </p>
                      <span
                        dir="ltr"
                        className="text-xs font-semibold text-slate-200 tabular-nums shrink-0"
                      >
                        {activePhotoIndex + 1} / {selectedProject.photos.length}
                      </span>
                    </div>

                    {selectedProject.photos.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActivePhotoIndex(
                              (prev) =>
                                (prev - 1 + selectedProject.photos.length) %
                                selectedProject.photos.length,
                            )
                          }
                          aria-label={ui.prevPhotoLabel}
                          className="absolute top-1/2 -translate-y-1/2 start-3 w-10 h-10 rounded-lg bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          {isRtl ? (
                            <ChevronRight className="w-5 h-5" aria-hidden="true" />
                          ) : (
                            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActivePhotoIndex(
                              (prev) =>
                                (prev + 1) % selectedProject.photos.length,
                            )
                          }
                          aria-label={ui.nextPhotoLabel}
                          className="absolute top-1/2 -translate-y-1/2 end-3 w-10 h-10 rounded-lg bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          {isRtl ? (
                            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="w-5 h-5" aria-hidden="true" />
                          )}
                        </button>
                      </>
                    )}
                  </div>

                  {/* Photo Thumbnail Strip */}
                  {selectedProject.photos.length > 1 && (
                    <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
                      {selectedProject.photos.map((photo, index) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setActivePhotoIndex(index)}
                          aria-label={photo.alt}
                          className={`relative w-24 sm:w-28 aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                            index === activePhotoIndex
                              ? 'border-[#0052cc] opacity-100'
                              : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <OptimizedImage
                            src={photo.src}
                            alt={photo.alt}
                            sizes="120px"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Case Study Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                        {ui.challengeHeading}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {selectedProject.challenge}
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                        {ui.solutionHeading}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                      {ui.deliverablesHeading}
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedProject.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0052cc] dark:text-blue-400 shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Modal Action Footer */}
                <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        CONTACT_PHONES[0].international,
                        ui.whatsappPrefill(selectedProject.title),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-xl sm:rounded-lg text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{ui.requestSimilarWhatsapp}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleRequestSimilarVisit(selectedProject)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-xl sm:rounded-lg text-sm font-semibold text-white bg-[#0052cc] hover:bg-[#003d99] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{ui.requestSiteVisit}</span>
                    </button>
                  </div>

                  <a
                    href={COMPUMOB_MAPS_PROFILE.mapsPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-[#0052cc] dark:hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Compu Mob · Dahab</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
