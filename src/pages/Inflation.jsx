import { useMemo, useState } from "react";

import {
  Activity,
  Percent,
  TrendingUp,
  BarChart3,
  CalendarDays,
  ShoppingBasket,
  Info,
  ArrowUpRight,
} from "lucide-react";

import MetricCard from "../components/inflation/MetricCard";
import InflationTrend from "../components/inflation/InflationTrend";
import CategoryComparison from "../components/inflation/CategoryComparison";

import {
  monthlyInflationData,
  inflationCategoryData,
  inflationPeriodOptions,
  inflationDataSource,
  economicIndicators,
} from "../data/inflationData";

import { monthlyCpiData } from "../data/cpiData";

import "../styles/Inflation.css";

function formatChange(value) {
  return `${value > 0 ? "+" : ""}${value.toFixed(2)} pp`;
}

function Inflation() {
  const [period, setPeriod] = useState(
    monthlyInflationData.length
  );

  const [comparison, setComparison] = useState("category");

  const filteredInflationData = useMemo(
    () => monthlyInflationData.slice(-period),
    [period]
  );

  const filteredCpiData = useMemo(
    () => monthlyCpiData.slice(-period),
    [period]
  );

  const currentInflation =
    monthlyInflationData[monthlyInflationData.length - 1];

  const previousInflation =
    monthlyInflationData[monthlyInflationData.length - 2];

  const currentCpi =
    monthlyCpiData[monthlyCpiData.length - 1];

  const monthlyChange =
    currentInflation.rate - previousInflation.rate;

  const periodChange =
    currentInflation.rate - filteredInflationData[0].rate;

  const foodChange =
    economicIndicators.foodInflation -
    economicIndicators.previousFoodInflation;

  const periodLabel =
    `${filteredInflationData[0].month} – ` +
    `${currentInflation.month} ${economicIndicators.year}`;

  const sortedCategories = [...inflationCategoryData].sort(
    (a, b) => b.rate - a.rate
  );

  const highestCategory = sortedCategories[0];

  const lowestCategory =
    sortedCategories[sortedCategories.length - 1];

  const insights = [
    {
      icon: TrendingUp,
      title: "Highest division inflation",
      description:
        `${highestCategory.fullName} recorded the highest ` +
        `division inflation rate at ${highestCategory.rate.toFixed(2)}% ` +
        `in ${economicIndicators.period}.`,
    },
    {
      icon: Activity,
      title: "Lowest division inflation",
      description:
        `${lowestCategory.fullName} recorded the lowest ` +
        `division inflation rate at ${lowestCategory.rate.toFixed(2)}% ` +
        `during the same month.`,
    },
    {
      icon: BarChart3,
      title: "Inflation movement",
      description:
        periodChange > 0
          ? `Inflation increased by ${periodChange.toFixed(2)} percentage points between ${periodLabel}.`
          : periodChange < 0
          ? `Inflation declined by ${Math.abs(periodChange).toFixed(2)} percentage points between ${periodLabel}.`
          : `Inflation remained unchanged between ${periodLabel}.`,
    },
  ];

  return (
    <main className="inflation-page">

      {/* PAGE HEADER */}

      <header className="inflation-header">

        <div>

          <div className="inflation-eyebrow">
            ECONOMIC OVERVIEW
          </div>

          <h1>Inflation Analysis</h1>

          <p>
            Track India's inflation trends, consumer price index
            and spending patterns using official economic data.
          </p>

        </div>

        <div className="inflation-header-icon">
          <Activity size={25} />
        </div>

      </header>

      {/* PERIOD SELECTOR */}

      <section className="inflation-toolbar">

        <div className="period-selector">

          <CalendarDays size={17} />

          {inflationPeriodOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={
                period === option.value ? "active" : ""
              }
              onClick={() => setPeriod(option.value)}
              aria-pressed={period === option.value}
            >
              {option.label}
            </button>
          ))}

        </div>

        <span className="sample-label">
          <Info size={14} />
          {inflationDataSource.label}
        </span>

      </section>

      {/* ECONOMIC METRICS */}

      <section className="inflation-metrics">

        <MetricCard
          title="Headline Inflation"
          value={`${currentInflation.rate.toFixed(2)}%`}
          change={`${formatChange(monthlyChange)} vs Oct 2026`}
          icon={TrendingUp}
          trend={
            monthlyChange > 0
              ? "up"
              : monthlyChange < 0
              ? "down"
              : "neutral"
          }
        />

        <MetricCard
          title="Consumer Price Index"
          value={currentCpi.cpi.toFixed(2)}
          change="Base year 2024 = 100"
          icon={Activity}
          trend="neutral"
        />

        <MetricCard
          title="RBI Repo Rate"
          value={`${economicIndicators.repoRate.toFixed(2)}%`}
          change={`As of ${economicIndicators.repoDate}`}
          icon={Percent}
          trend="neutral"
        />

        <MetricCard
          title="Consumer Food Inflation"
          value={`${economicIndicators.foodInflation.toFixed(2)}%`}
          change={`${formatChange(foodChange)} vs Oct 2026`}
          icon={ShoppingBasket}
          trend={
            foodChange > 0
              ? "up"
              : foodChange < 0
              ? "down"
              : "neutral"
          }
        />

      </section>

      {/* HISTORICAL CHARTS */}

      <section className="inflation-charts">

        <InflationTrend
          monthlyData={filteredInflationData}
          cpiData={filteredCpiData}
          periodLabel={periodLabel}
        />

      </section>

      {/* CATEGORY COMPARISON */}

      <CategoryComparison
        categoryData={inflationCategoryData}
        comparison={comparison}
        setComparison={setComparison}
      />

      {/* ECONOMIC INSIGHTS */}

      <section className="inflation-panel insights-panel">

        <div className="panel-header">

          <div>
            <h3>Key Insights</h3>
            <p>Observations from officially reported CPI statistics</p>
          </div>

        </div>

        <div className="insights-grid">

          {insights.map((insight) => {
            const Icon = insight.icon;

            return (
              <article
                className="insight-card"
                key={insight.title}
              >

                <div className="insight-icon">
                  <Icon size={19} />
                </div>

                <div>
                  <h4>{insight.title}</h4>
                  <p>{insight.description}</p>
                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* DATA SOURCES */}

      <footer className="inflation-disclaimer">

        <Info size={16} />

        <div>

          <p>
            This dashboard uses official Indian consumer price
            statistics published by the Ministry of Statistics
            and Programme Implementation. November 2026 CPI
            figures are provisional. The CPI base year is 2024.
            Category comparisons show the latest reporting month
            independently of the historical period filter.
          </p>

          <p style={{ marginTop: 8 }}>
            The repo rate is based on the RBI monetary policy
            decision dated {economicIndicators.repoDate}.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 18,
              marginTop: 8,
            }}
          >

            <a
              href={inflationDataSource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="source-link"
            >
              Official MoSPI CPI Release
              <ArrowUpRight size={14} />
            </a>

            <a
              href={inflationDataSource.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="source-link"
            >
              Official RBI Policy Release
              <ArrowUpRight size={14} />
            </a>

          </div>

        </div>

      </footer>

    </main>
  );
}

export default Inflation;