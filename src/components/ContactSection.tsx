import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/resumeData';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';

const CONTACT_ICONS = {
  phone: Phone,
  email: Mail,
  location: MapPin,
} as const;

interface FormState {
  name: string;
  organization: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  organization: '',
  email: '',
  topic: 'Leadership Role / Recruitment',
  message: '',
};

export function ContactSection() {
  const { copiedKey, copyText } = useCopyToClipboard();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your work or recruiter email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief note (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedRecord({ ...form });
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      className="no-print bg-[#0F172A] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Executive Contact Cards */}
          <div className="lg:col-span-5">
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

            <div className="mt-8 space-y-3.5">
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

          {/* Right Column: Validated Recruiter / Consultation Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#1E293B] p-6 shadow-xl sm:p-8">
              {submittedRecord ? (
                <div className="py-6 text-center sm:py-10" role="status" aria-live="polite">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#059669]/20 text-[#34D399] ring-1 ring-[#059669]/40">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-white">
                    Inquiry Logged Successfully
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
                    Thank you, <span className="font-semibold text-white">{submittedRecord.name}</span>.
                    Your inquiry regarding{' '}
                    <span className="font-semibold text-[#FBBF24]">{submittedRecord.topic}</span>{' '}
                    has been captured. For immediate scheduling, please reach out via the
                    direct contact channels alongside.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                      Recruiter &amp; Consultation Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-[#94A3B8] sm:text-sm">
                      Share role details, interview availability, or consultation context.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]"
                      >
                        Full Name <span className="text-[#F59E0B]">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g., Talent Acquisition Lead"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] focus:border-[#F59E0B] focus:outline-none"
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#FCA5A5]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-org"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]"
                      >
                        Organization
                      </label>
                      <input
                        id="inquiry-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, organization: e.target.value }))
                        }
                        placeholder="NBFC / FinTech / Insurance"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] focus:border-[#F59E0B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]"
                      >
                        Work Email <span className="text-[#F59E0B]">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] focus:border-[#F59E0B] focus:outline-none"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#FCA5A5]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-topic"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]"
                      >
                        Discussion Topic
                      </label>
                      <select
                        id="inquiry-topic"
                        value={form.topic}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white focus:border-[#F59E0B] focus:outline-none"
                      >
                        <option value="Leadership Role / Recruitment">
                          Leadership Role / Recruitment
                        </option>
                        <option value="RBI CMS & CPGRAM Governance">
                          RBI CMS &amp; CPGRAM Governance
                        </option>
                        <option value="NBFC Grievance Operations Advisory">
                          NBFC Grievance Operations Advisory
                        </option>
                        <option value="General Executive Networking">
                          General Executive Networking
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]"
                    >
                      Message <span className="text-[#F59E0B]">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message)
                          setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share the role scope, location, or preferred time for an introductory call..."
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] focus:border-[#F59E0B] focus:outline-none"
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#FCA5A5]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D97706] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#B45309] sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Executive Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
