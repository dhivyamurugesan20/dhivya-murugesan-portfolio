import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { DEVELOPER, PROJECTS, SUMMARY_METRICS } from '../data/portfolioData';

export function HeroSection() {
  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="pt-14 pb-16 md:pt-24 md:pb-24 border-b border-[#E2E5EA]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#1D4ED8] mb-5">
                {DEVELOPER.role}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#111315] leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
              >
                {DEVELOPER.headline}
              </h1>
              <p className="text-base md:text-[17px] leading-[1.7] text-[#555D66] max-w-[56ch] mb-10">
                {DEVELOPER.lead}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#skills')}
                className="text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors duration-150 underline underline-offset-4 decoration-[#C8CDD5] hover:decoration-[#1D4ED8] whitespace-nowrap shrink-0 py-2 cursor-pointer"
              >
                View Technology Skills
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full p-6 md:p-8 bg-[#FFFFFF] rounded-2xl border border-[#E2E5EA] flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#6B7280] mb-5">
                  Featured Work Index
                </p>
                <ul className="divide-y divide-[#ECEDF0] border-t border-b border-[#ECEDF0]">
                  {PROJECTS.map((project, index) => (
                    <li key={project.id}>
                      <a
                        href="#projects"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('#projects');
                        }}
                        className="py-4 flex items-start justify-between gap-4 group"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xs tabular-nums text-[#1D4ED8]">
                              0{index + 1}
                            </span>
                            <span className="font-display text-lg font-semibold text-[#111315] group-hover:text-[#1D4ED8] transition-colors">
                              {project.title}
                            </span>
                          </div>
                          <p className="mt-1 pl-6 text-xs text-[#555D66] leading-relaxed">
                            {project.stack.slice(0, 4).join(' · ')}
                            {project.stack.length > 4 ? ` · +${project.stack.length - 4}` : ''}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#8A939E] group-hover:text-[#1D4ED8] shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <p className="text-xs font-medium text-[#6B7280] mb-1">Contact</p>
                <a
                  href={`mailto:${DEVELOPER.email}`}
                  className="text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors break-all"
                >
                  {DEVELOPER.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 pt-8 border-t border-[#E2E5EA] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {SUMMARY_METRICS.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="font-mono tabular-nums text-2xl md:text-[26px] font-medium tracking-tight text-[#111315]">
                {item.value}
              </span>
              <span className="text-sm text-[#555D66]">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
