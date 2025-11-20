import AppShell from "@/components/AppShell";
import ExperimentTimeline from "@/components/ExperimentTimeline";
import ForecastChart from "@/components/ForecastChart";
import Hero from "@/components/Hero";
import InsightFeed from "@/components/InsightFeed";
import KpiGrid from "@/components/KpiGrid";
import PipelineStatus from "@/components/PipelineStatus";
import {
  experiments,
  featurePipeline,
  forecastSeries,
  insightFeed,
  kpis
} from "@/lib/data";

const Page = () => (
  <AppShell>
    <Hero />
    <div className="flex flex-col xl:flex-row gap-6">
      <div className="flex-1 space-y-6">
        <KpiGrid data={kpis} />
        <ForecastChart
          labels={forecastSeries.labels}
          demand={forecastSeries.demand}
          capacity={forecastSeries.capacity}
        />
        <PipelineStatus data={featurePipeline} />
      </div>
      <div className="xl:w-[380px] flex flex-col gap-6">
        <InsightFeed data={insightFeed} />
        <ExperimentTimeline data={experiments} />
      </div>
    </div>
  </AppShell>
);

export default Page;
