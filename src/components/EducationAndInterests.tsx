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
    <section id="education" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
            Credentials &amp; Perspective
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Academic Foundation &amp; Personal Interests
          </h2>
        </div>

        <div className="print-single-col mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: Academic Credentials */}
          <div className="exec-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-white">
                <GraduationCap className="h-5 w-5 text-[#D97706]" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                  Academic Credentials
                </h3>
                <p className="text-xs text-[#64748B]">
                  Commerce &amp; State Board Qualifications
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {EDUCATION_DATA.map((edu, index) => (
                <div
                  key={edu.id}
                  className={`rounded-xl border p-4 ${
                    index === 0
                      ? 'border-[#0F172A]/20 bg-[#F8FAFC]'
                      : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-heading text-sm font-bold text-[#0F172A] sm:text-base">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#1E293B]">
                        {edu.institution}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">{edu.focus}</p>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-bold text-[#0F172A]">
                      {edu.shortCode}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card: Beyond Work & Interests */}
          <div className="exec-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D97706]/10 text-[#D97706]">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                  Beyond Work &amp; Interests
                </h3>
                <p className="text-xs text-[#64748B]">
                  Personal pursuits that fuel clarity, focus, and resilience
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {INTERESTS_DATA.map((interest) => {
                const Icon = INTEREST_ICON_MAP[interest.icon];
                return (
                  <div
                    key={interest.id}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition hover:border-[#CBD5E1]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#0F172A] shadow-xs ring-1 ring-[#E2E8F0]">
                      <Icon className="h-4 w-4 text-[#D97706]" />
                    </span>
                    <h4 className="mt-3 font-heading text-sm font-bold text-[#0F172A]">
                      {interest.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {interest.description}
                    </p>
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
