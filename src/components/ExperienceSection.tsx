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
    <section id="experience" className="border-b border-white/10 bg-[#040404] py-16 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Header + Tab Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#B8FF00] uppercase">
              // TECHNICAL DOSSIER
            </span>
            <h2 className="mt-2 font-display text-4xl leading-none text-white uppercase sm:text-5xl">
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
                      : 'border-white/15 bg-black text-zinc-400 hover:border-white/40 hover:text-white'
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
          <div className="grid grid-cols-1 divide-y divide-white/10 border-x border-b border-white/10 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className={`p-6 sm:p-8 ${idx >= 2 ? 'lg:border-t lg:border-white/10' : ''} bg-black/60 transition-colors hover:bg-[#0A0A0A]`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-[#B8FF00]/40 bg-[#B8FF00]/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.15em] text-[#B8FF00] uppercase">
                    {exp.period}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {exp.location}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl tracking-wide text-white uppercase sm:text-3xl">
                  {exp.role}
                </h3>
                <p className="mt-1 font-mono text-xs tracking-wider text-[#B8FF00] uppercase">
                  {exp.company}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B8FF00]" />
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
          <div className="grid grid-cols-1 divide-y divide-white/10 border-x border-b border-white/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {SKILL_GROUPS.map((group) => (
              <div key={group.code} className="bg-black/60 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#B8FF00]">{group.code}</span>
                  <span className="font-mono text-sm text-zinc-600">+</span>
                </div>
                <h3 className="mt-3 font-display text-2xl tracking-wide text-white uppercase">
                  {group.title}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="border border-white/12 bg-[#0D0D0D] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#B8FF00]/60 hover:text-[#B8FF00]"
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
          <div className="grid grid-cols-1 gap-6 pt-8 lg:grid-cols-12">
            {/* Education */}
            <div className="border border-white/10 bg-black p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#B8FF00] uppercase">
                <GraduationCap className="h-4 w-4" />
                <span>ACADEMIC DEGREES</span>
              </div>
              <div className="mt-6 space-y-6">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-[#B8FF00] pl-4">
                    <p className="font-mono text-[11px] text-zinc-500">{edu.period}</p>
                    <h3 className="mt-1 font-display text-2xl tracking-wide text-white uppercase">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-sm text-zinc-400">{edu.school}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="border border-white/10 bg-black p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#B8FF00] uppercase">
                <Award className="h-4 w-4" />
                <span>VERIFIED CERTIFICATIONS</span>
              </div>
              <div className="mt-6 divide-y divide-white/10">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-medium text-white">{cert.title}</p>
                      <p className="font-mono text-xs text-zinc-500">{cert.issuer}</p>
                    </div>
                    <span className="w-fit border border-white/15 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#B8FF00]">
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
