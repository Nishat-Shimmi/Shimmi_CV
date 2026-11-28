import {
  EDUCATION,
  HOBBIES_AND_INTERESTS,
  LANGUAGES,
} from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 border-b border-[#e5e2dc]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* About + Education Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#0f5c43] mb-2">
              About &amp; Background
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141816] mb-5">
              Purpose-driven communication grounded in marketing and outreach.
            </h2>
            <p className="text-[15px] text-[#4b5550] leading-relaxed mb-8">
              With a Bachelor of Business Administration in Marketing and hands-on experience
              across e-commerce growth, digital content, client presentations, and university
              partnerships, I bridge strategic planning with empathetic audience engagement.
            </p>

            {/* Languages & Interests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#e5e2dc]">
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[#141816] mb-3">
                  Languages
                </h3>
                <ul className="space-y-2 text-sm text-[#4b5550]">
                  {LANGUAGES.map((lang) => (
                    <li key={lang.language}>
                      <span className="font-medium text-[#141816]">{lang.language}</span>
                      <span className="text-[#78807b]"> — {lang.proficiency}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[#141816] mb-3">
                  Hobbies &amp; Interests
                </h3>
                <ul className="space-y-2 text-sm text-[#4b5550]">
                  {HOBBIES_AND_INTERESTS.map((hobby) => (
                    <li key={hobby}>{hobby}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div id="education" className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#0f5c43] mb-2">
              Education
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#141816] mb-6">
              Academic Foundation
            </h3>

            <div className="divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                >
                  <div>
                    <h4 className="text-base font-semibold text-[#141816]">
                      {edu.institution}
                    </h4>
                    <p className="text-sm font-medium text-[#0f5c43] mt-0.5">
                      {edu.credential}
                    </p>
                    <p className="text-sm text-[#4b5550] mt-1">{edu.detail}</p>
                  </div>
                  <div className="font-mono tabular-nums text-xs font-medium text-[#4b5550] shrink-0">
                    {edu.period}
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
