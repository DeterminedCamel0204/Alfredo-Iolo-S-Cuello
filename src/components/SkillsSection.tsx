import React, { useState, useMemo } from 'react';
import {
  Cpu,
  Layers,
  Search,
  Server,
  Database,
  CheckCircle,
  Terminal,
  ShieldCheck,
  Zap,
  SlidersHorizontal
} from 'lucide-react';
import { SkillGroup, SkillItem } from '../types';

interface SkillsSectionProps {
  skills: SkillGroup[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categoryIcons: Record<string, React.ReactNode> = {
    frontend: <Layers className="w-5 h-5 text-amber-500" />,
    backend: <Server className="w-5 h-5 text-amber-500" />,
    'data-cloud': <Database className="w-5 h-5 text-amber-500" />,
    'testing-methodology': <ShieldCheck className="w-5 h-5 text-amber-500" />
  };

  // Filter skills by category and search
  const filteredGroups = useMemo(() => {
    return skills
      .filter((group) => {
        if (selectedCategory === 'all') return true;
        return group.id === selectedCategory;
      })
      .map((group) => {
        const query = searchQuery.toLowerCase().trim();
        if (!query) return group;

        const matchingSkills = group.skills.filter(
          (s) =>
            s.name.toLowerCase().includes(query) ||
            (s.description && s.description.toLowerCase().includes(query)) ||
            s.level.toLowerCase().includes(query)
        );

        return {
          ...group,
          skills: matchingSkills
        };
      })
      .filter((group) => group.skills.length > 0);
  }, [skills, selectedCategory, searchQuery]);

  // Total count
  const totalSkillsCount = useMemo(() => {
    return skills.reduce((acc, g) => acc + g.skills.length, 0);
  }, [skills]);

  return (
    <section id="skills" className="py-20 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-mono font-semibold tracking-wider text-amber-700 uppercase mb-2">
              <Cpu className="w-4 h-4 text-amber-600" />
              <span>Technical Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Skills & Domain Expertise
            </h2>
            <p className="mt-2 text-base text-stone-600 max-w-2xl">
              Engineered depth across modern web frameworks, distributed backend services, cloud platforms, and engineering rigor.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center space-x-2 font-mono text-xs text-stone-600 bg-white px-3.5 py-2 rounded-lg border border-stone-200 self-start md:self-auto shadow-xs">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>{totalSkillsCount} Core Proficiencies Cataloged</span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              id="skill-cat-all"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-stone-900 text-white font-semibold shadow-xs'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              All Domains
            </button>
            {skills.map((group) => (
              <button
                key={group.id}
                id={`skill-cat-${group.id}`}
                onClick={() => setSelectedCategory(group.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === group.id
                    ? 'bg-stone-900 text-white font-semibold shadow-xs'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {group.categoryName.split('&')[0].trim()}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="skills-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g., Go, Docker)..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg bg-white border border-stone-300 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-mono"
            />
          </div>
        </div>

        {/* Skills Groups Grid */}
        {filteredGroups.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-500 text-sm font-mono">No skills match "{searchQuery}"</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 text-xs font-semibold text-amber-700 hover:text-amber-800"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredGroups.map((group) => (
              <div
                key={group.id}
                id={`skill-group-${group.id}`}
                className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Group Header */}
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 rounded-xl bg-amber-50 border border-amber-200/70">
                      {categoryIcons[group.id] || <Cpu className="w-5 h-5 text-amber-500" />}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-stone-900 tracking-tight">
                        {group.categoryName}
                      </h3>
                      <p className="text-xs text-stone-500">{group.description}</p>
                    </div>
                  </div>

                  {/* Skills List in Group */}
                  <div className="mt-5 space-y-3">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3 rounded-xl bg-stone-50/70 border border-stone-200/80 hover:bg-stone-50 hover:border-amber-300 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-bold text-stone-900 font-mono">
                              {skill.name}
                            </span>
                          </div>

                          <div className="flex items-center space-x-2 font-mono text-xs">
                            <span className="text-stone-500">
                              {skill.yearsOfExp} yrs exp
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                skill.level === 'Expert'
                                  ? 'bg-amber-100 text-amber-800 border border-amber-300/80'
                                  : 'bg-stone-200 text-stone-800 border border-stone-300'
                              }`}
                            >
                              {skill.level}
                            </span>
                          </div>
                        </div>

                        {skill.description && (
                          <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                            {skill.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Methodology & Tooling Snapshot Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-stone-200 shadow-sm">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-500 mb-3">
            Workflow & Tooling Ecosystem
          </h4>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {[
              'Git & Trunk-Based Development',
              'GitHub Actions CI/CD',
              'Linux / Bash Tooling',
              'Docker & Containerization',
              'Postman & OpenAPI Spec',
              'Vim / Neovim & VS Code',
              'Agile & RFC Design Culture',
              'Jira & Linear Issue Tracking',
              'Prometheus & Grafana',
              'Lighthouse & Core Web Vitals',
              'Semantic Versioning'
            ].map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-lg bg-stone-100 text-stone-800 border border-stone-200 font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
