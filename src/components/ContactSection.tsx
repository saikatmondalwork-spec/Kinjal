import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { ContactData, PortfolioData } from '../types/portfolio';

interface ContactSectionProps {
  portfolio: PortfolioData;
  isEditMode: boolean;
  onUpdateContact: (patch: Partial<ContactData>) => void;
}

export function ContactSection({
  portfolio,
  isEditMode,
  onUpdateContact,
}: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { contact } = portfolio;

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!senderEmail.trim()) {
      next.senderEmail = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      next.senderEmail = 'Please enter a valid email address.';
    }
    if (!subject.trim()) next.subject = 'Please add a subject.';
    if (message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitNotice(null);
    if (!validate()) return;

    if (contact.email.trim()) {
      const mailto = `mailto:${encodeURIComponent(contact.email.trim())}?subject=${encodeURIComponent(
        `[Portfolio Inquiry] ${subject.trim()}`
      )}&body=${encodeURIComponent(
        `From: ${name.trim()} (${senderEmail.trim()})\n\n${message.trim()}`
      )}`;
      window.location.href = mailto;
      setSubmitNotice(
        `Opened your email client addressed to ${contact.email.trim()}. You can also copy the formatted message below.`
      );
    } else {
      setSubmitNotice(
        'Form validated. No recipient email is configured yet—add your real email address in Portfolio Editor mode to enable direct email handoff, or copy the message below.'
      );
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${contact.email || 'Kinjal Charit'}\nFrom: ${name} (${senderEmail})\nSubject: ${subject}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure gracefully
    }
  };

  const socialItems: {
    key: keyof ContactData;
    shortLabel: string;
    label: string;
    placeholder: string;
    Icon: typeof Mail;
  }[] = [
    {
      key: 'linkedinUrl',
      shortLabel: 'LinkedIn',
      label: 'LinkedIn Profile URL',
      placeholder: 'https://linkedin.com/in/your-handle',
      Icon: Linkedin,
    },
    {
      key: 'instagramUrl',
      shortLabel: 'Instagram',
      label: 'Instagram URL',
      placeholder: 'https://instagram.com/your-handle',
      Icon: Instagram,
    },
    {
      key: 'email',
      shortLabel: 'Email',
      label: 'Email Address',
      placeholder: 'your.email@domain.com',
      Icon: Mail,
    },
    {
      key: 'githubUrl',
      shortLabel: 'GitHub',
      label: 'GitHub URL (Optional)',
      placeholder: 'https://github.com/your-handle',
      Icon: Github,
    },
  ];

  const activeSocialItems = socialItems.filter(
    (item) => contact[item.key].trim().length > 0
  );

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-[#0A0A0C] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono-tech text-xs text-[#FF6B00] tracking-wider uppercase font-medium">
                Correspondence
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2 text-balance">
                Let&rsquo;s Connect &amp; Collaborate
              </h2>

              {isEditMode ? (
                <textarea
                  rows={2}
                  value={contact.availabilityNote}
                  onChange={(e) =>
                    onUpdateContact({ availabilityNote: e.target.value })
                  }
                  className="mt-4 w-full rounded-lg bg-[#131317] border border-white/15 px-3 py-2 text-sm text-[#A1A1AA]"
                />
              ) : (
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                  {contact.availabilityNote}
                </p>
              )}

              {/* Direct Links — Floating Icons (View) / Inputs (Edit Mode) */}
              {isEditMode ? (
                <div className="mt-7 space-y-3">
                  {socialItems.map((item) => {
                    const isEmail = item.key === 'email';
                    const Icon = item.Icon;
                    return (
                      <div
                        key={item.key}
                        className="rounded-lg border border-white/10 bg-[#131317] px-4 py-3 flex items-center gap-3"
                      >
                        <Icon className="w-4 h-4 text-[#FF6B00] shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="font-mono-tech text-[11px] text-[#71717A]">
                            {item.label}
                          </p>
                          <input
                            type={isEmail ? 'email' : 'url'}
                            value={contact[item.key]}
                            onChange={(e) =>
                              onUpdateContact({ [item.key]: e.target.value })
                            }
                            placeholder={item.placeholder}
                            className="mt-1 w-full rounded bg-[#0A0A0C] border border-white/15 px-2.5 py-1 text-xs text-white"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-8">
                  <p className="font-mono-tech text-[11px] text-[#71717A] uppercase tracking-wider mb-5">
                    Social &amp; Direct Channels
                  </p>
                  <div className="flex flex-wrap items-center gap-5 sm:gap-6">
                    {activeSocialItems.map((item, idx) => {
                      const val = contact[item.key].trim();
                      const isEmail = item.key === 'email';
                      const href = isEmail ? `mailto:${val}` : val;
                      const Icon = item.Icon;

                      return (
                        <motion.a
                          key={item.key}
                          href={href}
                          target={isEmail ? undefined : '_blank'}
                          rel={isEmail ? undefined : 'noopener noreferrer'}
                          aria-label={item.shortLabel}
                          title={item.shortLabel}
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  y: [0, -7, 0],
                                }
                          }
                          transition={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  duration: 3.2,
                                  repeat: Infinity,
                                  ease: 'easeInOut',
                                  delay: idx * 0.4,
                                }
                          }
                          whileHover={
                            prefersReducedMotion
                              ? undefined
                              : { y: -10, scale: 1.08 }
                          }
                          whileTap={{ scale: 0.96 }}
                          className="group relative flex flex-col items-center focus-visible:outline-none"
                        >
                          <span className="relative flex items-center justify-center w-14 h-14 rounded-2xl border border-white/15 bg-gradient-to-b from-[#1A1A20] to-[#111115] text-[#F8F8FA] shadow-[0_14px_28px_-10px_rgba(255,107,0,0.35)] transition-colors duration-200 group-hover:border-[#FF6B00] group-hover:text-[#FF6B00] group-focus-visible:ring-2 group-focus-visible:ring-[#FF6B00]">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top,rgba(255,107,0,0.16),transparent_65%)] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            />
                            <Icon className="relative z-10 w-6 h-6" />
                          </span>
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-8 rounded-full bg-[#FF6B00]/30 blur-[3px] transition-all duration-200 group-hover:w-10 group-hover:bg-[#FF6B00]/60"
                          />
                          <span className="mt-1.5 font-mono-tech text-[11px] text-[#A1A1AA] group-hover:text-white transition-colors">
                            {item.shortLabel}
                          </span>
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleFormSubmit}
              noValidate
              className="rounded-xl border border-white/10 bg-[#131317] p-6 sm:p-8 space-y-5"
            >
              <div className="pb-4 border-b border-white/10">
                <h3 className="font-display text-2xl font-bold text-white">
                  Send an Engineering Inquiry
                </h3>
                <p className="text-xs text-[#A1A1AA] mt-1">
                  All fields are validated before email handoff.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-xs text-[#A1A1AA] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF6B00]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#FF6B00]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-xs text-[#A1A1AA] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@organization.com"
                    className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF6B00]"
                  />
                  {errors.senderEmail && (
                    <p className="mt-1 text-xs text-[#FF6B00]">
                      {errors.senderEmail}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tech text-xs text-[#A1A1AA] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship inquiry, lab discussion, or collaboration"
                  className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF6B00]"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-[#FF6B00]">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-xs text-[#A1A1AA] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about the project, training opportunity, or technical question..."
                  className="w-full rounded-lg bg-[#0A0A0C] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF6B00]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#FF6B00]">{errors.message}</p>
                )}
              </div>

              {submitNotice && (
                <div className="rounded-lg border border-[#FF6B00]/40 bg-[#FF6B00]/10 p-4 text-xs text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="leading-relaxed">{submitNotice}</p>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0A0A0C] border border-white/15 text-xs font-medium text-[#FF6B00] whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy Message
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#71717A]">
                  {contact.email.trim()
                    ? `Direct handoff to ${contact.email.trim()}`
                    : 'Configure email in Portfolio Editor for direct handoff'}
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF6B00] text-[#0A0A0C] text-sm font-semibold hover:bg-[#FF852E] transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
