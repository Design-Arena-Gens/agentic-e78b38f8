import type { FC } from "react";
import type { Experiment } from "@/lib/types";

type ExperimentTimelineProps = {
  data: Experiment[];
};

const badgeTone = (status: string) => {
  const normalized = status.toLowerCase();
  if (normalized.includes("run")) return "bg-emerald-100 text-emerald-700";
  if (normalized.includes("pause")) return "bg-amber-100 text-amber-700";
  if (normalized.includes("complete")) return "bg-primary/10 text-primary";
  return "bg-slate-200 text-slate-700";
};

const ExperimentTimeline: FC<ExperimentTimelineProps> = ({ data }) => (
  <section className="glass rounded-3xl p-6 md:p-8">
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">Experiment Ops</p>
        <h2 className="text-2xl md:text-3xl font-semibold text-dark mt-2">
          Hypothesis Pipeline
        </h2>
        <p className="text-slate-500 mt-3 max-w-xl">
          Monitor intervention velocity, track owners, and balance the portfolio of active LLM
          experiments across teams.
        </p>
      </div>
      <button className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors">
        Launch new test
        <span aria-hidden className="text-lg">→</span>
      </button>
    </div>

    <div className="mt-8 space-y-6">
      {data.map((experiment) => (
        <article
          key={experiment.id}
          className="rounded-2xl border border-slate-100 bg-white/70 p-5 shadow-card/40 hover:shadow-card transition-shadow"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {experiment.id}
              </p>
              <h3 className="text-xl font-semibold text-dark mt-1">{experiment.name}</h3>
              <p className="text-sm text-slate-500">{experiment.goal}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-500">Owner</span>
              <span className="rounded-full bg-slate-900 text-white px-3 py-1 text-sm">
                {experiment.owner}
              </span>
              <span className={`rounded-full px-3 py-1 text-sm font-semibold ${badgeTone(experiment.status)}`}>
                {experiment.status}
              </span>
            </div>
          </div>
          <div className="mt-6">
            <div className="flex justify-between text-xs uppercase tracking-wide text-slate-400">
              <span>Progress</span>
              <span>{experiment.progress}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${experiment.progress}%` }}
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default ExperimentTimeline;
