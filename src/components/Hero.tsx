import {
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Copy,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/resumeData';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';

interface HeroProps {
  onPrintResume: () => void;
}

const CONTACT_ICON_MAP = {
  phone: Phone,
  email: Mail,
  location: MapPin,
} as const;

export function Hero({ onPrintResume }: HeroProps) {
  const { copiedKey, copyText } = useCopyToClipboard();

  return (
    <section
      id="top"
      className="print-hero-reset relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#F1F5F9]/70 pb-20 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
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

            {/* Dual CTAs */}
            <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E293B]"
              >
                <span>Schedule a Discussion</span>
                <ChevronRight className="h-4 w-4 text-[#D97706]" />
              </a>
              <button
                type="button"
                onClick={onPrintResume}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] shadow-xs transition hover:border-[#94A3B8] hover:bg-[#F8FAFC]"
              >
                <Printer className="h-4 w-4 text-[#334155]" />
                <span>Download / Print CV</span>
              </button>
            </div>
          </div>

          {/* Right Column (5 cols): Executive Profile & Regulatory Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="exec-card relative overflow-hidden rounded-2xl p-6 shadow-md sm:p-7">
              <div
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0F172A] via-[#D97706] to-[#059669]"
                aria-hidden="true"
              />

              {/* Header: Executive Monogram + Active Role Badge */}
              <div className="flex items-start gap-4">
                <div
                  className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#0F172A] text-white shadow-sm ring-2 ring-[#D97706]/30"
                  aria-label="Executive monogram MV"
                >
                  <span className="font-heading text-xl font-extrabold tracking-wider">
                    {PROFILE_DATA.monogram}
                  </span>
                  <span className="text-[9px] font-medium uppercase tracking-widest text-[#D97706]">
                    Exec
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Executive Snapshot
                  </p>
                  <h2 className="mt-0.5 font-heading text-lg font-bold text-[#0F172A]">
                    Regulatory &amp; CX Governance
                  </h2>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#059669]/25 bg-[#059669]/10 px-2.5 py-1 text-xs font-semibold text-[#059669]">
                    <Briefcase className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{PROFILE_DATA.currentTenureBadge}</span>
                  </div>
                </div>
              </div>

              {/* Regulatory Mastery Badges */}
              <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  <ShieldCheck className="h-4 w-4 text-[#D97706]" />
                  <span>Regulatory &amp; SLA Mastery</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {PROFILE_DATA.regulatoryMastery.map((badge) => (
                    <div
                      key={badge}
                      className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#1E293B]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
                      <span className="truncate">{badge}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* One-Click Copy Contact Pills */}
              <div className="mt-5 border-t border-[#E2E8F0] pt-5">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Direct Contact Details
                </p>
                <div className="flex flex-col gap-2">
                  {PROFILE_DATA.contacts.map((contact) => {
                    const Icon = CONTACT_ICON_MAP[contact.id];
                    const isCopied = copiedKey === `hero-${contact.id}`;
                    return (
                      <button
                        key={contact.id}
                        type="button"
                        onClick={() => copyText(`hero-${contact.id}`, contact.value)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-left transition hover:border-[#0F172A]/30 hover:bg-[#F8FAFC]"
                        title={`Copy ${contact.label}`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Icon className="h-4 w-4 shrink-0 text-[#475569] group-hover:text-[#0F172A]" />
                          <span className="truncate text-xs font-medium text-[#1E293B] sm:text-sm">
                            {contact.value}
                          </span>
                        </span>
                        <span className="no-print inline-flex shrink-0 items-center gap-1 rounded bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-semibold text-[#475569] group-hover:bg-[#0F172A] group-hover:text-white">
                          {isCopied ? (
                            <>
                              <CheckCircle2 className="h-3 w-3 text-[#059669] group-hover:text-[#34D399]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
