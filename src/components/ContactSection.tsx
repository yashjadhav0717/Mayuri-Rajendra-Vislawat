import { CheckCircle2, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE_DATA } from '../data/resumeData';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';

const CONTACT_ICONS = {
  phone: Phone,
  email: Mail,
  location: MapPin,
} as const;

export function ContactSection() {
  const { copiedKey, copyText } = useCopyToClipboard();

  return (
    <section
      id="contact"
      className="no-print bg-[#0F172A] py-12 text-white sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
            Executive Connect
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-white sm:text-3xl">
            Discuss Grievance Governance &amp; NBFC Operations Leadership
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Available for executive interviews, Customer Experience &amp; Grievance
            Management leadership opportunities, and regulatory operations advisory.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROFILE_DATA.contacts.map((contact) => {
            const Icon = CONTACT_ICONS[contact.id];
            const isCopied = copiedKey === `contact-${contact.id}`;
            return (
              <button
                key={contact.id}
                type="button"
                onClick={() => copyText(`contact-${contact.id}`, contact.value)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#1E293B] p-4 text-left transition hover:border-[#F59E0B]/50 hover:bg-[#1E293B]/80"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-[#F59E0B] ring-1 ring-white/10">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                      {contact.label}
                    </p>
                    <p className="truncate text-sm font-semibold text-white sm:text-base">
                      {contact.value}
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition group-hover:bg-[#F59E0B] group-hover:text-[#0F172A]">
                  {isCopied ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399] group-hover:text-[#0F172A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
