import { Award, BarChart3, Briefcase, ShieldCheck } from 'lucide-react';
import { KPI_METRICS } from '../data/resumeData';
import type { KpiMetric } from '../types/portfolio.types';

const ICON_MAP: Record<KpiMetric['icon'], typeof Briefcase> = {
  briefcase: Briefcase,
  award: Award,
  shield: ShieldCheck,
  barChart: BarChart3,
};

const ACCENT_STYLES: Record<KpiMetric['accent'], string> = {
  amber: 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20',
  emerald: 'bg-[#059669]/10 text-[#059669] border-[#059669]/20',
  navy: 'bg-[#0F172A]/8 text-[#0F172A] border-[#0F172A]/15',
};

export function MetricsStrip() {
  return (
    <section
      id="impact"
      aria-label="Key Executive Impact Metrics"
      className="relative z-10 -mt-10 pb-8 sm:-mt-12 lg:-mt-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_METRICS.map((metric) => {
            const Icon = ICON_MAP[metric.icon];
            return (
              <div
                key={metric.id}
                className="exec-card group relative overflow-hidden rounded-2xl p-5 shadow-sm sm:p-6"
              >
                <div
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#D97706]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-heading text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[1.625rem]">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      {metric.label}
                    </p>
                  </div>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${ACCENT_STYLES[metric.accent]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-3 border-t border-[#F1F5F9] pt-3 text-sm leading-snug text-[#475569]">
                  {metric.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
