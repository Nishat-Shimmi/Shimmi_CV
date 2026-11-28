import { useMemo, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

const CATEGORIES: ProjectCategory[] = [
  'All Works',
  'Campaigns & Outreach',
  'Case Studies & Strategy',
  'Video & Copywriting',
];

function ProjectCard({
  project,
  featured,
  onSelect,
}: {
  project: ProjectItem;
  featured: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`group flex flex-col justify-between bg-white border border-[#e5e2dc] rounded-2xl overflow-hidden hover:border-[#0f5c43]/60 transition-colors duration-200 ${
        featured ? 'md:col-span-2' : 'col-span-1'
      }`}
    >
      <div>
        {/* Media Frame */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open details for ${project.title}`}
          className="relative block w-full text-left overflow-hidden bg-[#f4f2ec] border-b border-[#e5e2dc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5c43]"
        >
          <div className={featured ? 'aspect-[16/9]' : 'aspect-[16/10]'}>
            {project.image && !imgError ? (
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300 ease-out"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#f4f2ec] to-[#e9e5dc]">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0f5c43] text-white mb-3">
                  <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-semibold text-[#141816]">
                  {project.title}
                </span>
                <span className="text-xs text-[#4b5550] mt-1">
                  Video Presentation
                </span>
              </div>
            )}
          </div>
        </button>

        {/* Card Copy */}
        <div className="p-6">
          <p className="text-xs text-[#4b5550] mb-2">
            <span className="font-medium text-[#0f5c43]">{project.category}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span>{project.context}</span>
          </p>

          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#141816] mb-2">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left hover:text-[#0f5c43] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5c43]"
            >
              {project.title}
            </button>
          </h3>

          <p className="text-sm text-[#4b5550] leading-relaxed">
            {project.summary}
          </p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 py-4 border-t border-[#e5e2dc] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-xs sm:text-sm font-semibold text-[#141816] hover:text-[#0f5c43] transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center"
        >
          Inspect Details
        </button>

        <a
          href={project.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0f5c43] hover:text-[#0b4733] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
        >
          <span>{project.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Works');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Works') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="py-16 sm:py-20 border-b border-[#e5e2dc]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0f5c43] mb-2">
              Selected Portfolio Works
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141816]">
              Campaigns, Case Studies &amp; Media
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#f1efe9] border border-[#e5e2dc] rounded-xl"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All Works'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] ${
                    isActive
                      ? 'bg-white text-[#141816] shadow-xs'
                      : 'text-[#4b5550] hover:text-[#141816]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isFeatured =
              activeCategory === 'All Works' && (index === 0 || index === 4);
            return (
              <ProjectCard
                key={project.id}
                project={project}
                featured={isFeatured}
                onSelect={setSelectedProject}
              />
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
