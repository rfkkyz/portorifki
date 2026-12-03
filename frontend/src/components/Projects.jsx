import { useEffect, useState } from 'react';
import {
  LiquidGlass,
  LiquidGlassButton,
} from '@/components/ui/apple-tahoe-liquid-glass-button';
import Carousel3D from './Carousel3D';
import Certifications from './Certifications';
import Designs from './Designs';
import DesktopScaleFrame from './DesktopScaleFrame';
import {
  AwardIcon,
  ChevronRightIcon,
  CloseIcon,
  EyeIcon,
  FolderGit2Icon,
  TagIcon,
} from './Icons';

const DEFAULT_COVERS = [
  '/projects/minisoccer-polinela.jpg',
  '/projects/portfolio-web.jpg',
];

function ProjectDetailModal({ project, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-md"
      />
      <div className="relative w-full max-w-2xl clay-modal overflow-hidden z-10 max-h-[90vh] flex flex-col animate-slide-up">
        <div className="relative h-52 sm:h-64 w-full overflow-hidden shrink-0">
          <img
            src={project.coverImg}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-blue-950/25 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="group absolute top-4 right-4 w-10 h-10 rounded-full clay-btn-secondary flex items-center justify-center cursor-pointer"
          >
            <CloseIcon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
          <div className="absolute bottom-4 left-6 flex items-center gap-2">
            <span className="clay-badge px-3 py-1 text-xs font-mono">
              {project.period}
            </span>
            <span className="px-3 py-1 rounded-full bg-blue-950/80 border border-white/30 text-pink-200 text-xs font-mono">
              Web Application
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-bold text-white"
            >
              {project.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-blue-100/90 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-pink-300 mb-2.5 flex items-center gap-1.5 font-semibold">
              <TagIcon className="w-4 h-4" />
              <span>Teknologi yang Digunakan</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {(project.technologies || []).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-blue-950/60 border border-blue-300/35 text-xs font-mono text-sky-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-blue-300/25 flex items-center justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-5 py-2 rounded-2xl clay-btn-secondary text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({
  projects = [],
  designs = [],
  certifications = [],
}) {
  const [mainTab, setMainTab] = useState('projects');
  const [subFilter, setSubFilter] = useState('Proyek Web');
  const [selectedProject, setSelectedProject] = useState(null);

  const mainTabs = [
    {
      id: 'projects',
      label: 'Projects & Desain',
      count: projects.length + designs.length,
      icon: FolderGit2Icon,
    },
    {
      id: 'certificates',
      label: 'Certificates',
      count: certifications.length,
      icon: AwardIcon,
    },
  ];

  const enrichedProjects = projects.map((p, idx) => ({
    ...p,
    coverImg: p.image || DEFAULT_COVERS[idx % DEFAULT_COVERS.length],
  }));

  const renderWebProjectCard = (project) => (
    <article
      key={project.id}
      className="clay-card flex h-full flex-col overflow-hidden group relative"
    >
      <span className="specular-sweep" aria-hidden="true" />
      <div className="relative h-32 sm:h-44 w-full overflow-hidden bg-blue-950/60">
        <img
          src={project.coverImg}
          alt={project.title}
          loading="lazy"
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-blue-950/75 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5">
          <span className="clay-badge px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-mono">
            {project.period}
          </span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300 bg-blue-950/55 backdrop-blur-xs">
          <button
            type="button"
            onClick={() => setSelectedProject(project)}
            className="min-h-[36px] px-3.5 py-1.5 rounded-full clay-btn-primary text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <EyeIcon className="w-3.5 h-3.5" />
            <span>Lihat Detail</span>
          </button>
        </div>
      </div>

      <div className="p-3.5 sm:p-5 flex flex-col flex-grow justify-between">
        <div>
          <div className="text-[10px] sm:text-[11px] font-mono font-semibold text-pink-300 uppercase tracking-wider mb-1">
            Proyek Web • {project.period}
          </div>
          <h3 className="font-display text-sm sm:text-lg font-bold text-white leading-snug group-hover:text-pink-300 transition-colors">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-blue-100/85 leading-relaxed line-clamp-2">
            {project.description}
          </p>

          {project.technologies?.length > 0 && (
            <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-1 sm:gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-blue-950/60 border border-blue-300/35 text-[10px] sm:text-[11px] font-mono text-sky-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-3.5 sm:mt-4 pt-3 border-t border-blue-300/25 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedProject(project)}
            className="min-h-[32px] px-1 text-xs sm:text-sm text-pink-300 hover:text-white font-bold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Detail Proyek</span>
            <ChevronRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="proyek"
      className="relative py-12 sm:py-24 px-3.5 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 overflow-x-clip"
    >
      {/* Header Seksi Karya & Kompetensi (ukuran penuh & jelas di mobile) */}
      <div className="flex flex-col items-center text-center mb-7 sm:mb-12">
        <div className="clay-badge inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-mono mb-2.5 sm:mb-3">
          <FolderGit2Icon className="w-3.5 h-3.5 text-pink-300" />
          <span>02 • PORTFOLIO &amp; SKILLS EXHIBIT</span>
        </div>
        <h2 className="portfolio-glow-text flex items-baseline justify-center gap-1.5 sm:gap-2 text-3xl sm:text-5xl md:text-6xl font-heading font-bold tracking-tight">
          <span>
            <span className="font-script text-5xl sm:text-7xl pr-0.5 sm:pr-1">K</span>
            arya &amp;
          </span>
          <span className="font-heading italic year-pink-text">Kompetensi.</span>
        </h2>
        <p className="mt-2.5 sm:mt-4 text-blue-100/85 text-xs sm:text-base max-w-2xl leading-relaxed px-2">
          Koleksi proyek pengembangan aplikasi web, karya desain grafis &amp;
          media sosial, sertifikasi pelatihan, serta keahlian teknologi yang saya
          kuasai.
        </p>
      </div>

      {/* Tab Utama Apple Tahoe Liquid Glass */}
      <div className="flex justify-center mb-6 sm:mb-10">
        <LiquidGlass
          material="clear"
          appearance="dark"
          refraction={20}
          bezel={20}
          blur={2}
          role="tablist"
          aria-label="Kategori Karya dan Kompetensi"
          className="p-1 sm:p-1.5 rounded-full inline-flex flex-nowrap items-center justify-center gap-1 sm:gap-1.5 max-w-full"
        >
          {mainTabs.map((tab) => {
            const IconComp = tab.icon;
            const isSelected = mainTab === tab.id;
            return (
              <LiquidGlassButton
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                interactive
                material="clear"
                appearance="dark"
                tint={isSelected ? '#2563eb' : undefined}
                refraction={10}
                size="sm"
                onClick={() => setMainTab(tab.id)}
                className={`!h-auto !min-h-[34px] sm:!min-h-[42px] !px-3 sm:!px-6 !py-1.5 sm:!py-2 !text-[11px] sm:!text-sm font-bold whitespace-nowrap ${
                  isSelected ? 'text-white' : 'text-blue-100 hover:text-white'
                }`}
              >
                <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono ${
                    isSelected
                      ? 'bg-white/25 text-white'
                      : 'bg-blue-950/60 text-pink-300'
                  }`}
                >
                  {tab.count}
                </span>
              </LiquidGlassButton>
            );
          })}
        </LiquidGlass>
      </div>

      {/* Panel 1: Projects & Karya Desain */}
      {mainTab === 'projects' && (
        <div role="tabpanel" className="animate-slide-up">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-7 sm:mb-10">
            {['Proyek Web', 'Karya Desain'].map((cat) => {
              const active = subFilter === cat;
              return (
                <LiquidGlassButton
                  key={cat}
                  id={cat === 'Proyek Web' ? 'tab-web' : 'tab-desain'}
                  type="button"
                  interactive
                  material="clear"
                  appearance="dark"
                  tint={active ? '#2563eb' : undefined}
                  refraction={10}
                  size="sm"
                  onClick={() => setSubFilter(cat)}
                  className={`min-h-[36px] sm:min-h-[38px] px-4 py-1.5 text-xs font-mono font-semibold ${
                    active ? 'text-white' : 'text-blue-100'
                  }`}
                >
                  {cat}
                </LiquidGlassButton>
              );
            })}
          </div>

          {subFilter === 'Proyek Web' && (
            <div id="panel-web">
              <Carousel3D
                key="carousel-web"
                items={enrichedProjects}
                ariaLabel="Carousel Proyek Web"
                renderItem={(project) => renderWebProjectCard(project)}
              />
            </div>
          )}

          {subFilter === 'Karya Desain' && (
            <div id="panel-desain">
              <Designs designs={designs} viewMode="carousel" />
            </div>
          )}
        </div>
      )}

      {/* Panel 2: Certificates */}
      {mainTab === 'certificates' && (
        <DesktopScaleFrame baseWidth={920}>
          <Certifications certifications={certifications} />
        </DesktopScaleFrame>
      )}

      <ProjectDetailModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
