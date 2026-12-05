import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  BarChart3,
  Terminal,
  Calendar,
  Tag
} from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      id="project-detail-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-stone-950/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-stone-900 border border-stone-800 rounded-2xl shadow-2xl overflow-hidden z-10 text-stone-100 max-h-[90vh] flex flex-col my-auto">
        {/* Top Header Bar */}
        <div className="p-6 pb-4 border-b border-stone-800 flex items-start justify-between gap-4 bg-stone-950/70">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5 font-mono text-xs">
              <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
                {project.category}
              </span>
              <span className="text-stone-400">•</span>
              <span className="text-stone-400 flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{project.year}</span>
              </span>
              {project.badge && (
                <span className="px-2 py-0.5 rounded bg-stone-800 text-stone-300 border border-stone-700">
                  {project.badge}
                </span>
              )}
            </div>

            <h2
              id="modal-project-title"
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
            >
              {project.title}
            </h2>
            <p className="text-sm text-stone-400 mt-1 font-medium">{project.tagline}</p>
          </div>

          <button
            id="close-project-modal-btn"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-stone-400 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-lg transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar">
          {/* Metrics Highlight Row */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-stone-950/60 border border-stone-800 rounded-xl p-3.5 text-center sm:text-left"
                >
                  <span className="text-xs font-mono text-stone-400 uppercase tracking-wider block">
                    {metric.label}
                  </span>
                  <span className="text-2xl font-bold text-amber-400 font-mono mt-0.5 block">
                    {metric.value}
                  </span>
                  {metric.subtext && (
                    <span className="text-xs text-stone-500 mt-0.5 block">
                      {metric.subtext}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Project Overview */}
          <div className="space-y-2">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>Project Overview</span>
            </h3>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              {project.caseStudy.overview}
            </p>
          </div>

          {/* Challenge & Technical Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-stone-950/50 border border-stone-800/90 space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-red-400 flex items-center space-x-1.5">
                <span>The Core Challenge</span>
              </h4>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {project.caseStudy.challenge}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-950/50 border border-stone-800/90 space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center space-x-1.5">
                <span>Engineered Solution</span>
              </h4>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Key Capabilities */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-stone-300 flex items-center space-x-2">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Key Features & Capabilities</span>
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.caseStudy.keyFeatures.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start space-x-2 text-xs sm:text-sm text-stone-300 bg-stone-950/40 p-2.5 rounded-lg border border-stone-800/60"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture Notes */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-stone-300 flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>Technical Architecture Specifications</span>
            </h3>
            <div className="p-4 rounded-xl bg-stone-950/80 border border-stone-800 font-mono text-xs space-y-2">
              {project.caseStudy.technicalArchitecture.map((arch, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-stone-300">
                  <Terminal className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{arch}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div className="space-y-2 pt-2 border-t border-stone-800">
            <span className="text-xs font-mono text-stone-400 uppercase tracking-wider block">
              Stack & Tools:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono bg-stone-800 text-stone-200 border border-stone-700 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="p-5 border-t border-stone-800 bg-stone-950 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-stone-800 hover:bg-stone-700 text-white border border-stone-700 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View Source on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-amber-400 hover:bg-amber-300 text-stone-950 transition-colors"
              >
                <span>Live Interactive Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-stone-400 hover:text-white transition-colors"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
};
