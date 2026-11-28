import { useState } from 'react';
import { ArrowUpRight, MapPin, Play } from 'lucide-react';
import { IMPACT_METRICS, PROFILE } from '../data/portfolioData';

const MARQUEE_ITEMS = [
  'Community Engagement',
  'Program Coordination',
  'Stakeholder Communication',
  'Influencer Partnerships',
  'Campaign Execution',
  'Content Creation',
  'Business Case Research',
  'Youth Mobilization',
];

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="pt-10 pb-6 sm:pt-14 lg:pt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#0f5c43] mb-4">
                {PROFILE.subRoles.join(' · ')}
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.08] tracking-tight font-semibold text-[#141816] mb-6">
                Shajnin Nishat Shimmi
              </h1>

              <p className="text-lg sm:text-xl font-medium text-[#2c332f] leading-relaxed mb-4 max-w-2xl">
                {PROFILE.headline}
              </p>

              <p className="text-[15px] sm:text-base text-[#4b5550] leading-relaxed max-w-[65ch] mb-8">
                {PROFILE.bio}
              </p>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0f5c43] rounded-lg hover:bg-[#0b4733] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5c43]"
                >
                  <span>Explore Portfolio</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.selfIntroVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#141816] bg-white border border-[#dad6ce] rounded-lg hover:border-[#0f5c43] hover:text-[#0f5c43] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5c43]"
                >
                  <Play className="w-4 h-4 text-[#0f5c43]" aria-hidden="true" />
                  <span>Self-Introduction Video</span>
                </a>
              </div>
            </div>

            {/* Quiet Unboxed Contact & Location Metadata */}
            <div className="pt-6 border-t border-[#e5e2dc] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#4b5550]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0f5c43]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#0f5c43] transition-colors"
              >
                {PROFILE.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0f5c43] transition-colors inline-flex items-center gap-1"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[380px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-[#e5e2dc] bg-white">
              {!imgError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Shajnin Nishat Shimmi"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#f1efe9] text-center">
                  <span className="font-display text-3xl font-semibold text-[#141816] mb-2">
                    {PROFILE.shortName}
                  </span>
                  <span className="text-sm text-[#4b5550]">
                    {PROFILE.portfolioRoles.join(' · ')}
                  </span>
                </div>
              )}

              {/* Subtle Measured Scrim Caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-5 pt-12 pb-5">
                <p className="text-xs font-medium tracking-wide text-white/95">
                  {PROFILE.portfolioRoles.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Impact Metrics Row Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#e5e2dc] rounded-2xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#e5e2dc]">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="p-6">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#141816] tracking-tight mb-1">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#0f5c43] mb-1">
                {metric.label}
              </div>
              <p className="text-xs text-[#4b5550] leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Animated Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="mt-12 border-y border-[#e5e2dc] bg-[#f4f2ec] py-3 overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4 text-xs sm:text-sm font-medium text-[#4b5550] whitespace-nowrap">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                  <span>{item}</span>
                  <span className="text-[#0f5c43]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
