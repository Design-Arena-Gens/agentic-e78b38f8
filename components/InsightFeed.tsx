import type { FC } from "react";
import type { Insight } from "@/lib/types";

type InsightFeedProps = {
  data: Insight[];
};

const InsightFeed: FC<InsightFeedProps> = ({ data }) => (
  <section className="glass rounded-3xl p-6 md:p-8">
    <header className="flex flex-col gap-3">
      <p className="text-sm uppercase tracking-wide text-slate-500">AI Copilot</p>
      <h2 className="text-2xl font-semibold text-dark">Narrative Intelligence</h2>
      <p className="text-sm text-slate-500 max-w-md">
        Synthesized highlights from the orchestration layer. Suggestions ranked via
        transformer-based prioritizers tuned on your team&apos;s feedback.
      </p>
    </header>
    <div className="mt-6 space-y-6">
      {data.map(({ title, body, tags }) => (
        <article key={title} className="rounded-2xl border border-slate-100 bg-white/70 p-6">
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wide text-primary">
            {tags.map((tag) => (
              <span key={tag} className="rounded-full bg-primary/10 px-3 py-1">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="mt-4 text-xl font-semibold text-dark">{title}</h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{body}</p>
          <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Drill into insight
            <span aria-hidden className="text-lg">↗</span>
          </button>
        </article>
      ))}
    </div>
  </section>
);

export default InsightFeed;
