"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line } from "react-chartjs-2";
import type { ComponentProps, FC } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

type ForecastChartProps = {
  labels: string[];
  demand: number[];
  capacity: number[];
};

const ForecastChart: FC<ForecastChartProps> = ({ labels, demand, capacity }) => {
  const data = {
    labels,
    datasets: [
      {
        label: "Projected Demand",
        data: demand,
        fill: true,
        borderColor: "#1E40AF",
        backgroundColor: "rgba(30, 64, 175, 0.12)",
        pointRadius: 4,
        pointBorderWidth: 2,
        tension: 0.35
      },
      {
        label: "Capacity Plan",
        data: capacity,
        fill: false,
        borderColor: "#60A5FA",
        borderDash: [6, 4],
        pointRadius: 4,
        pointBorderWidth: 2,
        tension: 0.35
      }
    ]
  };

  const options: ComponentProps<typeof Line>["options"] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 20
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.formattedValue}`
        }
      }
    },
    scales: {
      y: {
        grid: {
          color: "rgba(15, 23, 42, 0.1)"
        },
        ticks: {
          callback: (value) => `${value} req/s`
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  return (
    <div className="glass rounded-3xl p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
            Forecast
          </p>
          <h3 className="text-2xl md:text-3xl font-semibold text-slate-900">
            Demand vs Capacity Outlook
          </h3>
        </div>
        <span className="px-3 py-1 text-xs font-semibold bg-primary text-white rounded-full uppercase">
          Horizon 9M
        </span>
      </div>
      <div className="h-80">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default ForecastChart;
