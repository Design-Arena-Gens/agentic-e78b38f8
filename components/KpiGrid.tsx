import type { FC } from "react";
import type { Kpi } from "@/lib/types";

type KpiGridProps = {
  data: Kpi[];
};

const toneStyles: Record<Kpi["tone"], string> = {
  positive: "text-emerald-600 bg-emerald-50",
  negative: "text-rose-600 bg-rose-50",
  neutral: "text-slate-600 bg-slate-100"
};

const KpiGrid: FC<KpiGridProps> = ({ data }) => (
  <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
    {data.map(({ label, value, delta, interval, tone }) => (
      <article key={label} className="glass rounded-3xl p-6">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
          {label}
        </p>
        <p className="text-3xl md:text-4xl font-semibold text-dark mt-3">{value}</p>
        <div className="mt-4 flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${toneStyles[tone]}`}
          >
            {delta}
          </span>
          <span className="text-xs text-slate-500 uppercase tracking-wide">{interval}</span>
        </div>
      </article>
    ))}
  </section>
);

export default KpiGrid;
