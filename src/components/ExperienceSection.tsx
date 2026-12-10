import { useState } from 'react';
import { Award, Briefcase, GraduationCap, Terminal } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  SKILL_GROUPS,
} from '../data/portfolio';

type TabKey = 'experience' | 'skills' | 'credentials';

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('experience');

  return (
    <section
      id="experience"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] py-16 transition-colors duration-300 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header + Tab Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent-text)] uppercase">
              // TECHNICAL DOSSIER
            </span>
            <h2 data-reveal="rise" className="mt-2 font-display text-4xl leading-none text-[var(--text-primary)] uppercase sm:text-5xl">
              EXPERIENCE &amp; ARSENAL
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'experience', label: '01 / WORK HISTORY', icon: Briefcase },
                { id: 'skills', label: '02 / TECH STACK', icon: Terminal },
                { id: 'credentials', label: '03 / CERTS & EDU', icon: Award },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-all ${
                    isActive
                      ? 'border-[#B8FF00] bg-[#B8FF00] font-semibold text-black'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Experience */}
        {activeTab === 'experience' && (
          <div key="experience" className="motion-panel grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-x border-b border-[var(--border-subtle)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className={`p-6 sm:p-8 ${
                  idx >= 2 ? 'lg:border-t lg:border-[var(--border-subtle)]' : ''
                } bg-[var(--bg-surface)] transition-colors hover:bg-[var(--bg-card-inner)]`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-[#B8FF00] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.15em] text-black uppercase">
                    {exp.period}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {exp.location}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl tracking-wide text-[var(--text-primary)] uppercase sm:text-3xl">
                  {exp.role}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                  {exp.company}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B8FF00] ring-1 ring-black/20" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Skills Matrix */}
        {activeTab === 'skills' && (
          <div key="skills" className="motion-panel grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-x border-b border-[var(--border-subtle)] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {SKILL_GROUPS.map((group) => (
              <div key={group.code} className="bg-[var(--bg-surface)] p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                    {group.code}
                  </span>
                  <span className="font-mono text-sm text-[var(--text-muted)]">+</span>
                </div>
                <h3 className="mt-3 font-display text-2xl tracking-wide text-[var(--text-primary)] uppercase">
                  {group.title}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Certifications & Education */}
        {activeTab === 'credentials' && (
          <div key="credentials" className="motion-panel grid grid-cols-1 gap-6 pt-8 lg:grid-cols-12">
            {/* Education */}
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent-text)] uppercase">
                <GraduationCap className="h-4 w-4" />
                <span>ACADEMIC DEGREES</span>
              </div>
              <div className="mt-6 space-y-6">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-[#B8FF00] pl-4">
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">{edu.period}</p>
                    <h3 className="mt-1 font-display text-2xl tracking-wide text-[var(--text-primary)] uppercase">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{edu.school}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent-text)] uppercase">
                <Award className="h-4 w-4" />
                <span>VERIFIED CERTIFICATIONS</span>
              </div>
              <div className="mt-6 divide-y divide-[var(--border-subtle)]">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">{cert.title}</p>
                      <p className="font-mono text-xs text-[var(--text-muted)]">{cert.issuer}</p>
                    </div>
                    <span className="w-fit bg-[#B8FF00] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-black">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
