const PERIOD = "November 2026";
const PREVIOUS_PERIOD = "October 2026";

const HEADLINE = 6.17;
const PREVIOUS_HEADLINE = 6.09;

const MONTHS = [
  "Jun 2026",
  "Jul 2026",
  "Aug 2026",
  "Sep 2026",
  "Oct 2026",
  "Nov 2026",
];

const percent = (value) => `${value.toFixed(2)}%`;

const pp = (value) => {
  const rounded = Number(value.toFixed(2));

  return `${rounded > 0 ? "+" : ""}${rounded.toFixed(2)} pp`;
};

const direction = (value) =>
  value > 0 ? "positive" : value < 0 ? "negative" : "neutral";

function createFuelAnalytics({
  name,
  series,
  slug,
  trend,
  index,
  rural,
  urban,
  weight,
  impact,
}) {
  const current = trend[trend.length - 1];
  const previous = trend[trend.length - 2];
  const difference = current - previous;
  const gap = current - HEADLINE;

  return {
    name,
    category: "Fuel & Energy",
    region: "India",
    period: PERIOD,
    status: "Provisional",
    dataType: "MoSPI CPI (2024 = 100)",
    unit: "Year-on-year inflation (%)",

    description: `Explore price movements in ${series}, including inflation trends, regional differences and household spending implications.`,

    metrics: [
      {
        label: "All-India Inflation",
        value: percent(current),
        change: pp(difference),
        note: "Change from October",
        type: direction(current),
      },
      {
        label: "CPI Index",
        value: index.toFixed(2),
        change: "2024 = 100",
        note: "Consumer Price Index",
        type: "neutral",
      },
      {
        label: "Rural Inflation",
        value: percent(rural),
        change: PERIOD,
        note: "Year-on-year",
        type: direction(rural),
      },
      {
        label: "Urban Inflation",
        value: percent(urban),
        change: PERIOD,
        note: "Year-on-year",
        type: direction(urban),
      },
    ],

    chart: {
      title:
        name === "LPG"
          ? "LPG and Piped Natural Gas Inflation"
          : `${name} Inflation Trend`,

      description:
        `Monthly year-on-year inflation in ${series}, June to November 2026.`,

      unit: "%",

      data: MONTHS.map((month, index) => ({
        name: month,
        value: trend[index],
      })),
    },

    comparisonLabel:
      name === "LPG"
        ? "LPG + Piped Gas Inflation"
        : `${name} Inflation`,

    comparison: [
      {
        name: PREVIOUS_PERIOD,
        itemInflation: previous,
        headlineCpi: PREVIOUS_HEADLINE,
      },
      {
        name: PERIOD,
        itemInflation: current,
        headlineCpi: HEADLINE,
      },
    ],

    insights: [
      {
        title: "Latest inflation movement",
        description:
          `The annual inflation rate for ${series} was ${percent(current)} in November, compared with ${percent(previous)} in October, a change of ${pp(difference)}.`,
      },
      {
        title: "Comparison with national inflation",
        description:
          `The item recorded inflation of ${percent(current)} compared with national headline inflation of ${percent(HEADLINE)}, a difference of ${pp(gap)}. It represents ${percent(weight)} of the national CPI basket.`,
      },
      {
        title: "Impact on everyday expenses",
        description: impact,
      },
    ],

    source: {
      name: `IndiaInflation — ${series}`,
      publisher: "MoSPI item-level CPI data via IndiaInflation",
      published: "14 December 2026 (MoSPI release)",
      url: `https://indiainflation.com/cpi/item/${slug}`,
      officialUrl:
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349348&lang=1&reg=6",
    },
  };
}

export const fuelAnalytics = {
  petrol: createFuelAnalytics({
    name: "Petrol",
    series: "petrol",
    slug: "petrol",
    trend: [7.52, 7.50, 7.50, 7.51, 7.51, 7.51],
    index: 107.34,
    rural: 7.52,
    urban: 7.50,
    weight: 4.49,
    impact:
      "Higher petrol prices can increase daily commuting expenses for car and two-wheeler users. The actual impact depends on travel distance, fuel efficiency and local fuel prices.",
  }),

  diesel: createFuelAnalytics({
    name: "Diesel",
    series: "diesel",
    slug: "diesel",
    trend: [8.41, 8.40, 8.41, 8.41, 8.41, 8.41],
    index: 108.48,
    rural: 8.43,
    urban: 8.40,
    weight: 0.32,
    impact:
      "Rising diesel prices can increase transportation, freight and logistics costs, potentially affecting the prices of goods and services.",
  }),

  lpg: createFuelAnalytics({
    name: "LPG",
    series: "LPG cylinders and piped natural gas",
    slug: "lpg-cylinder-and-piped-natural-gas",
    trend: [4.60, 4.99, 5.28, 5.29, 5.70, 6.78],
    index: 108.37,
    rural: 6.66,
    urban: 6.94,
    weight: 1.98,
    impact:
      "Higher cooking fuel prices can increase household expenses. This CPI measure combines LPG cylinders and piped natural gas and does not represent cylinder-only retail prices.",
  }),

  cng: createFuelAnalytics({
    name: "CNG",
    series: "other natural gas (CNG)",
    slug: "other-natural-gas-cng",
    trend: [6.20, 6.23, 8.15, 10.51, 10.81, 12.24],
    index: 118.02,
    rural: 12.49,
    urban: 12.23,
    weight: 0.04,
    impact:
      "Increasing CNG prices can affect operating expenses for CNG-powered vehicles, auto-rickshaws and taxis. Actual fares depend on local pricing and regulations.",
  }),

  electricity: createFuelAnalytics({
    name: "Electricity",
    series: "electricity charges",
    slug: "electricity-charges",
    trend: [-3.18, -3.07, -1.06, -1.04, -0.56, -0.39],
    index: 97.55,
    rural: -0.79,
    urban: 0.00,
    weight: 2.33,
    impact:
      "Electricity charges recorded mild annual deflation nationally. However, household electricity bills may vary depending on regional tariffs, subsidies and consumption levels.",
  }),
};