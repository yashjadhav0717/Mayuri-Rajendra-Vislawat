import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Globe,
  Laptop,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { COMPETENCIES, PROFILE_DATA } from '../data/resumeData';
import type { CompetencyCategory } from '../types/portfolio.types';

const FILTER_CATEGORIES: CompetencyCategory[] = [
  'All',
  'Regulatory & NBFC Ops',
  'Leadership & MIS',
  'Soft Skills',
];

export function AboutAndSkills() {
  const [selectedCategory, setSelectedCategory] = useState<CompetencyCategory>('All');

  const categoryCounts = useMemo(() => {
    const counts: Record<CompetencyCategory, number> = {
      All: COMPETENCIES.length,
      'Regulatory & NBFC Ops': 0,
      'Leadership & MIS': 0,
      'Soft Skills': 0,
    };
    for (const item of COMPETENCIES) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredCompetencies = useMemo(() => {
    if (selectedCategory === 'All') return COMPETENCIES;
    return COMPETENCIES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="about" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
            Executive Profile &amp; Capabilities
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Regulatory Precision Meets Customer-Centric Leadership
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            A balanced foundation across RBI grievance compliance, operational MIS
            governance, and cross-functional people leadership.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="print-single-col mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Narrative Card (7 cols) */}
          <div className="exec-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F172A] text-white">
                <Users className="h-4 w-4 text-[#D97706]" />
              </span>
              <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                Executive Narrative
              </h3>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-[0.95rem]">
              {PROFILE_DATA.aboutNarrative.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-5 sm:grid-cols-3">
              <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Core Competencies
                </p>
                <p className="mt-1 font-heading text-xl font-extrabold text-[#0F172A]">
                  13 Domains
                </p>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Leadership Traits
                </p>
                <p className="mt-1 font-heading text-xl font-extrabold text-[#0F172A]">
                  8 Soft Skills
                </p>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  SLA Standard
                </p>
                <p className="mt-1 font-heading text-xl font-extrabold text-[#059669]">
                  Zero-Breach
                </p>
              </div>
            </div>
          </div>

          {/* Right Bento Stack (5 cols): Languages + Technical Stack */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Language Fluency */}
            <div className="exec-card rounded-2xl p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#059669]/10 text-[#059669]">
                  <Globe className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-[#0F172A]">
                    Language Fluency
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Multi-lingual customer &amp; executive communication
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {PROFILE_DATA.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5"
                  >
                    <span className="text-sm font-semibold text-[#0F172A]">
                      {lang.name}
                    </span>
                    <span className="text-xs font-medium text-[#475569]">
                      {lang.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Stack */}
            <div className="exec-card flex-1 rounded-2xl p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D97706]/10 text-[#D97706]">
                  <Laptop className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-[#0F172A]">
                    Technical &amp; Portal Stack
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Enterprise reporting &amp; regulatory case systems
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROFILE_DATA.technicalStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                  >
                    <p className="text-sm font-semibold text-[#0F172A]">{tech.name}</p>
                    <p className="mt-0.5 text-xs leading-snug text-[#475569]">
                      {tech.category}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Competency Matrix */}
        <div
          id="competencies"
          className="mt-10 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D97706]">
                <Award className="h-4 w-4" />
                <span>Competency Matrix</span>
              </div>
              <h3 className="mt-1.5 font-heading text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                Core Competencies &amp; Leadership Soft Skills
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Filter across all 13 core operational competencies and 8 executive soft
                skills.
              </p>
            </div>

            {/* Interactive Category Filter Pills */}
            <div
              className="no-print flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter competencies by category"
            >
              {FILTER_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-[#0F172A] text-white shadow-sm'
                        : 'border border-[#E2E8F0] bg-white text-[#334155] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                        active
                          ? 'bg-white/15 text-[#FBBF24]'
                          : 'bg-[#F1F5F9] text-[#475569]'
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Competency Cards Grid */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCompetencies.map((item) => {
              const isSoft = item.kind === 'Soft Skill';
              const isRegulatory = item.category === 'Regulatory & NBFC Ops';
              return (
                <div
                  key={item.id}
                  className="exec-card flex flex-col justify-between rounded-xl p-4 sm:p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isSoft
                            ? 'bg-[#D97706]/10 text-[#B45309]'
                            : isRegulatory
                              ? 'bg-[#059669]/10 text-[#059669]'
                              : 'bg-[#0F172A]/8 text-[#0F172A]'
                        }`}
                      >
                        {isRegulatory ? (
                          <ShieldCheck className="h-3 w-3" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        <span>{item.category}</span>
                      </span>
                      <span className="text-[11px] font-medium text-[#64748B]">
                        {item.kind}
                      </span>
                    </div>

                    <h4 className="mt-3 font-heading text-sm font-bold text-[#0F172A] sm:text-base">
                      {item.name}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
