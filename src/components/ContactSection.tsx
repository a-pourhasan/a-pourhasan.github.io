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
    <section id="contact" className="border-b border-white/10 bg-black py-16 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Top Highlight Bar (mirrors "JOIN THE NEXUS COMMUNITY." bar) */}
        <div className="mb-10 flex flex-col justify-between gap-6 border border-white/15 bg-[#080808] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-3xl tracking-wide text-white uppercase sm:text-4xl">
              START A PROJECT WITH <span className="text-[#B8FF00]">AMIRHOSSEIN.</span>
            </h2>
          </div>

          <p className="max-w-sm font-mono text-[11px] leading-relaxed tracking-[0.12em] text-zinc-400 uppercase">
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
          <div className="flex flex-col justify-between gap-8 border border-white/10 bg-[#070707] p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#B8FF00] uppercase">
                // DIRECT CHANNELS
              </span>
              <h3 className="mt-3 font-display text-3xl text-white uppercase">
                GET IN TOUCH
              </h3>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="flex items-center gap-3.5 border border-white/10 bg-black p-3.5 transition-colors hover:border-[#B8FF00]/60"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B8FF00]" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                      EMAIL
                    </p>
                    <p className="truncate text-sm text-white">{PROFILE_INFO.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE_INFO.phone}`}
                  className="flex items-center gap-3.5 border border-white/10 bg-black p-3.5 transition-colors hover:border-[#B8FF00]/60"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#B8FF00]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                      PHONE
                    </p>
                    <p className="text-sm text-white">{PROFILE_INFO.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 border border-white/10 bg-black p-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#B8FF00]" />
                  <div>
                    <p className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                      LOCATION
                    </p>
                    <p className="text-sm text-white">{PROFILE_INFO.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links Grid */}
            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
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
                      className="group flex items-center justify-between border border-white/10 bg-black px-3.5 py-2.5 transition-colors hover:border-[#B8FF00]"
                    >
                      <div>
                        <p className="font-mono text-[10px] font-semibold tracking-widest text-white">
                          {social.label}
                        </p>
                        <p className="font-mono text-[10px] text-zinc-500">{social.handle}</p>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-[#B8FF00]" />
                    </a>
                  ) : (
                    <div
                      key={social.label}
                      aria-disabled="true"
                      className="flex items-center justify-between border border-white/10 bg-black/50 px-3.5 py-2.5 opacity-60"
                    >
                      <div>
                        <p className="font-mono text-[10px] font-semibold tracking-widest text-zinc-400">
                          {social.label}
                        </p>
                        <p className="font-mono text-[10px] text-zinc-600">{social.handle}</p>
                      </div>
                      <span className="border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500">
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
            className="flex flex-col justify-between border border-white/10 bg-[#070707] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase"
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
                    className="w-full border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#B8FF00]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase"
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
                    className="w-full border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#B8FF00]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase"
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
                  className="w-full resize-none border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#B8FF00]"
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
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#B8FF00]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Message delivered successfully!</span>
                </div>
              )}

              {status === 'error' && (
                <p className="font-mono text-xs text-red-400">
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
