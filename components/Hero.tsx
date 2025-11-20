import type { FC } from "react";

const Hero: FC = () => (
  <section className="glass rounded-3xl bg-gradient-to-br from-white via-white to-slate-100 p-8 md:p-12 relative overflow-hidden">
    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_#60A5FA,_transparent_55%)]" />
    <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
      <div className="max-w-2xl space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-dark text-white px-4 py-1 text-xs font-semibold uppercase tracking-wide">
          DataSphere Command Console
        </span>
        <h1 className="text-4xl md:text-5xl font-semibold text-dark leading-tight">
          Activate an intelligent command center for every data science workflow.
        </h1>
        <p className="text-lg text-slate-600">
          Orchestrate feature pipelines, surface AI-guided findings, and command experiments with a
          collaborative canvas engineered for velocity.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-card hover:bg-primary/90 transition-colors">
            Launch mission control
            <span aria-hidden className="text-lg">→</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-dark hover:border-primary hover:text-primary transition-colors">
            View live playbooks
          </button>
        </div>
      </div>
      <div className="relative">
        <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-card">
          <div className="text-xs uppercase tracking-wide text-slate-400">Systems Pulse</div>
          <div className="mt-4 space-y-3">
            {[
              { label: "LLM guardrails", value: "Pass, 99.8%" },
              { label: "Feature drift", value: "Stable" },
              { label: "Ops cadence", value: "1.8 hrs loop" },
              { label: "Advisor alerts", value: "2 open" }
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-sm text-slate-500">{item.label}</span>
                <span className="text-sm font-semibold text-dark">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 h-32 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/20 flex items-center justify-center">
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">
              DS
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
