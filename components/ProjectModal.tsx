'use client';

import { useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { Project } from '@/data/projects';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface ProjectModalProps {
  projectId: number | null;
  projects: Project[];
  onClose: () => void;
  onNavigate: (newId: number) => void;
}

export default function ProjectModal({
  projectId,
  projects,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const currentIdx = projects.findIndex((item) => item.id === projectId);
  const p = currentIdx !== -1 ? projects[currentIdx] : null;

  useEffect(() => {
    if (projectId === null || currentIdx === -1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (currentIdx + 1) % projects.length;
        onNavigate(projects[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (currentIdx - 1 + projects.length) % projects.length;
        onNavigate(projects[prevIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [projectId, currentIdx, projects, onClose, onNavigate]);

  if (!p) return null;

  const handlePrev = () => {
    const prevIdx = (currentIdx - 1 + projects.length) % projects.length;
    onNavigate(projects[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (currentIdx + 1) % projects.length;
    onNavigate(projects[nextIdx].id);
  };

  return (
    <div
      id="project-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-heading/45 backdrop-blur-sm p-4 sm:p-6"
    >
      <div className="bg-pure rounded-2xl border border-hairline max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-lg text-bodytext hover:text-heading hover:bg-offwhite transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <span
          id="modal-category"
          className="inline-block text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-offwhite border border-hairline text-heading mb-3"
        >
          {p.category}
        </span>
        <h2
          id="modal-title"
          className="font-sans text-2xl sm:text-3xl font-extrabold text-heading mb-3 pr-8"
        >
          {p.title}
        </h2>
        <p id="modal-desc" className="text-sm sm:text-base text-bodytext leading-relaxed mb-6">
          {p.desc}
        </p>

        <div className="mb-6">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-heading mb-3">
            Key Engineering Deliverables
          </h3>
          <ul id="modal-deliverables" className="space-y-2 text-sm text-bodytext">
            {p.deliverables.map((d, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-bold text-heading">&bull;</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-hairline">
          <div id="modal-tags" className="flex flex-wrap gap-1.5">
            {p.tags.map((t, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-md bg-offwhite border border-hairline text-[11px] font-mono text-heading"
              >
                {t}
              </span>
            ))}
          </div>
          <div id="modal-links" className="flex items-center gap-3">
            {p.demoUrl && (
              <a
                href={p.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-offwhite border border-hairline hover:border-heading text-xs font-mono text-heading transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={p.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-heading hover:bg-neutral-800 text-xs font-mono text-pure transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>

        {/* Prev / Next Case Study Navigation */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-hairline text-xs font-mono text-bodytext">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg hover:bg-offwhite hover:text-heading transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>
          <span id="modal-counter" className="text-[11px] text-neutral-400">
            {currentIdx + 1} / {projects.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg hover:bg-offwhite hover:text-heading transition-colors"
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
