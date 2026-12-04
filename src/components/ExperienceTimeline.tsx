import { useState } from 'react';
import { Briefcase, CheckCircle2, ShieldCheck } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/resumeData';
import type { ExperienceEntry } from '../types/portfolio.types';

function BajajTabsCard({ entry }: { entry: ExperienceEntry }) {
  const nestedRoles = entry.nestedRoles ?? [];
  const [activeTabId, setActiveTabId] = useState<string>(nestedRoles[0]?.id ?? '');
  const activeRole =
    nestedRoles.find((role) => role.id === activeTabId) ?? nestedRoles[0];

  if (!activeRole) return null;

  return (
    <div className="mt-5">
      {/* Interactive Segmented Pill Tabs (Screen) */}
      <div
        className="no-print inline-flex w-full flex-wrap gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 sm:w-auto"
        role="tablist"
        aria-label="Bajaj Allianz career progression roles"
      >
        {nestedRoles.map((role) => {
          const isSelected = role.id === activeRole.id;
          return (
            <button
              key={role.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTabId(role.id)}
              className={`flex-1 cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:flex-initial sm:text-sm ${
                isSelected
                  ? 'bg-[#0F172A] text-white shadow-sm'
                  : 'text-[#475569] hover:bg-white hover:text-[#0F172A]'
              }`}
            >
              {role.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content (Screen) */}
      <div className="no-print mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-heading text-base font-bold text-[#0F172A]">
            {activeRole.roleTitle}
          </h4>
          <span className="rounded-full border border-[#D97706]/30 bg-[#D97706]/10 px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
            {activeRole.transitionNote}
          </span>
        </div>

        <ul className="mt-3.5 space-y-2.5">
          {activeRole.highlights.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-[#334155]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
              <span className="leading-relaxed">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Print-Only Full Expansion of All 3 Bajaj Allianz Roles */}
      <div className="print-only mt-4 space-y-4">
        {nestedRoles.map((role) => (
          <div
            key={role.id}
            className="rounded-xl border border-[#CBD5E1] bg-white p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-heading text-sm font-bold text-[#0F172A]">
                {role.roleTitle}
              </h4>
              <span className="text-xs font-medium text-[#475569]">
                {role.transitionNote}
              </span>
            </div>
            <ul className="mt-2 space-y-1.5">
              {role.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-[#334155]"
                >
                  <span className="font-bold text-[#0F172A]">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperienceTimeline() {
  return (
    <section id="experience" className="bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
            Career Progression
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            11+ Years of Enterprise Grievance &amp; Operations Leadership
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Consistent upward trajectory across NBFC regulatory governance, vendor team
            management, general insurance escalations, and frontline service excellence.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-10 pl-7 sm:pl-10">
          {/* Continuous Vertical Spine */}
          <div
            className="absolute bottom-4 left-2.5 top-3 w-0.5 bg-gradient-to-b from-[#059669] via-[#CBD5E1] to-[#E2E8F0] sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((entry) => {
              const isCurrent = Boolean(entry.isCurrent);
              return (
                <article
                  key={entry.id}
                  className="print-break-avoid relative"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-7 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-white sm:-left-10 sm:h-6 sm:w-6 ${
                      isCurrent
                        ? 'border-[#059669] shadow-[0_0_0_4px_rgba(5,150,105,0.14)]'
                        : 'border-[#0F172A]'
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCurrent ? 'bg-[#059669]' : 'bg-[#0F172A]'
                      }`}
                    />
                  </span>

                  {/* Experience Card */}
                  <div className="exec-card rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#475569]">
                            <Briefcase className="h-3.5 w-3.5 text-[#D97706]" />
                            <span>{entry.sector}</span>
                          </span>
                          {isCurrent && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#059669]/25 bg-[#059669]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#059669]">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-[#059669]"
                                aria-hidden="true"
                              />
                              Active Role
                            </span>
                          )}
                        </div>

                        <h3 className="mt-1.5 font-heading text-lg font-extrabold text-[#0F172A] sm:text-xl">
                          {entry.organization}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-[#1E293B] sm:text-base">
                          {entry.roleTitle}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <span
                          className={`inline-flex items-center rounded-lg border px-3 py-1.5 text-xs font-bold ${
                            isCurrent
                              ? 'border-[#059669]/30 bg-[#059669]/10 text-[#059669]'
                              : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]'
                          }`}
                        >
                          {entry.tenure}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                      {entry.summary}
                    </p>

                    {/* Standard Bullet List */}
                    {entry.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {entry.highlights.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#334155]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Nested Segmented Tabs (Bajaj Allianz) */}
                    {entry.nestedRoles && entry.nestedRoles.length > 0 && (
                      <BajajTabsCard entry={entry} />
                    )}

                    {/* Domain Tags */}
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[#F1F5F9] pt-4">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155]"
                        >
                          <ShieldCheck className="h-3 w-3 text-[#D97706]" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
