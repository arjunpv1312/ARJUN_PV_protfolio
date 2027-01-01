import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'fallback';

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot trap for bots
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [fallbackMailto, setFallbackMailto] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const startedAtRef = useRef<number>(Date.now());
  const inFlightRef = useRef<boolean>(false);

  const buildMailto = (n: string, em: string, subj: string, msg: string) => {
    const bodyText = `Hi Arjun,\n\n${msg}\n\nBest regards,\n${n}\nReply-to: ${em}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subj
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current) return;

    setError('');
    setFieldErrors({});

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    const nextFieldErrors: FieldErrors = {};
    if (trimmedName.length < 2 || trimmedName.length > 80) {
      nextFieldErrors.name = 'Please enter your name (2–80 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      nextFieldErrors.email = 'Please enter a valid email address.';
    }
    if (trimmedSubject.length < 3 || trimmedSubject.length > 120) {
      nextFieldErrors.subject = 'Please add a short subject (3–120 characters).';
    }
    if (trimmedMessage.length < 10 || trimmedMessage.length > 2500) {
      nextFieldErrors.message = 'Please write between 10 and 2,500 characters.';
    }

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setError('Please check the highlighted fields and try again.');
      return;
    }

    const mailtoUrl = buildMailto(
      trimmedName,
      trimmedEmail,
      trimmedSubject,
      trimmedMessage
    );
    setFallbackMailto(mailtoUrl);

    inFlightRef.current = true;
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          website,
          startedAt: startedAtRef.current,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors as FieldErrors);
        }
        setError(
          (typeof data?.error === 'string' && data.error) ||
            'Unable to send your message right now. Please try again or email directly.'
        );
        setStatus('idle');
        return;
      }

      if (data?.delivery === 'fallback') {
        setStatusMessage(
          typeof data.message === 'string'
            ? data.message
            : 'Validated by server. Use Open Email Client or copy your draft below.'
        );
        setStatus('fallback');
        return;
      }

      setStatusMessage(
        (typeof data?.message === 'string' && data.message) ||
          'Your message has been delivered directly to Arjun’s inbox.'
      );
      setStatus('sent');
    } catch {
      setError(
        'Could not reach the contact server. You can still send via your email app below.'
      );
      setStatusMessage(
        'Your draft is ready locally — open your email client or copy it below.'
      );
      setStatus('fallback');
    } finally {
      inFlightRef.current = false;
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PROFILE.email}\nSubject: ${subject}\n\nHi Arjun,\n\n${message}\n\nFrom: ${name} (${email})`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setStatusMessage('');
    setFallbackMailto('');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setWebsite('');
    setError('');
    setFieldErrors({});
    startedAtRef.current = Date.now();
  };

  const isSending = status === 'sending';
  const showConfirmation = status === 'sent' || status === 'fallback';

  return (
    <section id="contact" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
            Get in Touch
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white md:text-4xl">
            Let&apos;s build something meaningful together
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Open to AI/ML student internships, applied project collaborations, and technical talks. Messages are validated server-side with spam protection.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Contact Details — Email, LinkedIn & GitHub only (no phone number) */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0C1018]">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Direct Channels
              </h3>

              <div className="mt-5 divide-y divide-slate-100 text-sm dark:divide-white/10">
                <div className="flex items-center justify-between gap-3 py-3 first:pt-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate font-medium text-slate-800 hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-400"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-sky-500 hover:text-sky-700 dark:border-white/15 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 py-3">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  <span className="text-slate-600 dark:text-slate-300">
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-5 dark:border-white/10">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-sky-600 hover:text-sky-700 dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.resumePage}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </div>

          {/* Backend-Validated Contact Form with Spam Checks & Draft Fallback */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0C1018] md:p-8">
              {showConfirmation ? (
                <div className="space-y-4 py-4" role="status" aria-live="polite">
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
                      status === 'sent'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                        : 'bg-sky-50 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300'
                    }`}
                  >
                    {status === 'sent' ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <Mail className="h-5 w-5" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {status === 'sent'
                      ? 'Message sent successfully'
                      : 'Validated — ready to send'}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {statusMessage}
                  </p>
                  {error && (
                    <p className="text-xs font-medium text-amber-700 dark:text-amber-300">
                      {error}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {status === 'fallback' && fallbackMailto && (
                      <a
                        href={fallbackMailto}
                        className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Open Email Client</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-sky-600 dark:border-white/15 dark:text-slate-200"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Message Draft</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                      Write another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden honeypot field for spam bots */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Leave this field empty</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.name)}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white dark:border-white/10 dark:bg-[#050508] dark:text-white dark:focus:border-sky-400"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={120}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        placeholder="jane@company.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white dark:border-white/10 dark:bg-[#050508] dark:text-white dark:focus:border-sky-400"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      maxLength={120}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      aria-invalid={Boolean(fieldErrors.subject)}
                      placeholder="AI/ML Internship Opportunity or Collaboration"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white dark:border-white/10 dark:bg-[#050508] dark:text-white dark:focus:border-sky-400"
                    />
                    {fieldErrors.subject && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {fieldErrors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      maxLength={2500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={Boolean(fieldErrors.message)}
                      placeholder="Share a quick note about the role, project, or timeline..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white dark:border-white/10 dark:bg-[#050508] dark:text-white dark:focus:border-sky-400"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Delivered via secure backend route to {PROFILE.email}.
                    </p>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-65 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 sm:w-auto"
                    >
                      {isSending ? (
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
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
