import { ArrowUpRight, Code2, X } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  activeSkillFilter: string | null;
  onClearSkillFilter: () => void;
  onOpenProject: (project: ProjectItem, tab: 'overview' | 'code') => void;
  repoLinks: Record<string, string>;
}

export function ProjectsSection({
  activeCategory,
  onCategoryChange,
  activeSkillFilter,
  onClearSkillFilter,
  onOpenProject,
  repoLinks,
}: ProjectsSectionProps) {
  const filteredProjects = PROJECTS.filter((project) => {
    if (activeSkillFilter) {
      return project.stack.some(
        (tech) => tech.toLowerCase() === activeSkillFilter.toLowerCase()
      );
    }
    if (activeCategory === 'all') {
      return true;
    }
    return project.category === activeCategory;
  });

  const isBentoMode = activeCategory === 'all' && !activeSkillFilter && filteredProjects.length === 3;

  return (
    <section id="projects" className="py-20 md:py-28 border-b border-[#E2E5EA]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-[600px]">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">Selected Work</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] leading-tight">
              Projects built for clarity and real-world use.
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAECEF] rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filter projects by technology"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = !activeSkillFilter && activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    onClearSkillFilter();
                    onCategoryChange(filter.id);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                      : 'text-[#555D66] hover:text-[#111315]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeSkillFilter && (
          <div className="mb-8 pb-4 border-b border-[#E2E5EA] flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#555D66]">
              Showing projects built with{' '}
              <span className="font-semibold text-[#111315]">{activeSkillFilter}</span>
              <span className="mx-2 text-[#C8CDD5]" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">
                {filteredProjects.length}{' '}
                {filteredProjects.length === 1 ? 'project' : 'projects'}
              </span>
            </p>
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Clear skill filter</span>
            </button>
          </div>
        )}

        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center bg-[#FFFFFF] rounded-2xl border border-[#E2E5EA]">
            <p className="text-base font-medium text-[#111315] mb-2">
              No projects match this filter right now.
            </p>
            <button
              type="button"
              onClick={() => {
                onClearSkillFilter();
                onCategoryChange('all');
              }}
              className="mt-2 px-4 py-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => {
              const isWide = isBentoMode && index === 0;
              const savedRepoUrl = repoLinks[project.id];
              const projectNumber = String(
                PROJECTS.findIndex((p) => p.id === project.id) + 1
              ).padStart(2, '0');

              return (
                <article
                  key={project.id}
                  className={`bg-[#FFFFFF] rounded-2xl border border-[#E2E5EA] p-6 md:p-8 flex flex-col justify-between gap-8 transition-colors duration-150 hover:border-[#C6CDD6] ${
                    isWide ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:gap-10' : ''
                  }`}
                >
                  <div className={isWide ? 'lg:col-span-7 flex flex-col justify-between gap-6' : 'flex flex-col gap-5'}>
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <p className="text-xs font-medium text-[#555D66]">
                          {project.categoryLabel}
                        </p>
                        <span className="font-mono text-xs tabular-nums text-[#1D4ED8] shrink-0">
                          {projectNumber}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl md:text-[28px] font-bold tracking-tight text-[#111315] mb-3">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project, 'overview')}
                          className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="text-[15.5px] leading-[1.68] text-[#555D66] max-w-[60ch]">
                        {project.shortDescription}
                      </p>

                      {isWide && (
                        <p className="mt-3 text-[15px] leading-[1.7] text-[#555D66] max-w-[62ch]">
                          {project.overview}
                        </p>
                      )}
                    </div>

                    <div className="pt-5 border-t border-[#ECEDF0]">
                      <p className="text-xs font-medium text-[#6B7280] mb-1.5">
                        Technologies used
                      </p>
                      <p className="text-sm leading-[1.6] text-[#111315] font-medium">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div
                    className={
                      isWide
                        ? 'lg:col-span-5 lg:border-l lg:border-[#ECEDF0] lg:pl-10 flex flex-col justify-between gap-6'
                        : 'flex flex-col justify-end gap-6'
                    }
                  >
                    {isWide && (
                      <div>
                        <p className="text-xs font-medium text-[#6B7280] mb-3">
                          Key Highlights
                        </p>
                        <ul className="divide-y divide-[#ECEDF0] border-t border-b border-[#ECEDF0]">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="py-2.5 text-sm leading-[1.55] text-[#2A3038]"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project, 'overview')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#111315] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Project Details</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      {savedRepoUrl ? (
                        <a
                          href={savedRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 decoration-[#93B4F7] hover:decoration-[#1E40AF] whitespace-nowrap shrink-0 py-2"
                        >
                          <Code2 className="w-4 h-4" />
                          <span>View code for {project.title}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenProject(project, 'code')}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#555D66] hover:text-[#1D4ED8] underline underline-offset-4 decoration-[#D1D5DC] hover:decoration-[#1D4ED8] whitespace-nowrap shrink-0 py-2 cursor-pointer"
                        >
                          <Code2 className="w-4 h-4" />
                          <span>View code for {project.title}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
