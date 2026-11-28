import { ArrowUpRight, Award } from 'lucide-react';
import { AWARDS_AND_CERTIFICATIONS } from '../data/portfolioData';

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-16 sm:py-20 border-b border-[#e5e2dc] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[#0f5c43] mb-2">
              Honors &amp; Case Competitions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141816] mb-4">
              Achievements &amp; Certifications
            </h2>
            <p className="text-sm text-[#4b5550] leading-relaxed">
              Recognition across national case competitions, SDG project showcases, and
              presentation excellence events, with verified certificates and decks.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
            {AWARDS_AND_CERTIFICATIONS.map((item) => (
              <div
                key={item.id}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className="mt-0.5 w-9 h-9 rounded-lg bg-[#f4f2ec] border border-[#e5e2dc] flex items-center justify-center text-[#0f5c43] shrink-0"
                    aria-hidden="true"
                  >
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#0f5c43]">
                      {item.distinction} <span aria-hidden="true">·</span>{' '}
                      <span className="font-mono tabular-nums text-[#4b5550]">
                        {item.date}
                      </span>
                    </p>
                    <h3 className="text-base font-semibold text-[#141816] mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <a
                  href={item.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#141816] bg-[#faf9f6] border border-[#dad6ce] rounded-lg hover:border-[#0f5c43] hover:text-[#0f5c43] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center min-h-[40px]"
                >
                  <span>{item.proofLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
