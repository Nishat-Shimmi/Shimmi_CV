import { useEffect, useState } from 'react';
import { ArrowUpRight, Video, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#faf9f6] rounded-2xl border border-[#e5e2dc] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-[#faf9f6]/95 backdrop-blur-sm border-b border-[#e5e2dc]">
          <div>
            <p className="text-xs font-medium text-[#0f5c43] mb-1">
              {project.category} <span aria-hidden="true">·</span> {project.context}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#141816]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#dad6ce] bg-white text-[#141816] hover:border-[#0f5c43] hover:text-[#0f5c43] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5c43]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Preview */}
        <div className="p-6 space-y-6">
          <div className="rounded-xl overflow-hidden border border-[#e5e2dc] bg-white">
            {project.image && !imgError ? (
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full max-h-[480px] object-contain mx-auto bg-[#f4f2ec]"
              />
            ) : (
              <div className="py-16 px-8 flex flex-col items-center justify-center text-center bg-[#f4f2ec]">
                <Video className="w-10 h-10 text-[#0f5c43] mb-3" aria-hidden="true" />
                <p className="font-display text-xl font-semibold text-[#141816] mb-1">
                  {project.title}
                </p>
                <p className="text-sm text-[#4b5550] max-w-md">
                  Hosted externally on Google Drive. Use the link below to watch the full video presentation.
                </p>
              </div>
            )}
          </div>

          {/* Summary & Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7">
              <h4 className="text-xs font-semibold tracking-wide text-[#141816] mb-2">
                Project Overview
              </h4>
              <p className="text-[15px] text-[#4b5550] leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="md:col-span-5">
              <h4 className="text-xs font-semibold tracking-wide text-[#141816] mb-2">
                Key Highlights
              </h4>
              <ul className="space-y-2 text-sm text-[#4b5550]">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0f5c43] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* External Links */}
          <div className="pt-5 border-t border-[#e5e2dc] flex flex-wrap items-center gap-3">
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0f5c43] rounded-lg hover:bg-[#0b4733] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>{project.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            {project.secondaryUrl && project.secondaryLabel && (
              <a
                href={project.secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#141816] bg-white border border-[#dad6ce] rounded-lg hover:border-[#0f5c43] hover:text-[#0f5c43] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>{project.secondaryLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
