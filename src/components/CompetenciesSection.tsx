import { COMPETENCY_GROUPS, TOOLS_AND_PLATFORMS } from '../data/portfolioData';

export function CompetenciesSection() {
  return (
    <section id="competencies" className="py-16 sm:py-20 border-b border-[#e5e2dc] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0f5c43] mb-2">
              Skills &amp; Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141816]">
              Core Competencies
            </h2>
          </div>
          <p className="text-sm text-[#4b5550] max-w-md">
            Twelve core capabilities spanning grassroots community outreach, program delivery,
            and bilingual campaign execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMPETENCY_GROUPS.map((group) => (
            <div
              key={group.id}
              className="bg-[#faf9f6] border border-[#e5e2dc] rounded-2xl p-6"
            >
              <h3 className="text-base font-semibold text-[#141816] pb-4 mb-4 border-b border-[#e5e2dc]">
                {group.title}
              </h3>
              <ul className="space-y-3 text-sm text-[#4b5550]">
                {group.items.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tools & Digital Platforms */}
        <div className="mt-8 bg-[#faf9f6] border border-[#e5e2dc] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-sm font-semibold text-[#141816] shrink-0">
            Tools &amp; Digital Platforms
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#4b5550]">
            {TOOLS_AND_PLATFORMS.map((tool, index) => (
              <span key={tool} className="inline-flex items-center gap-3">
                <span className="font-medium text-[#2c332f]">{tool}</span>
                {index < TOOLS_AND_PLATFORMS.length - 1 && (
                  <span className="text-[#c5c0b6]" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
