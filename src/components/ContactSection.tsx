import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { DEVELOPER } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [draftPrepared, setDraftPrepared] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${DEVELOPER.email}?subject=${encodeURIComponent(
    subject.trim() || `Portfolio inquiry from ${senderName.trim() || 'visitor'}`
  )}&body=${encodeURIComponent(
    `${message.trim()}${senderName.trim() ? `\n\n— ${senderName.trim()}` : ''}`
  )}`;

  const handlePrepareEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setDraftPrepared(true);
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.click();
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FFFFFF]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">Contact</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#111315] leading-tight mb-5">
              Let’s connect about projects or opportunities.
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#555D66] mb-8">
              Open to internships, collaborative software builds, and conversations around Python, Java, React, and full-stack development.
            </p>

            <div className="pt-6 border-t border-[#E2E5EA] space-y-4">
              <div>
                <p className="text-xs font-medium text-[#6B7280] mb-1">Direct Email</p>
                <a
                  href={`mailto:${DEVELOPER.email}`}
                  className="font-display text-lg font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors break-all"
                >
                  {DEVELOPER.email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#111315] bg-[#F6F7F9] hover:bg-[#EAECEF] border border-[#E2E5EA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#15803D]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${DEVELOPER.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 whitespace-nowrap shrink-0 py-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Mail App</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handlePrepareEmail}
              className="p-6 md:p-8 rounded-2xl bg-[#F6F7F9] border border-[#E2E5EA] space-y-5"
            >
              <h3 className="font-display text-xl font-semibold text-[#111315]">
                Compose a message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#111315] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (draftPrepared) setDraftPrepared(false);
                    }}
                    placeholder="Alex Kumar"
                    className="w-full px-4 py-2.5 text-sm bg-[#FFFFFF] border border-[#D4D8DF] rounded-lg text-[#111315] placeholder:text-[#8A939E] focus:border-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#111315] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (draftPrepared) setDraftPrepared(false);
                    }}
                    placeholder="Software role or project inquiry"
                    className="w-full px-4 py-2.5 text-sm bg-[#FFFFFF] border border-[#D4D8DF] rounded-lg text-[#111315] placeholder:text-[#8A939E] focus:border-[#1D4ED8]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#111315] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (draftPrepared) setDraftPrepared(false);
                  }}
                  placeholder="Share a quick note about the role, project, or collaboration..."
                  className="w-full px-4 py-2.5 text-sm bg-[#FFFFFF] border border-[#D4D8DF] rounded-lg text-[#111315] placeholder:text-[#8A939E] focus:border-[#1D4ED8] resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send via Email Client</span>
                </button>

                {draftPrepared && (
                  <p className="text-xs font-medium text-[#15803D]">
                    Opening your email client with this draft.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
