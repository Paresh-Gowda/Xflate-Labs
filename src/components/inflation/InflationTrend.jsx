import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,

  interaction: {
    mode: "index",
    intersect: false,
  },

  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: "#111827",
      padding: 12,
      titleColor: "#ffffff",
      bodyColor: "#e5e7eb",
      displayColors: false,
    },
  },

  scales: {
    x: {
      grid: { display: false },
      ticks: { color: "#8b95a5" },
      border: { display: false },
    },
    y: {
      grid: {
        color: "rgba(148, 163, 184, 0.12)",
      },
      ticks: { color: "#8b95a5" },
      border: { display: false },
    },
  },
};

function InflationTrend({
  monthlyData,
  cpiData,
  periodLabel,
}) {
  const inflationChart = {
    labels: monthlyData.map((item) => item.month),

    datasets: [
      {
        label: "Year-on-year inflation",
        data: monthlyData.map((item) => item.rate),
        borderColor: "#6475f5",
        backgroundColor: "rgba(100, 117, 245, 0.12)",
        fill: true,
        tension: 0,
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ],
  };

  const cpiChart = {
    labels: cpiData.map((item) => item.month),

    datasets: [
      {
        label: "Consumer Price Index",
        data: cpiData.map((item) => item.cpi),
        borderColor: "#9b72e8",
        backgroundColor: "rgba(155, 114, 232, 0.12)",
        fill: false,
        tension: 0,
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ],
  };

  const inflationOptions = {
    ...commonOptions,

    plugins: {
      ...commonOptions.plugins,

      tooltip: {
        ...commonOptions.plugins.tooltip,
        callbacks: {
          label: (context) =>
            `Inflation: ${context.parsed.y.toFixed(2)}%`,
        },
      },
    },

    scales: {
      ...commonOptions.scales,

      y: {
        ...commonOptions.scales.y,

        beginAtZero: true,

        ticks: {
          color: "#8b95a5",
          callback: (value) => `${value}%`,
        },
      },
    },
  };

  const cpiOptions = {
    ...commonOptions,

    plugins: {
      ...commonOptions.plugins,

      tooltip: {
        ...commonOptions.plugins.tooltip,
        callbacks: {
          label: (context) =>
            `CPI: ${context.parsed.y.toFixed(2)}`,
        },
      },
    },

    scales: {
      ...commonOptions.scales,

      y: {
        ...commonOptions.scales.y,
        suggestedMin: 100,
      },
    },
  };

  return (
    <>

      {/* INFLATION TREND */}

      <section className="inflation-panel">

        <div className="panel-header">

          <div>
            <h3>Inflation Trend</h3>

            <p>
              Year-on-year inflation (%) · {periodLabel}
            </p>
          </div>

        </div>

        <div className="chart-container">

          <Line
            data={inflationChart}
            options={inflationOptions}
          />

        </div>

      </section>

      {/* CPI TREND */}

      <section className="inflation-panel">

        <div className="panel-header">

          <div>
            <h3>Consumer Price Index</h3>

            <p>
              Base 2024 = 100 · {periodLabel}
            </p>
          </div>

        </div>

        <div className="chart-container">

          <Line
            data={cpiChart}
            options={cpiOptions}
          />

        </div>

      </section>

    </>
  );
}

export default InflationTrend;