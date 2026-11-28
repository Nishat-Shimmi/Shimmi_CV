import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20 border-b border-[#e5e2dc] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[#0f5c43] mb-2">
              Work Experience
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141816] mb-4">
              Professional Journey
            </h2>
            <p className="text-sm text-[#4b5550] leading-relaxed">
              Cross-functional experience leading influencer campaigns, client communications,
              university partnerships, and bilingual content production.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
            {EXPERIENCES.map((exp, index) => (
              <article key={exp.id} className="py-7 first:pt-2 last:pb-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 mb-3">
                  <div>
                    <span className="font-mono tabular-nums text-xs text-[#78807b] mr-2">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <h3 className="inline text-lg font-semibold text-[#141816]">
                      {exp.role}
                    </h3>
                  </div>
                  <time className="font-mono tabular-nums text-xs font-medium text-[#4b5550] shrink-0">
                    {exp.period}
                  </time>
                </div>

                <p className="text-sm font-medium text-[#0f5c43] mb-3">
                  {exp.organization}
                </p>

                <ul className="space-y-2 text-[15px] text-[#4b5550] leading-relaxed">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0f5c43]/60 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
