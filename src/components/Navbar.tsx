import { useState } from 'react';
import { ChevronRight, Menu, Printer, X } from 'lucide-react';
import type { NavSectionId } from '../types/portfolio.types';

interface NavbarProps {
  activeSection: NavSectionId;
  onPrintResume: () => void;
}

const NAV_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'impact', label: 'Impact' },
  { id: 'experience', label: 'Experience' },
  { id: 'competencies', label: 'Competencies' },
  { id: 'education', label: 'Education' },
];

export function Navbar({ activeSection, onPrintResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#E2E8F0] glass-nav">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Geometric MV Monogram Logo */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Mayuri Rajendra Vislawat — Back to top"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-sm font-bold tracking-wider text-white shadow-sm ring-1 ring-[#1E293B] transition-transform duration-200 group-hover:scale-[1.03]">
            <span className="font-heading">MV</span>
            <span
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#D97706]"
              aria-hidden="true"
            />
          </span>
          <div className="hidden sm:block">
            <p className="font-heading text-sm font-bold leading-tight text-[#0F172A]">
              Mayuri R. Vislawat
            </p>
            <p className="text-[11px] font-medium tracking-wide text-[#64748B]">
              Grievance &amp; NBFC Operations
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0F172A]/5 text-[#0F172A] font-semibold'
                    : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3.5 -bottom-[1px] h-0.5 rounded-full bg-[#D97706]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onPrintResume}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm font-medium text-[#1E293B] transition hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
          >
            <Printer className="h-4 w-4 text-[#475569]" />
            <span>Print / Save CV</span>
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E293B]"
          >
            <span>Connect</span>
            <ChevronRight className="h-4 w-4 text-[#D97706]" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#0F172A] transition hover:bg-[#F8FAFC] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight
                    className={`h-4 w-4 ${isActive ? 'text-[#D97706]' : 'text-[#94A3B8]'}`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#E2E8F0] pt-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPrintResume();
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9]"
            >
              <Printer className="h-4 w-4 text-[#475569]" />
              <span>Print / Save CV</span>
            </button>
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E293B]"
            >
              <span>Connect</span>
              <ChevronRight className="h-4 w-4 text-[#D97706]" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
