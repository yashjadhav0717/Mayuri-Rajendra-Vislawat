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
          <div className="animate-fade-up lg:col-span-7">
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
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0F172A]/15 transition duration-200 hover:-translate-y-0.5 hover:bg-[#1E293B] hover:shadow-lg"
              >
                <span>Schedule a Discussion</span>
                <ChevronRight className="h-4 w-4 text-[#D97706] transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): Sharp Editorial Executive Portrait */}
          <div className="animate-fade-up-delay lg:col-span-5">
            <div className="group relative mx-auto max-w-sm pr-3 pb-3 sm:max-w-[23rem] lg:ml-auto lg:mr-0">
              {/* Ambient Glow Behind Portrait */}
              <div
                className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-[#D97706]/15 via-[#0F172A]/5 to-[#059669]/15 opacity-80 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* Offset Architectural Backdrop Frame (Sharp Corners) */}
              <div
                className="pointer-events-none absolute bottom-0 left-3 right-0 top-3 border-2 border-[#D97706]/50 bg-[#0F172A]/[0.03] transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1"
                aria-hidden="true"
              />

              {/* Sharp Rectangular Portrait Frame */}
              <div className="relative overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_22px_50px_-15px_rgba(15,23,42,0.28)] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_28px_60px_-15px_rgba(15,23,42,0.35)]">
                <div
                  className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-[#0F172A] via-[#D97706] to-[#059669]"
                  aria-hidden="true"
                />
                <div className="aspect-[4/5] overflow-hidden bg-[#F1F5F9]">
                  <img
                    src={profilePhoto}
                    alt={PROFILE_DATA.fullName}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F172A]/25 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
