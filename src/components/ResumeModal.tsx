import React, { useEffect } from 'react';
import {
  X,
  Printer,
  Download,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Mail,
  Briefcase,
  GraduationCap
} from 'lucide-react';
import { ProfileData } from '../types';

interface ResumeModalProps {
  profile: ProfileData;
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ profile, isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const github = profile.socialLinks.find((s) => s.platform === 'github');
  const linkedin = profile.socialLinks.find((s) => s.platform === 'linkedin');

  return (
    <div
      id="resume-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-doc-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-stone-950/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-4xl bg-stone-900 border border-stone-800 rounded-2xl shadow-2xl overflow-hidden z-10 text-stone-100 max-h-[92vh] flex flex-col my-auto">
        {/* Modal Toolbar */}
        <div className="p-4 sm:p-5 border-b border-stone-800 bg-stone-950 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            <span className="text-sm font-mono font-bold text-white tracking-tight">
              Curriculum Vitae • {profile.name}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              id="close-resume-modal-btn"
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-lg transition-colors"
              aria-label="Close CV"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Canvas */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-white text-stone-900 selection:bg-amber-100">
          {/* Header */}
          <div className="border-b border-stone-300 pb-6 mb-6">
            <h1 id="resume-doc-title" className="text-3xl font-extrabold tracking-tight text-stone-900">
              {profile.name}
            </h1>
            <p className="text-base font-semibold text-amber-800 mt-1 font-mono">
              {profile.title}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-stone-600 mt-3">
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-stone-400" />
                <span>{profile.location}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Mail className="w-3.5 h-3.5 text-stone-400" />
                <span>{profile.email}</span>
              </span>
              {github && (
                <>
                  <span>•</span>
                  <span>github.com/{github.username}</span>
                </>
              )}
              {linkedin && (
                <>
                  <span>•</span>
                  <span>linkedin.com/{linkedin.username}</span>
                </>
              )}
            </div>
          </div>

          {/* Executive Summary */}
          <div className="mb-6">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-900 border-b border-stone-200 pb-1 mb-2">
              Executive Summary
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {profile.bio.summary}
            </p>
          </div>

          {/* Work Experience */}
          <div className="mb-6">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-900 border-b border-stone-200 pb-1 mb-4">
              Professional Experience
            </h2>

            <div className="space-y-5">
              {profile.experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <h3 className="text-sm font-bold text-stone-900">
                      {exp.role} <span className="font-semibold text-amber-800">• {exp.company}</span>
                    </h3>
                    <span className="text-xs font-mono text-stone-500">
                      {exp.period} | {exp.location}
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                    {exp.summary}
                  </p>

                  <ul className="mt-2 space-y-1 text-xs text-stone-700 list-disc list-inside">
                    {exp.achievements.map((ach, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {ach}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-1.5 text-[11px] font-mono text-stone-500">
                    <span className="font-semibold text-stone-700">Technologies: </span>
                    {exp.technologies.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Proficiencies */}
          <div className="mb-6">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-900 border-b border-stone-200 pb-1 mb-3">
              Technical Core Competencies
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {profile.skills.map((group) => (
                <div key={group.id} className="p-2.5 rounded bg-stone-50 border border-stone-200">
                  <span className="font-bold text-stone-900 font-mono block mb-1">
                    {group.categoryName}
                  </span>
                  <span className="text-stone-700">
                    {group.skills.map((s) => s.name).join(' • ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-900 border-b border-stone-200 pb-1 mb-3">
              Education & Honors
            </h2>

            {profile.education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-bold text-stone-900">{edu.degree}</h3>
                  <p className="text-xs font-medium text-stone-700">
                    {edu.institution} — <span className="font-mono text-stone-500">{edu.field}</span>
                  </p>
                  {edu.honors && (
                    <p className="text-xs font-mono text-amber-800 mt-0.5">{edu.honors}</p>
                  )}
                </div>
                <span className="text-xs font-mono text-stone-500">{edu.period}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
