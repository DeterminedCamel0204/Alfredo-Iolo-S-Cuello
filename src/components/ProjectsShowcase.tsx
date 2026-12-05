import React, { useState, useMemo } from 'react';
import {
  Code2,
  ExternalLink,
  Github,
  Search,
  Sparkles,
  Star,
  Terminal,
  Layers,
  ArrowUpRight,
  Eye,
  SlidersHorizontal
} from 'lucide-react';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';

interface ProjectsShowcaseProps {
  projects: Project[];
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ['All', 'Full Stack', 'Cloud & Systems', 'Frontend & Mobile', 'Open Source'];

  // Filter projects based on category and search query
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.tagline.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-mono font-semibold tracking-wider text-amber-700 uppercase mb-2">
              <Code2 className="w-4 h-4 text-amber-600" />
              <span>Engineered Systems & Products</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Projects Showcase
            </h2>
            <p className="mt-2 text-base text-stone-600 max-w-2xl">
              Production systems, distributed streaming infrastructure, open-source libraries, and high-craft web applications.
            </p>
          </div>

          <div className="text-xs font-mono text-stone-500 bg-stone-50 px-3.5 py-2 rounded-lg border border-stone-200 shrink-0 self-start md:self-auto">
            Showing <span className="font-bold text-stone-900">{filteredProjects.length}</span> of{' '}
            <span className="font-bold text-stone-900">{projects.length}</span> projects
          </div>
        </div>

        {/* Filter Controls: Categories and Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-stone-200">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  id={`filter-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 flex items-center space-x-2 ${
                    isActive
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs px-1.5 py-0.2 rounded font-mono ${
                      isActive ? 'bg-amber-400 text-stone-950 font-bold' : 'bg-stone-200 text-stone-700'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px] sm:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="projects-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tech or title (e.g. Go, React)..."
              className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-lg bg-stone-50 border border-stone-300 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-mono text-stone-400 hover:text-stone-700 p-0.5"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Projects Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 px-4 bg-stone-50 rounded-2xl border border-dashed border-stone-300">
            <Search className="w-8 h-8 text-stone-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-stone-800">No matching projects found</h3>
            <p className="text-sm text-stone-500 mt-1 max-w-sm mx-auto">
              No projects match your current filter and search query "{searchQuery}".
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-stone-900 bg-white border border-stone-300 rounded-lg hover:bg-stone-100 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className="group bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-xl hover:border-amber-300/80 transition-all duration-200 flex flex-col justify-between overflow-hidden"
              >
                {/* Card Header & Content */}
                <div className="p-6">
                  {/* Top Meta Bar */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center space-x-2 text-xs font-mono">
                      <span className="px-2.5 py-0.5 rounded bg-amber-50 text-amber-800 font-semibold border border-amber-200/80">
                        {project.category}
                      </span>
                      <span className="text-stone-400">{project.year}</span>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      {project.starsCount && (
                        <span className="flex items-center space-x-1 text-xs font-mono text-stone-600 bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          <span>{project.starsCount}</span>
                        </span>
                      )}
                      {project.badge && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-stone-100 text-stone-700 border border-stone-200 font-medium">
                          {project.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors tracking-tight flex items-start justify-between">
                    <span>{project.title}</span>
                  </h3>

                  <p className="text-xs font-semibold text-stone-500 mt-1 font-mono line-clamp-1">
                    {project.tagline}
                  </p>

                  <p className="text-stone-600 text-sm mt-3 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Performance Metric Bar if available */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-stone-100 grid grid-cols-2 gap-2 font-mono">
                      <div className="bg-stone-50 p-2 rounded-lg border border-stone-200/60">
                        <span className="text-[10px] uppercase text-stone-500 block">
                          {project.metrics[0].label}
                        </span>
                        <span className="text-sm font-bold text-stone-900 block">
                          {project.metrics[0].value}
                        </span>
                      </div>
                      {project.metrics[1] && (
                        <div className="bg-stone-50 p-2 rounded-lg border border-stone-200/60">
                          <span className="text-[10px] uppercase text-stone-500 block">
                            {project.metrics[1].label}
                          </span>
                          <span className="text-sm font-bold text-stone-900 block">
                            {project.metrics[1].value}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Technology Tags */}
                  <div className="mt-4 pt-3 border-t border-stone-100">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs font-mono bg-stone-100 text-stone-700 rounded border border-stone-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-1.5 py-0.5 text-xs font-mono text-stone-400">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="px-6 py-4 bg-stone-50 border-t border-stone-200/80 flex items-center justify-between gap-2">
                  <button
                    id={`view-details-${project.id}`}
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-stone-900 hover:text-amber-600 transition-colors py-1 focus:outline-none"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Case Study</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    <a
                      id={`github-${project.id}`}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-stone-600 hover:text-stone-900 bg-white hover:bg-stone-100 rounded-md border border-stone-200 transition-colors"
                      title="View GitHub Repository"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <Github className="w-4 h-4" />
                    </a>

                    {project.liveUrl && (
                      <a
                        id={`demo-${project.id}`}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-medium bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-md transition-colors shadow-xs"
                        title="Open Live Application Demo"
                      >
                        <span>Demo</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Open Source / GitHub Callout Banner */}
        <div className="mt-14 bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 rounded-2xl p-6 sm:p-8 text-stone-100 border border-stone-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center justify-center md:justify-start space-x-2">
              <Github className="w-5 h-5 text-amber-400" />
              <span>Explore more on GitHub</span>
            </h3>
            <p className="text-sm text-stone-400 max-w-xl">
              Inspect full repositories, pull requests, technical RFCs, and open-source contributions across various ecosystems.
            </p>
          </div>

          <a
            id="showcase-github-profile-link"
            href="https://github.com/alexvance-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-stone-800 hover:bg-stone-700 text-white border border-stone-700 transition-all shrink-0"
          >
            <span>Visit GitHub Profile</span>
            <ExternalLink className="w-4 h-4 text-amber-400" />
          </a>
        </div>
      </div>

      {/* Project Case Study Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
