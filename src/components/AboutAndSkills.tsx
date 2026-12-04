import { Award, CheckCircle2, Globe, Laptop, Users } from 'lucide-react';
import { COMPETENCIES, PROFILE_DATA } from '../data/resumeData';

export function AboutAndSkills() {
  return (
    <section id="about" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
            Executive Profile &amp; Capabilities
          </p>
          <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Regulatory Precision Meets Customer-Centric Leadership
          </h2>
        </div>

        {/* Compact Profile Grid */}
        <div className="print-single-col mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Narrative Card (7 cols) */}
          <div className="exec-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0F172A] text-white">
                  <Users className="h-4 w-4 text-[#D97706]" />
                </span>
                <h3 className="font-heading text-base font-bold text-[#0F172A]">
                  Executive Narrative
                </h3>
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#334155]">
                {PROFILE_DATA.aboutNarrative.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-4">
              {PROFILE_DATA.regulatoryMastery.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Bento Stack (5 cols): Languages + Technical Stack */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Language Fluency */}
            <div className="exec-card rounded-2xl p-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#059669]/10 text-[#059669]">
                  <Globe className="h-4 w-4" />
                </span>
                <h3 className="font-heading text-base font-bold text-[#0F172A]">
                  Languages
                </h3>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE_DATA.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A]"
                  >
                    <span>{lang.name}</span>
                    <span className="font-normal text-[#64748B]">• {lang.proficiency}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Technical Stack */}
            <div className="exec-card flex-1 rounded-2xl p-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D97706]/10 text-[#D97706]">
                  <Laptop className="h-4 w-4" />
                </span>
                <h3 className="font-heading text-base font-bold text-[#0F172A]">
                  Tools &amp; Portals
                </h3>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {PROFILE_DATA.technicalStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2"
                  >
                    <p className="text-xs font-semibold text-[#0F172A]">{tech.name}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#475569]">
                      {tech.category}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Competencies (No Filters, High-Impact Only) */}
        <div
          id="competencies"
          className="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6"
        >
          <div className="border-b border-[#E2E8F0] pb-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#D97706]">
              <Award className="h-4 w-4" />
              <span>Key Competencies</span>
            </div>
            <h3 className="mt-1 font-heading text-lg font-extrabold text-[#0F172A] sm:text-xl">
              Core Operational &amp; Leadership Strengths
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {COMPETENCIES.map((item) => (
              <div
                key={item.id}
                className="exec-card group relative overflow-hidden rounded-xl p-4"
              >
                <div
                  className="absolute inset-y-0 left-0 w-0.5 bg-[#059669] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] transition-transform duration-200 group-hover:scale-110" />
                  <h4 className="font-heading text-sm font-bold leading-snug text-[#0F172A]">
                    {item.name}
                  </h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
