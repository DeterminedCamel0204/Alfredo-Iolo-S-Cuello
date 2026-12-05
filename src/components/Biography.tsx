import React, { useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  MapPin,
  Sparkles,
  Zap,
  Shield,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { ProfileData } from '../types';

interface BiographyProps {
  profile: ProfileData;
}

export const Biography: React.FC<BiographyProps> = ({ profile }) => {
  const [expandedExpId, setExpandedExpId] = useState<string | null>(profile.experiences[0]?.id || null);

  const valueIcons: Record<string, React.ReactNode> = {
    'Performance as a Feature': <Zap className="w-5 h-5 text-amber-500" />,
    'Architectural Pragmatism': <Layers className="w-5 h-5 text-amber-500" />,
    'Craft & Accessibility': <Shield className="w-5 h-5 text-amber-500" />,
    'Empathetic Collaboration': <HeartHandshake className="w-5 h-5 text-amber-500" />
  };

  return (
    <section id="biography" className="py-20 bg-stone-100/70 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-semibold tracking-wider text-amber-700 uppercase mb-2">
            <BookOpen className="w-4 h-4 text-amber-600" />
            <span>About & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Architecting robust software with craft, clarity, and discipline.
          </h2>
          <p className="mt-3 text-lg text-stone-600 leading-relaxed">
            {profile.bio.summary}
          </p>
        </div>

        {/* Two-Column Grid: Narrative Story & Core Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          {/* Narrative Story (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-7 sm:p-9 border border-stone-200 shadow-sm space-y-5">
            <h3 className="text-xl font-bold text-stone-900 tracking-tight flex items-center space-x-2">
              <span>My Engineering Journey</span>
            </h3>

            <div className="space-y-4 text-stone-700 leading-relaxed text-base">
              {profile.bio.narrative.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center gap-3 text-xs font-mono text-stone-500">
              <span className="font-semibold text-stone-800">Key Interests:</span>
              <span className="px-2.5 py-1 bg-stone-100 rounded-md border border-stone-200">Distributed Consensus</span>
              <span className="px-2.5 py-1 bg-stone-100 rounded-md border border-stone-200">Frontend Runtimes</span>
              <span className="px-2.5 py-1 bg-stone-100 rounded-md border border-stone-200">Design Systems</span>
              <span className="px-2.5 py-1 bg-stone-100 rounded-md border border-stone-200">Developer Experience (DX)</span>
            </div>
          </div>

          {/* Core Philosophy & Principles (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold text-stone-900 tracking-tight px-1">
              Engineering Principles
            </h3>

            <div className="space-y-3">
              {profile.bio.coreValues.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-5 border border-stone-200 shadow-sm hover:border-amber-300 transition-colors"
                >
                  <div className="flex items-start space-x-3.5">
                    <div className="p-2 rounded-lg bg-amber-50 border border-amber-200/60 shrink-0">
                      {valueIcons[val.title] || <Sparkles className="w-5 h-5 text-amber-500" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-stone-900">{val.title}</h4>
                      <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Pathway / Career Timeline */}
        <div id="experience" className="pt-4">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center space-x-2 text-xs font-mono font-semibold tracking-wider text-amber-700 uppercase mb-2">
              <Briefcase className="w-4 h-4 text-amber-600" />
              <span>Career Pathway</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Work Experience & Milestones
            </h3>
            <p className="text-sm sm:text-base text-stone-600 mt-1">
              A track record of technical leadership, platform scaling, and product delivery.
            </p>
          </div>

          <div className="space-y-4">
            {profile.experiences.map((exp) => {
              const isExpanded = expandedExpId === exp.id;
              return (
                <div
                  key={exp.id}
                  id={`experience-item-${exp.id}`}
                  className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isExpanded
                      ? 'border-amber-400/80 shadow-md ring-1 ring-amber-400/20'
                      : 'border-stone-200 hover:border-stone-300 shadow-sm'
                  }`}
                >
                  {/* Clickable Header Bar */}
                  <div
                    onClick={() => setExpandedExpId(isExpanded ? null : exp.id)}
                    className="p-5 sm:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-400 font-mono font-bold flex items-center justify-center shrink-0 text-sm">
                        {exp.company[0]}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-base sm:text-lg font-bold text-stone-900">
                            {exp.role}
                          </h4>
                          <span className="text-stone-400">•</span>
                          <span className="text-base font-semibold text-amber-700">
                            {exp.company}
                          </span>
                          {exp.current && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 font-mono">
                              Current
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 mt-1 font-mono">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3.5 h-3.5 text-stone-400" />
                            <span>{exp.period}</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center space-x-1">
                            <MapPin className="w-3.5 h-3.5 text-stone-400" />
                            <span>{exp.location}</span>
                          </span>
                          <span>•</span>
                          <span>{exp.type}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end space-x-3 text-xs font-mono text-stone-500 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                      <span className="hidden md:inline">
                        {isExpanded ? 'Hide Details' : 'View Achievements'}
                      </span>
                      <div
                        className={`w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center transition-transform ${
                          isExpanded ? 'rotate-90 bg-amber-100 text-amber-800' : 'text-stone-400'
                        }`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Expanded Body: Summary, Accomplishments & Tech Stack */}
                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-stone-100 bg-stone-50/50 space-y-4 animate-in fade-in duration-200">
                      <p className="text-stone-700 text-sm leading-relaxed">
                        {exp.summary}
                      </p>

                      <div>
                        <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-500 mb-2">
                          Key Accomplishments & Impact:
                        </h5>
                        <ul className="space-y-2 text-sm text-stone-700">
                          {exp.achievements.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-2.5">
                              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-stone-200/60">
                        <span className="text-xs font-mono text-stone-500 block mb-2">
                          Core Technologies Used:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 text-xs font-mono bg-white text-stone-800 border border-stone-200 rounded-md font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Education & Credentials */}
        <div className="mt-14 pt-10 border-t border-stone-200">
          <div className="max-w-3xl mb-6">
            <div className="inline-flex items-center space-x-2 text-xs font-mono font-semibold tracking-wider text-amber-700 uppercase mb-1">
              <GraduationCap className="w-4 h-4 text-amber-600" />
              <span>Academic Credentials</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
              Education & Honors
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profile.education.map((edu) => (
              <div
                key={edu.id}
                className="bg-white rounded-xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-1">
                    <span>{edu.period}</span>
                    {edu.honors && (
                      <span className="text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        {edu.honors}
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-stone-900">{edu.degree}</h4>
                  <p className="text-sm font-semibold text-amber-800">{edu.institution}</p>
                  <p className="text-xs text-stone-500 font-mono mt-0.5">{edu.field}</p>

                  {edu.details && (
                    <ul className="mt-3 space-y-1 text-xs text-stone-600">
                      {edu.details.map((d, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <span className="text-amber-600">•</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
