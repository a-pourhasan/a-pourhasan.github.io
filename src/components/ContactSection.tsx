import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE_INFO, SOCIAL_LINKS } from '../data/portfolio';
import { saveContactMessage } from '../lib/firebase';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('sending');
    try {
      await saveContactMessage({ name, email, message });
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 4500);
    } catch (err) {
      console.error('Error saving contact message to Firestore:', err);
      setStatus('error');
    }
  }

  return (
    <section
      id="contact"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 transition-colors duration-300 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Top Highlight Bar */}
        <div className="mb-10 flex flex-col justify-between gap-6 border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-3xl tracking-wide text-[var(--text-primary)] uppercase sm:text-4xl">
              START A PROJECT WITH{' '}
              <span className="inline-block bg-[#B8FF00] px-2 text-black">
                AMIRHOSSEIN.
              </span>
            </h2>
          </div>

          <p className="max-w-sm font-mono text-[11px] leading-relaxed tracking-[0.12em] text-[var(--text-secondary)] uppercase">
            OPEN FOR SENIOR FRONTEND ROLES, FREELANCE ARCHITECTURE &amp; HIGH-IMPACT REACT SYSTEMS.
          </p>

          <a
            href={`mailto:${PROFILE_INFO.email}`}
            className="inline-flex w-fit items-center gap-3 rounded-full bg-[#B8FF00] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.12em] text-black uppercase transition-colors hover:bg-[#ccff33]"
          >
            <span>DIRECT EMAIL</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Main 2-Column Contact Form + Direct Channels */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Direct Info & Social Matrix */}
          <div className="flex flex-col justify-between gap-8 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent-text)] uppercase">
                // DIRECT CHANNELS
              </span>
              <h3 className="mt-3 font-display text-3xl text-[var(--text-primary)] uppercase">
                GET IN TOUCH
              </h3>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="flex items-center gap-3.5 border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3.5 transition-colors hover:border-[#B8FF00]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#B8FF00] text-black">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-widest text-[var(--text-muted)] uppercase">
                      EMAIL
                    </p>
                    <p className="truncate text-sm text-[var(--text-primary)]">{PROFILE_INFO.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE_INFO.phone}`}
                  className="flex items-center gap-3.5 border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3.5 transition-colors hover:border-[#B8FF00]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#B8FF00] text-black">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-widest text-[var(--text-muted)] uppercase">
                      PHONE
                    </p>
                    <p className="text-sm text-[var(--text-primary)]">{PROFILE_INFO.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#B8FF00] text-black">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-widest text-[var(--text-muted)] uppercase">
                      LOCATION
                    </p>
                    <p className="text-sm text-[var(--text-primary)]">{PROFILE_INFO.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links Grid */}
            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                SOCIAL NETWORKS
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SOCIAL_LINKS.map((social) =>
                  social.available && social.href ? (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-3.5 py-2.5 transition-colors hover:border-[#B8FF00]"
                    >
                      <div>
                        <p className="font-mono text-[10px] font-semibold tracking-widest text-[var(--text-primary)]">
                          {social.label}
                        </p>
                        <p className="font-mono text-[10px] text-[var(--text-muted)]">{social.handle}</p>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-text)]" />
                    </a>
                  ) : (
                    <div
                      key={social.label}
                      aria-disabled="true"
                      className="flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-3.5 py-2.5 opacity-60"
                    >
                      <div>
                        <p className="font-mono text-[10px] font-semibold tracking-widest text-[var(--text-secondary)]">
                          {social.label}
                        </p>
                        <p className="font-mono text-[10px] text-[var(--text-muted)]">{social.handle}</p>
                      </div>
                      <span className="border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--text-muted)]">
                        SOON
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right Firestore Message Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-[var(--text-secondary)] uppercase"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[#B8FF00]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-[var(--text-secondary)] uppercase"
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[#B8FF00]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-[var(--text-secondary)] uppercase"
                >
                  PROJECT BRIEF / MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your product, timeline, or role..."
                  className="w-full resize-none border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[#B8FF00]"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#B8FF00] px-7 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-black uppercase transition-all hover:bg-[#ccff33] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{status === 'sending' ? 'TRANSMITTING...' : 'SEND MESSAGE'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {status === 'success' && (
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-text)]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Message delivered successfully!</span>
                </div>
              )}

              {status === 'error' && (
                <p className="font-mono text-xs text-red-500">
                  Something went wrong. Please email directly or try again.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
