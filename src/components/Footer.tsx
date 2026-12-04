import { ArrowUp } from 'lucide-react';
import { PROFILE_DATA } from '../data/resumeData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-white/10 bg-[#0B1120] py-6 text-[#94A3B8]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center text-xs sm:text-left sm:text-sm">
          &copy; {new Date().getFullYear()} {PROFILE_DATA.fullName}. All rights reserved.
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-[#D97706]/50 hover:bg-white/10"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#F59E0B]" />
        </button>
      </div>
    </footer>
  );
}
