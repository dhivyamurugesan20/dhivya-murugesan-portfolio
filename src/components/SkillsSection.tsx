import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

interface SkillsSectionProps {
  activeSkillFilter: string | null;
  onSelectSkill: (skillName: string) => void;
}

export function SkillsSection({ activeSkillFilter, onSelectSkill }: SkillsSectionProps) {
  const getProjectNamesForSkill = (skillName: string) =>
    PROJECTS.filter((p) =>
      p.stack.some((s) => s.toLowerCase() === skillName.toLowerCase())
    ).map((p) => p.title);

  return (
    <section id="skills" className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E2E5EA]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="max-w-[640px] mb-14">
          <p className="text-sm font-medium text-[#1D4ED8] mb-2">Technology Skills</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] leading-tight mb-4">
            Tools and stacks applied across projects.
          </h2>
          <p className="text-[15.5px] leading-[1.68] text-[#555D66]">
            Select any technology below to filter the project showcase above and inspect where it is used.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <div key={group.id} className="flex flex-col">
              <div className="pb-4 border-b border-[#111315]">
                <h3 className="font-display text-xl font-semibold text-[#111315] mb-1.5">
                  <span className="font-mono text-xs tabular-nums text-[#1D4ED8] mr-2.5 align-middle">
                    0{groupIndex + 1}.
                  </span>
                  {group.title}
                </h3>
                <p className="text-sm leading-[1.6] text-[#555D66]">
                  {group.description}
                </p>
              </div>

              <ul className="divide-y divide-[#E2E5EA]">
                {group.items.map((skill) => {
                  const matchedProjects = getProjectNamesForSkill(skill.name);
                  const isActive =
                    activeSkillFilter?.toLowerCase() === skill.name.toLowerCase();

                  return (
                    <li key={skill.name}>
                      <button
                        type="button"
                        onClick={() => onSelectSkill(skill.name)}
                        className={`w-full py-4 flex items-center justify-between gap-4 text-left transition-colors duration-150 group cursor-pointer ${
                          isActive ? 'text-[#1D4ED8]' : 'text-[#111315]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <span
                              className={`text-base font-semibold transition-colors ${
                                isActive
                                  ? 'text-[#1D4ED8]'
                                  : 'text-[#111315] group-hover:text-[#1D4ED8]'
                              }`}
                            >
                              {skill.name}
                            </span>
                            <span className="text-sm text-[#555D66]">
                              {skill.context}
                            </span>
                          </div>
                          {matchedProjects.length > 0 && (
                            <p className="mt-1 text-xs text-[#6B7280]">
                              Used in {matchedProjects.join(' · ')}
                            </p>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555D66] group-hover:text-[#1D4ED8] whitespace-nowrap shrink-0">
                          <span className="font-mono tabular-nums">
                            {matchedProjects.length}{' '}
                            {matchedProjects.length === 1 ? 'project' : 'projects'}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
