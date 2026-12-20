import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const chartColors = [
  "#6475f5",
  "#9b72e8",
  "#38bdf8",
  "#34d399",
  "#fbbf24",
  "#fb7185",
  "#14b8a6",
  "#818cf8",
  "#f97316",
  "#a855f7",
  "#0ea5e9",
  "#94a3b8",
];

function CategoryComparison({
  categoryData,
  comparison,
  setComparison,
}) {
  const isInflation = comparison === "category";

  const distributionData = {
    labels: categoryData.map((item) => item.name),

    datasets: [
      {
        data: categoryData.map((item) => item.share),
        backgroundColor: chartColors,
        borderWidth: 0,
        hoverOffset: 7,
      },
    ],
  };

  const comparisonData = {
    labels: categoryData.map((item) => item.name),

    datasets: [
      {
        label: isInflation
          ? "Inflation Rate"
          : "CPI Basket Weight",

        data: categoryData.map((item) =>
          isInflation ? item.rate : item.share
        ),

        backgroundColor: chartColors,
        borderRadius: 5,
        maxBarThickness: 19,
      },
    ],
  };

  const barOptions = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: "#111827",
        padding: 12,
        displayColors: false,

        callbacks: {
          title: (items) =>
            categoryData[items[0].dataIndex].fullName,

          label: (context) =>
            `${isInflation ? "Inflation" : "Basket weight"}: ${context.parsed.x.toFixed(2)}%`,
        },
      },
    },

    scales: {
      x: {
        beginAtZero: true,

        grid: {
          color: "rgba(148, 163, 184, 0.12)",
        },

        ticks: {
          color: "#8b95a5",
          callback: (value) => `${value}%`,
        },

        border: {
          display: false,
        },
      },

      y: {
        grid: {
          display: false,
        },

        ticks: {
          color: "#8b95a5",
          autoSkip: false,
          font: {
            size: 10,
          },
        },

        border: {
          display: false,
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        callbacks: {
          title: (items) =>
            categoryData[items[0].dataIndex].fullName,

          label: (context) =>
            `Basket weight: ${context.parsed.toFixed(2)}%`,
        },
      },
    },
  };

  return (
    <div className="category-grid">

      {/* CPI BASKET DISTRIBUTION */}

      <section className="inflation-panel">

        <div className="panel-header">

          <div>
            <h3>CPI Basket Distribution</h3>

            <p>
              Official expenditure weights · Base year 2024
            </p>
          </div>

        </div>

        <div className="doughnut-container">

          <Doughnut
            data={distributionData}
            options={doughnutOptions}
          />

        </div>

        <div
          className="category-legend"
          style={{
            gridTemplateColumns: "1fr",
            gap: 8,
          }}
        >

          {categoryData.map((item, index) => (
            <div
              className="legend-item"
              key={item.name}
              title={item.fullName}
            >

              <span
                className="legend-dot"
                style={{
                  backgroundColor:
                    chartColors[index % chartColors.length],
                }}
              />

              <span>{item.name}</span>

              <strong>
                {item.share.toFixed(2)}%
              </strong>

            </div>
          ))}

        </div>

      </section>

      {/* CATEGORY COMPARISON */}

      <section className="inflation-panel">

        <div className="panel-header category-panel-header">

          <div>

            <h3>Category Comparison</h3>

            <p>
              {isInflation
                ? "Division-level inflation · November 2026"
                : "Official CPI basket expenditure weights"}

            </p>

          </div>

          <div className="comparison-toggle">

            <button
              type="button"
              className={isInflation ? "active" : ""}
              onClick={() => setComparison("category")}
              aria-pressed={isInflation}
            >
              Inflation
            </button>

            <button
              type="button"
              className={!isInflation ? "active" : ""}
              onClick={() => setComparison("share")}
              aria-pressed={!isInflation}
            >
              Weight
            </button>

          </div>

        </div>

        <div
          className="chart-container"
          style={{ height: 460 }}
        >

          <Bar
            data={comparisonData}
            options={barOptions}
          />

        </div>

      </section>

    </div>
  );
}

export default CategoryComparison;