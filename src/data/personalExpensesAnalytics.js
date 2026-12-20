const source = {
  name: "MoSPI — Consumer Price Index (November 2026)",
  publisher: "Government of India",
  published: "14 December 2026",
  url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349348&lang=1&reg=6",
  officialUrl:
    "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2335416&lang=1&reg=1",
};

const percent = (value) => `${value.toFixed(2)}%`;

function createAnalytics({
  name,
  description,
  inflation,
  previous,
  rural,
  urban,
  index,
  chartTitle,
  chartData,
  insights,
}) {
  const change = inflation - previous;

  return {
    name,
    category: "Personal Expenses",
    region: "India",
    period: "November 2026",
    status: "Provisional",
    dataType: "Consumer Price Index (CPI)",
    unit: "Year-on-year inflation (%)",

    description,

    metrics: [
      {
        label: `${name} Inflation`,
        value: percent(inflation),
        change: `${change >= 0 ? "+" : ""}${change.toFixed(2)} pp`,
        note: "Compared with October 2026 initial release",
        type: change >= 0 ? "positive" : "negative",
      },
      {
        label: "Rural Inflation",
        value: percent(rural),
        change: "November 2026",
        note: "Rural households",
        type: "neutral",
      },
      {
        label: "Urban Inflation",
        value: percent(urban),
        change: "November 2026",
        note: "Urban households",
        type: "neutral",
      },
      {
        label: "Consumer Price Index",
        value: index.toFixed(2),
        change: "Base year 2024",
        note: "2024 = 100",
        type: "neutral",
      },
    ],

    chart: {
      title: chartTitle,
      description:
        "Year-on-year price inflation across selected indicators in November 2026.",
      unit: "%",
      footnote:
        "Based on November 2026 provisional CPI statistics. Negative values represent year-on-year deflation.",
      data: chartData.map(([name, value]) => ({
        name,
        value,
      })),
    },

    comparisonTitle: "Monthly Inflation Comparison",

    comparisonDescription:
      "October and November 2026 inflation rates as initially published by MoSPI.",

    comparisonFirstLabel: "Period",
    comparisonLabel: `${name} Inflation`,
    comparisonSecondLabel: "Headline CPI",

    comparison: [
      {
        name: "October 2026",
        firstValue: percent(previous),
        secondValue: "6.09%",
        itemInflation: previous,
        headlineCpi: 6.09,
      },
      {
        name: "November 2026",
        firstValue: percent(inflation),
        secondValue: "6.17%",
        itemInflation: inflation,
        headlineCpi: 6.17,
      },
    ],

    insights: [
      ...insights.map(([title, description]) => ({
        title,
        description,
      })),
      {
        title: "Comparison with national inflation",
        description: `${name} inflation stood at ${percent(
          inflation
        )}, compared with India's headline inflation of 6.17% in November 2026.`,
      },
    ],

    source,
  };
}

export const personalExpensesAnalytics = {
  healthcare: createAnalytics({
    name: "Healthcare",

    description:
      "Explore changes in healthcare expenses, medicines, hospital treatment and medical services across India.",

    inflation: 2.47,
    previous: 2.05,
    rural: 2.39,
    urban: 2.59,
    index: 106.18,

    chartTitle: "Healthcare Price Inflation",

    chartData: [
      ["Outpatient Care", 2.55],
      ["Medicines & Health Products", 2.53],
      ["Inpatient Care", 2.41],
      ["Other Health Services", 2.02],
    ],

    insights: [
      [
        "Healthcare inflation accelerated",
        "Healthcare inflation increased from 2.05% in October to 2.47% in November 2026.",
      ],
      [
        "Medical expenses",
        "Medicines and health products recorded inflation of 2.53%, while outpatient care recorded 2.55%.",
      ],
      [
        "Urban and rural differences",
        "Urban healthcare inflation was 0.20 percentage points higher than rural healthcare inflation.",
      ],
    ],
  }),

  education: createAnalytics({
    name: "Education",

    description:
      "Analyse education-related inflation across primary education, secondary education, higher education and other educational services.",

    inflation: 3.86,
    previous: 4.02,
    rural: 3.20,
    urban: 4.28,
    index: 109.27,

    chartTitle: "Education Services Inflation",

    chartData: [
      ["Primary & Early Childhood Education", 4.99],
      ["Secondary Education", 4.44],
      ["Higher Education", 2.04],
      ["Other Education Services", 1.85],
    ],

    insights: [
      [
        "Education inflation moderated",
        "Education inflation declined from 4.02% in October to 3.86% in November 2026. Prices were still higher than a year earlier.",
      ],
      [
        "Primary education cost pressures",
        "Primary and early childhood education recorded the highest inflation among the listed education groups at 4.99%.",
      ],
      [
        "Higher urban inflation",
        "Urban education inflation exceeded rural education inflation by 1.08 percentage points.",
      ],
    ],
  }),

  "clothing-and-footwear": createAnalytics({
    name: "Clothing & Footwear",

    description:
      "Track changes in consumer prices across clothing, garments, footwear and related products.",

    inflation: 5.70,
    previous: 4.96,
    rural: 6.41,
    urban: 4.52,
    index: 111.57,

    chartTitle: "Clothing & Footwear Price Inflation",

    chartData: [
      ["Clothing", 5.86],
      ["Footwear", 4.60],
      ["Rural Inflation", 6.41],
      ["Urban Inflation", 4.52],
    ],

    insights: [
      [
        "Inflation accelerated",
        "Clothing and footwear inflation increased by 0.74 percentage points compared with October 2026.",
      ],
      [
        "Clothing prices",
        "Clothing recorded inflation of 5.86%, exceeding footwear inflation of 4.60%.",
      ],
      [
        "Higher rural price inflation",
        "Rural inflation exceeded urban inflation by 1.89 percentage points.",
      ],
    ],
  }),

  "personal-care": createAnalytics({
    name: "Personal Care",

    description:
      "Understand price changes in personal hygiene products, beauty products and grooming services using the official personal care CPI group.",

    inflation: 2.75,
    previous: 2.52,
    rural: 2.82,
    urban: 2.66,
    index: 107.39,

    chartTitle: "Personal Care Inflation Comparison",

    chartData: [
      ["All India Personal Care", 2.75],
      ["Rural Personal Care", 2.82],
      ["Urban Personal Care", 2.66],
      ["National Headline CPI", 6.17],
    ],

    insights: [
      [
        "Moderate increase in inflation",
        "Personal care inflation increased from 2.52% in October to 2.75% in November 2026.",
      ],
      [
        "Rural and urban price trends",
        "Rural personal care inflation was slightly higher than urban inflation.",
      ],
      [
        "Dedicated personal care indicator",
        "This analysis uses CPI group 13.1 for personal care, rather than the broader miscellaneous goods and services division.",
      ],
    ],
  }),

  transportation: createAnalytics({
    name: "Transportation",

    description:
      "Monitor transportation expenses across vehicle purchases, vehicle running costs, passenger travel and goods transportation.",

    inflation: 5.98,
    previous: 5.84,
    rural: 6.12,
    urban: 5.82,
    index: 106.55,

    chartTitle: "Transportation Price Inflation",

    chartData: [
      ["Personal Vehicle Running Costs", 7.58],
      ["Goods Transportation", 7.25],
      ["Passenger Transport", 4.28],
      ["Vehicle Purchases", 2.91],
    ],

    insights: [
      [
        "Transportation inflation increased",
        "Transportation inflation rose from 5.84% in October to 5.98% in November 2026.",
      ],
      [
        "Vehicle operating costs",
        "Personal vehicle operating costs recorded inflation of 7.58%, the highest among the listed transportation groups.",
      ],
      [
        "Regional differences",
        "Rural transportation inflation exceeded urban transportation inflation by 0.30 percentage points.",
      ],
    ],
  }),
};