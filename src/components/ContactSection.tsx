import { type FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setFormNotice(`Direct email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormNotice('Please complete your name, email, and message before sending.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice('Your default email client has been opened with your drafted inquiry.');
  };

  return (
    <>
      <section id="contact" className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left Column: Direct Details */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#0f5c43] mb-2">
                Get in Touch
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141816] mb-4">
                Let’s collaborate on community initiatives and campaigns.
              </h2>
              <p className="text-[15px] text-[#4b5550] leading-relaxed mb-8">
                Available for opportunities in community engagement, program coordination,
                stakeholder communication, and digital content creation.
              </p>

              <div className="space-y-4 border-t border-[#e5e2dc] pt-6">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-3 text-sm font-medium text-[#141816] hover:text-[#0f5c43] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#0f5c43] shrink-0" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4b5550] bg-white border border-[#dad6ce] rounded-lg hover:border-[#0f5c43] hover:text-[#0f5c43] transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#0f5c43]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`tel:+88${PROFILE.phone}`}
                  className="flex items-center gap-3 text-sm font-medium text-[#141816] hover:text-[#0f5c43] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0f5c43] shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                </a>

                <div className="flex items-center gap-3 text-sm text-[#4b5550]">
                  <MapPin className="w-4 h-4 text-[#0f5c43] shrink-0" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#141816] bg-white border border-[#dad6ce] rounded-lg hover:border-[#0f5c43] hover:text-[#0f5c43] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.legacyPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#141816] bg-white border border-[#dad6ce] rounded-lg hover:border-[#0f5c43] hover:text-[#0f5c43] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Portfolio Archive</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.cvDownloadUrl}
                  download="Shajnin_Nishat_Shimmi_CV.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0f5c43] rounded-lg hover:bg-[#0b4733] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Right Column: Quick Inquiry Composer */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-[#e5e2dc] rounded-2xl p-6 sm:p-8 space-y-5"
              >
                <h3 className="font-display text-xl font-semibold text-[#141816]">
                  Send a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#141816] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Full name or organization"
                      className="w-full px-3.5 py-2.5 text-sm text-[#141816] bg-[#faf9f6] border border-[#dad6ce] rounded-lg focus:outline-none focus:border-[#0f5c43] focus:ring-1 focus:ring-[#0f5c43]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#141816] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@organization.org"
                      className="w-full px-3.5 py-2.5 text-sm text-[#141816] bg-[#faf9f6] border border-[#dad6ce] rounded-lg focus:outline-none focus:border-[#0f5c43] focus:ring-1 focus:ring-[#0f5c43]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#141816] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about your program, collaboration, or role..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#141816] bg-[#faf9f6] border border-[#dad6ce] rounded-lg focus:outline-none focus:border-[#0f5c43] focus:ring-1 focus:ring-[#0f5c43] resize-y"
                  />
                </div>

                {formNotice && (
                  <p className="text-xs font-medium text-[#0f5c43]" role="status">
                    {formNotice}
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[#78807b]">
                    Opens your email client addressed to {PROFILE.email}
                  </span>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0f5c43] rounded-lg hover:bg-[#0b4733] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    Compose Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#e5e2dc] bg-[#f4f2ec] py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4b5550]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-[#141816] transition-colors">
              Back to top
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141816] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.cvDownloadUrl}
              download="Shajnin_Nishat_Shimmi_CV.pdf"
              className="hover:text-[#141816] transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
