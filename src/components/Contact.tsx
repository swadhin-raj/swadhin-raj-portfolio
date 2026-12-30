import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  portfolioData,
  type PlaceholderDialogInfo,
  type SocialLinkConfig,
} from '../data/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './BrandIcons';
import { SectionHeader } from './SectionHeader';

interface ContactProps {
  onOpenPlaceholder: (info: PlaceholderDialogInfo) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter at least 2 characters for your name.';
  } else if (name.length > 100) {
    errors.name = 'Name cannot exceed 100 characters.';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  } else if (subject.length > 150) {
    errors.subject = 'Subject cannot exceed 150 characters.';
  }

  if (message.length < 10) {
    errors.message = 'Please write at least 10 characters in your message.';
  } else if (message.length > 2000) {
    errors.message = 'Message cannot exceed 2000 characters.';
  }

  return errors;
}

export function Contact({ onOpenPlaceholder }: ContactProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitResult) {
      setSubmitResult(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setSubmitResult(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (!response.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitResult({
          type: 'error',
          message:
            data?.error ||
            'Unable to send your message right now. Please try again later.',
        });
        return;
      }

      setForm({ name: '', email: '', subject: '', message: '' });
      setFieldErrors({});
      setSubmitResult({
        type: 'success',
        message:
          data?.message || 'Thank you! Your message has been sent and persisted.',
      });
    } catch {
      setSubmitResult({
        type: 'error',
        message:
          'Could not reach the backend server (/api/contact). Ensure the Express API is running.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmailButton = () => {
    if (portfolioData.contact.email) {
      window.location.href = `mailto:${portfolioData.contact.email}`;
      return;
    }

    onOpenPlaceholder({
      title: 'Direct Email Placeholder',
      message: portfolioData.contact.emailPlaceholderNote,
      configHint: 'shared/portfolioData.json -> contact.email',
    });
  };

  const renderSocialRow = (social: SocialLinkConfig, IconComponent: typeof GitHubIcon) => {
    if (social.url) {
      return (
        <a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-white/10 bg-[#08090D] p-3.5 text-sm transition hover:border-[#38BDF8]/50"
        >
          <span className="flex items-center gap-3 font-medium text-white">
            <IconComponent className="h-4 w-4 text-[#38BDF8]" />
            {social.label}
          </span>
          <span className="font-mono text-xs text-[#A1A1AA]">{social.handle}</span>
        </a>
      );
    }

    return (
      <button
        key={social.label}
        type="button"
        onClick={() =>
          onOpenPlaceholder({
            title: `${social.label} Link Placeholder`,
            message:
              social.placeholderNote || `Configure ${social.label} URL when available.`,
            configHint: `shared/portfolioData.json -> contact.${social.label.toLowerCase()}.url`,
          })
        }
        className="flex w-full items-center justify-between rounded-xl border border-dashed border-white/15 bg-[#08090D] p-3.5 text-left text-sm transition hover:border-[#8B5CF6]/50"
      >
        <span className="flex items-center gap-3 font-medium text-[#A1A1AA]">
          <IconComponent className="h-4 w-4 text-[#8B5CF6]" />
          {social.label}
        </span>
        <span className="rounded bg-white/8 px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
          Placeholder
        </span>
      </button>
    );
  };

  const { contact, identity } = portfolioData;

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Connect"
          description="Send a direct inquiry through the validated backend form or connect via verified social profiles."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Info & Direct Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4 }}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <h3 className="text-xl font-bold text-white">Direct Channels</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Open to software engineering opportunities, AI/ML collaborations, and technical conversations.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#08090D] p-3.5">
                  <MapPin className="h-4 w-4 text-[#38BDF8]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                      Location
                    </p>
                    <p className="text-sm font-medium text-white">{identity.location}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleEmailButton}
                  className="flex w-full items-center justify-between rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 px-4 py-3.5 text-left transition hover:bg-[#8B5CF6]/20"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-white">
                    <Mail className="h-4 w-4 text-[#38BDF8]" />
                    <span>Email Contact</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#C4B5FD]">
                    {contact.email ?? 'Placeholder'}
                  </span>
                </button>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/8 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Social Profiles
                </p>
                {renderSocialRow(contact.github, GitHubIcon)}
                {renderSocialRow(contact.linkedin, LinkedInIcon)}
                {renderSocialRow(contact.instagram, InstagramIcon)}
              </div>
            </div>
          </motion.div>

          {/* Right Validated Contact Form */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="Enter your name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className="w-full rounded-xl border border-white/12 bg-[#08090D] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/55 outline-none transition focus:border-[#8B5CF6]"
                />
                {fieldErrors.name ? (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.name}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="w-full rounded-xl border border-white/12 bg-[#08090D] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/55 outline-none transition focus:border-[#8B5CF6]"
                />
                {fieldErrors.email ? (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) => handleFieldChange('subject', e.target.value)}
                placeholder="Internship opportunity, collaboration, or project inquiry"
                aria-invalid={Boolean(fieldErrors.subject)}
                className="w-full rounded-xl border border-white/12 bg-[#08090D] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/55 outline-none transition focus:border-[#8B5CF6]"
              />
              {fieldErrors.subject ? (
                <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.subject}</p>
              ) : null}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                placeholder="Write your message here (minimum 10 characters)..."
                aria-invalid={Boolean(fieldErrors.message)}
                className="w-full resize-y rounded-xl border border-white/12 bg-[#08090D] px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/55 outline-none transition focus:border-[#8B5CF6]"
              />
              {fieldErrors.message ? (
                <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.message}</p>
              ) : null}
            </div>

            {submitResult ? (
              <div
                role="status"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                  submitResult.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                    : 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                }`}
              >
                {submitResult.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                )}
                <span>{submitResult.message}</span>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-[#A1A1AA]">
                Validated via Express.js &amp; persisted in MongoDB
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
