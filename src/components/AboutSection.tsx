import { WORKFLOW_STEPS } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 border-b border-[#E2E5EA]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">About</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] leading-tight mb-5">
              Thoughtful engineering across backend logic and user-facing web apps.
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#555D66] mb-4">
              I focus on building functional, approachable software that solves concrete problems—from parsing PDF and scanned resumes in RecruitIQ v2 to coordinating volunteers, help seekers, and admins in HelpHands, and simplifying pet discovery in PawConnect.
            </p>
            <p className="text-[15.5px] leading-[1.7] text-[#555D66]">
              Working across Python (Flask), Java (Spring Boot), React, JavaScript, and relational databases allows me to carry features cleanly from schema design to browser interaction.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E2E5EA] border-t border-b border-[#E2E5EA]">
              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-mono text-sm font-medium tabular-nums text-[#1D4ED8]">
                    {step.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-semibold text-[#111315] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.68] text-[#555D66]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
