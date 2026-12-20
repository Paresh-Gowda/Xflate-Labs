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

function createElectronicsAnalytics({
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
    category: "Electronics",
    region: "India",
    period: PERIOD,
    status: "Provisional",
    dataType: "MoSPI CPI (2024 = 100)",
    unit: "Year-on-year inflation (%)",

    description:
      `Explore consumer price movements in ${series}, historical inflation trends and their impact on purchasing power.`,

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
      title: `${name} Inflation Trend`,

      description:
        `Year-on-year inflation in ${series} from June to November 2026.`,

      unit: "%",

      data: MONTHS.map((month, index) => ({
        name: month,
        value: trend[index],
      })),
    },

    comparisonLabel: `${name} Inflation`,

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
        title: "Latest Price Movement",

        description:
          `Annual inflation in ${series} reached ${percent(current)} in November 2026, compared with ${percent(previous)} in October. This represents a change of ${pp(difference)}.`,
      },
      {
        title: "Comparison with Headline Inflation",

        description:
          `The item recorded annual inflation of ${percent(current)} against national headline inflation of ${percent(HEADLINE)}, a difference of ${pp(gap)}. Its weight in the national CPI basket is ${percent(weight)}.`,
      },
      {
        title: "Impact on Consumer Spending",

        description: impact,
      },
    ],

    source: {
      name: `IndiaInflation — ${series}`,

      publisher:
        "MoSPI item-level CPI data via IndiaInflation",

      published:
        "14 December 2026 (MoSPI release)",

      url:
        `https://indiainflation.com/cpi/item/${slug}`,

      officialUrl:
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349348&lang=1&reg=6",
    },
  };
}

export const electronicsAnalytics = {

  smartphones: createElectronicsAnalytics({
    name: "Smartphones",
    series: "mobile handsets",
    slug: "mobile-handset",

    trend: [1.22, 2.27, 3.49, 5.83, 8.66, 9.83],

    index: 106.64,
    rural: 9.61,
    urban: 10.13,
    weight: 0.56,

    impact:
      "Higher mobile handset prices can increase technology-related expenses for students, professionals and households. The CPI series covers mobile handsets generally, rather than smartphones alone. Actual prices vary by brand, specifications and discounts.",
  }),

  "laptops-and-computers": createElectronicsAnalytics({
    name: "Laptops & Computers",

    series:
      "PCs, laptops, tablets, peripherals and software",

    slug:
      "pc-laptop-tablet-and-other-peripherals-incl-software",

    trend: [2.21, 3.02, 4.48, 6.46, 8.61, 9.37],

    index: 108.33,
    rural: 12.54,
    urban: 8.53,
    weight: 0.04,

    impact:
      "Rising computer equipment prices may increase technology expenditure for students, educational institutions and businesses. The published CPI item also includes tablets, peripherals and software.",
  }),

  televisions: createElectronicsAnalytics({
    name: "Televisions",
    series: "televisions",
    slug: "television",

    trend: [-2.07, -1.22, -0.68, 0.76, 4.94, 6.01],

    index: 101.26,
    rural: 6.97,
    urban: 4.91,
    weight: 0.11,

    impact:
      "Television inflation moved from negative to positive during the selected period. Rising prices may increase household entertainment expenditure, although actual retail prices depend on screen size, technology and promotional offers.",
  }),

  refrigerators: createElectronicsAnalytics({
    name: "Refrigerators",
    series: "refrigerators and freezers",
    slug: "refrigeratorfreezers",

    trend: [0.08, 0.74, 1.08, 2.05, 4.55, 5.20],

    index: 104.45,
    rural: 6.01,
    urban: 4.42,
    weight: 0.08,

    impact:
      "Increasing refrigerator and freezer prices can raise the cost of essential household appliances. Actual purchase costs differ according to storage capacity, features and energy efficiency.",
  }),

  "washing-machines": createElectronicsAnalytics({
    name: "Washing Machines",
    series: "washing machines",
    slug: "washing-machine",

    trend: [-0.57, -0.07, 0.65, 1.57, 4.12, 4.69],

    index: 103.62,
    rural: 6.80,
    urban: 3.50,
    weight: 0.05,

    impact:
      "Washing machine prices transitioned from annual deflation to inflation during the selected period. This can increase appliance replacement and household setup costs.",
  }),

};