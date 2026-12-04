import { ChevronRight } from 'lucide-react';
import profilePhoto from '../assets/mayuri-profile.jpg';
import { PROFILE_DATA } from '../data/resumeData';

export function Hero() {

  return (
    <section
      id="top"
      className="print-hero-reset relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#F1F5F9]/70 pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-20 lg:pt-12"
    >
      {/* Subtle architectural fintech grid accent */}
      <div
        className="no-print pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #CBD5E1 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="no-print mb-5 inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#059669]/8 px-3.5 py-1.5 text-xs font-semibold text-[#059669]">
              <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
              <span>{PROFILE_DATA.availabilityBadge}</span>
            </div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {PROFILE_DATA.fullName}
            </h1>

            <p className="mt-3.5 font-heading text-base font-semibold leading-snug text-[#1E293B] sm:text-xl">
              {PROFILE_DATA.title}{' '}
              <span className="text-[#D97706]" aria-hidden="true">
                |
              </span>{' '}
              <span className="text-[#334155]">{PROFILE_DATA.subtitle}</span>
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-[1.0625rem]">
              {PROFILE_DATA.executiveSummary}
            </p>

            {/* Primary CTA */}
            <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E293B]"
              >
                <span>Schedule a Discussion</span>
                <ChevronRight className="h-4 w-4 text-[#D97706]" />
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): Executive Portrait */}
          <div className="lg:col-span-5">
            <div className="exec-card relative mx-auto max-w-sm overflow-hidden rounded-2xl p-2.5 shadow-md sm:max-w-md lg:ml-auto lg:mr-0">
              <div
                className="absolute inset-x-0 top-0 z-10 h-1.5 bg-gradient-to-r from-[#0F172A] via-[#D97706] to-[#059669]"
                aria-hidden="true"
              />
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-[#F1F5F9]">
                <img
                  src={profilePhoto}
                  alt={PROFILE_DATA.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
