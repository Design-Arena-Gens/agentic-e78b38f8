import type { FC } from "react";
import type { PipelineStage } from "@/lib/types";

type PipelineStatusProps = {
  data: PipelineStage[];
};

const statusTone = (status: string) => {
  const normalized = status.toLowerCase();
  if (normalized.includes("alert")) return "bg-rose-100 text-rose-700 border-rose-200";
  if (normalized.includes("lag")) return "bg-amber-100 text-amber-700 border-amber-200";
  return "bg-emerald-100 text-emerald-700 border-emerald-200";
};

const PipelineStatus: FC<PipelineStatusProps> = ({ data }) => (
  <section className="glass rounded-3xl p-6 md:p-8">
    <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">Feature Factory</p>
        <h2 className="text-2xl font-semibold text-dark mt-2">Operational Telemetry</h2>
      </div>
      <span className="rounded-full bg-dark text-white px-4 py-2 text-xs font-semibold tracking-wide uppercase">
        Realtime Sync Active
      </span>
    </header>
    <div className="mt-8 grid gap-6 grid-auto">
      {data.map(({ stage, description, owner, status }) => (
        <article key={stage} className="rounded-2xl border border-slate-100 bg-white/70 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-dark">{stage}</h3>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${statusTone(
                status
              )}`}
            >
              {status}
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-500">{description}</p>
          <p className="mt-5 text-xs uppercase tracking-wide text-slate-400">Owner</p>
          <p className="mt-1 text-sm font-semibold text-dark">{owner}</p>
        </article>
      ))}
    </div>
  </section>
);

export default PipelineStatus;
