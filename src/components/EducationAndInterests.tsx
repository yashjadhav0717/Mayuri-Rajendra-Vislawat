import { Compass, GraduationCap, Music, Trophy, Tv } from 'lucide-react';
import { EDUCATION_DATA, INTERESTS_DATA } from '../data/resumeData';
import type { InterestItem } from '../types/portfolio.types';

const INTEREST_ICON_MAP: Record<InterestItem['icon'], typeof Compass> = {
  compass: Compass,
  trophy: Trophy,
  tv: Tv,
  music: Music,
};

export function EducationAndInterests() {
  return (
    <section id="education" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
            Credentials &amp; Interests
          </p>
          <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Education &amp; Personal Interests
          </h2>
        </div>

        <div className="print-single-col mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Left Card: Academic Credentials */}
          <div className="exec-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] pb-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F172A] text-white">
                <GraduationCap className="h-4 w-4 text-[#D97706]" />
              </span>
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                Academic Qualification
              </h3>
            </div>

            <div className="mt-4 space-y-2.5">
              {EDUCATION_DATA.map((edu, index) => (
                <div
                  key={edu.id}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
                    index === 0
                      ? 'border-[#0F172A]/20 bg-[#F8FAFC]'
                      : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  <div>
                    <h4 className="font-heading text-sm font-bold text-[#0F172A]">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-[#475569]">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-bold text-[#0F172A]">
                    {edu.shortCode}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card: Interests */}
          <div className="exec-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] pb-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D97706]/10 text-[#D97706]">
                <Compass className="h-4 w-4" />
              </span>
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                Hobbies &amp; Interests
              </h3>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {INTERESTS_DATA.map((interest) => {
                const Icon = INTEREST_ICON_MAP[interest.icon];
                return (
                  <div
                    key={interest.id}
                    className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0F172A] shadow-xs ring-1 ring-[#E2E8F0]">
                      <Icon className="h-4 w-4 text-[#D97706]" />
                    </span>
                    <span className="font-heading text-xs font-bold text-[#0F172A] sm:text-sm">
                      {interest.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
