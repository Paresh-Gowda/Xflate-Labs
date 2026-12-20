const metric = (
  label,
  value,
  change,
  note,
  type = "neutral"
) => ({
  label,
  value,
  change,
  note,
  type,
});

const insight = (title, description) => ({
  title,
  description,
});

const percent = (value) => `${value.toFixed(2)}%`;

const row = (name, firstValue, secondValue) => ({
  name,
  firstValue,
  secondValue,
});

const makeChart = (
  title,
  description,
  values,
  footnote
) => ({
  title,
  description,
  unit: "%",
  footnote,

  data: values.map(([name, value]) => ({
    name,
    value,
  })),
});

const residentialCities = [
  ["Bengaluru", 23.4],
  ["Chennai", 13.4],
  ["Kolkata", 12.7],
  ["Mumbai", 9.1],
  ["Ahmedabad", 9.1],
  ["Pune", 7.8],
  ["Hyderabad", 6.4],
  ["Delhi", 1.7],
];

const commercialCities = [
  ["Hyderabad", 8.9, 0.1],
  ["Delhi NCR", 5.9, 1.4],
  ["Kolkata", 4.7, 1.4],
  ["Bengaluru", 4.2, 0.3],
  ["Chennai", 3.8, 0.5],
  ["Mumbai", 2.8, 0.6],
  ["Pune", 0.9, 0.3],
];

const materials = [
  ["Mild Steel Bars & Rods", 17.02, 16.92],
  ["Ordinary Portland Cement", 3.26, 3.26],
  ["Plain Bricks", 2.36, 2.26],
  ["Ceramic Tiles", 5.43, 5.91],
];

const property = (data) => ({
  category: "Property & Housing",
  region: "India",
  unit: "Percentage change (%)",
  ...data,
});

export const propertyAnalytics = {

  // ========================================
  // 01. RESIDENTIAL PROPERTY
  // ========================================

  "residential-property": property({
    name: "Residential Property",
    period: "July – September 2026",
    status: "Published",
    dataType: "NHB Residential Housing Price Index",

    description:
      "Explore residential property price appreciation across major Indian cities using NHB RESIDEX data.",

    metrics: [
      metric(
        "Housing Price Growth",
        "9.60%",
        "Year-on-year",
        "50-city composite HPI",
        "positive"
      ),

      metric(
        "Quarterly Growth",
        "3.10%",
        "Quarter-on-quarter",
        "July – September 2026",
        "positive"
      ),

      metric(
        "Cities Recording Growth",
        "48 / 50",
        "NHB RESIDEX",
        "Cities with price appreciation"
      ),

      metric(
        "Bengaluru Growth",
        "23.40%",
        "Year-on-year",
        "Residential housing price growth",
        "positive"
      ),
    ],

    chart: makeChart(
      "Residential Property Price Growth",
      "Annual housing price appreciation across eight major cities.",
      residentialCities,
      "NHB valuation-based Housing Price Index. Actual property prices vary by locality and property characteristics."
    ),

    comparisonTitle: "City-wise Housing Comparison",
    comparisonDescription:
      "Compare individual city growth with the 50-city composite index.",

    comparisonFirstLabel: "City",
    comparisonLabel: "Annual Growth",
    comparisonSecondLabel: "50-City Benchmark",

    comparison: residentialCities.map(
      ([city, value]) =>
        row(city, percent(value), "9.60%")
    ),

    insights: [
      insight(
        "Residential prices continue to rise",
        "The NHB 50-city composite housing price index increased by 9.60% compared with the corresponding quarter of the previous year."
      ),

      insight(
        "Bengaluru records strong growth",
        "Bengaluru recorded annual housing price appreciation of 23.40%, substantially above the 50-city composite rate."
      ),

      insight(
        "Regional differences",
        "Housing price movements vary significantly across cities due to local demand, available supply, infrastructure and location-specific conditions."
      ),
    ],

    source: {
      name: "National Housing Bank — NHB RESIDEX",
      publisher: "National Housing Bank",
      published: "December 2026",
      url: "https://residex.nhbonline.org.in/DataUploadFormats/PressRelease_English/Press%20Release%20July-September%202026.pdf",
    },
  }),

  // ========================================
  // 02. COMMERCIAL PROPERTY
  // ========================================

  "commercial-property": property({
    name: "Commercial Property",
    period: "Q3 2026",
    status: "Reported",
    dataType: "JLL Grade A Office Market Research",

    description:
      "Analyse commercial office rental growth, leasing activity and vacancy across India's major office markets.",

    metrics: [
      metric(
        "Gross Office Leasing",
        "23.17M",
        "Square feet",
        "Q3 2026"
      ),

      metric(
        "Annual Leasing Growth",
        "35.90%",
        "Year-on-year",
        "Gross leasing activity",
        "positive"
      ),

      metric(
        "Office Vacancy",
        "14.80%",
        "Seven-city market",
        "Grade A office vacancy"
      ),

      metric(
        "Hyderabad Rental Growth",
        "8.90%",
        "Year-on-year",
        "Highest among tracked cities",
        "positive"
      ),
    ],

    chart: makeChart(
      "Commercial Office Rental Growth",
      "Year-on-year office rental growth across seven major cities.",
      commercialCities.map(
        ([city, yoy]) => [city, yoy]
      ),
      "These figures represent office rental growth, not commercial property sale-price inflation."
    ),

    comparisonTitle: "Office Rental Comparison",
    comparisonDescription:
      "Compare annual and quarterly rental movements.",

    comparisonFirstLabel: "City",
    comparisonLabel: "YoY Growth",
    comparisonSecondLabel: "QoQ Growth",

    comparison: commercialCities.map(
      ([city, yoy, qoq]) =>
        row(city, percent(yoy), percent(qoq))
    ),

    insights: [
      insight(
        "Strong commercial leasing activity",
        "Gross office leasing reached 23.17 million square feet during Q3 2026."
      ),

      insight(
        "Hyderabad leads annual rental growth",
        "Hyderabad recorded rental growth of 8.90%, followed by Delhi NCR at 5.90%."
      ),

      insight(
        "Impact on businesses",
        "Higher commercial rental costs may increase operating expenses for businesses, particularly those expanding their office footprints."
      ),
    ],

    source: {
      name: "JLL — India Office Market Dynamics",
      publisher: "JLL Research",
      published: "8 December 2026",
      url: "https://www.jll.com/en-in/insights/market-dynamics/india-office",
    },
  }),

  // ========================================
  // 03. LAND & PLOTS
  // ========================================

  "land-and-plots": property({
    name: "Land & Plots",
    period: "January – September 2026",
    status: "Reported",
    dataType: "Land Transaction Activity",

    description:
      "Understand land acquisition activity, transaction volumes and developer activity across India's real estate market.",

    metrics: [
      metric(
        "Land Transacted",
        "1,445 acres",
        "Jan – Sep 2026",
        "Reported transaction area"
      ),

      metric(
        "Land Deals",
        "76",
        "Previous year: 99",
        "Reported transactions"
      ),

      metric(
        "Transaction Area Growth",
        "-56.11%",
        "Year-on-year",
        "Change in acreage transacted",
        "negative"
      ),

      metric(
        "Joint Development Deals",
        "25.00%",
        "19 of 76 deals",
        "Share of transactions"
      ),
    ],

    chart: makeChart(
      "Land Transaction Activity",
      "Annual changes in land acquisition activity.",

      [
        ["Number of Deals", -23.23],
        ["Land Area Transacted", -56.11],
      ],

      "These percentages measure changes in transaction activity, not changes in land or plot prices."
    ),

    comparisonTitle: "Land Market Comparison",
    comparisonDescription:
      "Compare reported land transactions during the first nine months of 2025 and 2026.",

    comparisonFirstLabel: "Market Indicator",
    comparisonLabel: "Jan – Sep 2025",
    comparisonSecondLabel: "Jan – Sep 2026",

    comparison: [
      row(
        "Number of Deals",
        "99",
        "76"
      ),

      row(
        "Land Area",
        "3,292 acres",
        "1,445 acres"
      ),
    ],

    insights: [
      insight(
        "Land acquisition activity moderated",
        "Developers recorded fewer land transactions and acquired substantially less acreage than during the corresponding period of 2025."
      ),

      insight(
        "Joint development agreements",
        "Approximately one-quarter of reported deals involved joint development agreements with landowners."
      ),

      insight(
        "Land price interpretation",
        "A reduction in transaction activity does not necessarily indicate falling land prices. Plot values vary by location, zoning, infrastructure and development potential."
      ),
    ],

    source: {
      name: "ANAROCK — Land Acquisition Research",
      publisher: "ANAROCK Research, reported by PTI",
      published: "11 November 2026",
      url: "https://economictimes.indiatimes.com/markets/digital-real-estate/realty-news/realty-firms-land-acquisition-falls-56-to-1445-acres-in-jan-sep-anarock/articleshow/135736891.cms",
    },
  }),

  // ========================================
  // 04. HOUSE RENTALS
  // ========================================

  "house-rentals": property({
    name: "House Rentals",
    period: "November 2026",
    status: "Provisional",
    dataType: "MoSPI Consumer Price Index",

    description:
      "Track residential rental inflation and its impact on household accommodation expenses.",

    metrics: [
      metric(
        "National Rental Inflation",
        "2.51%",
        "+0.15 pp",
        "Change from October",
        "positive"
      ),

      metric(
        "Rental CPI Index",
        "104.60",
        "2024 = 100",
        "House rent index"
      ),

      metric(
        "Rural Rental Inflation",
        "2.91%",
        "November 2026",
        "Year-on-year",
        "positive"
      ),

      metric(
        "Urban Rental Inflation",
        "2.40%",
        "November 2026",
        "Year-on-year",
        "positive"
      ),
    ],

    chart: makeChart(
      "House Rental Inflation Trend",
      "Monthly year-on-year rental inflation.",

      [
        ["Jun 2026", 2.00],
        ["Jul 2026", 2.11],
        ["Aug 2026", 2.27],
        ["Sep 2026", 2.37],
        ["Oct 2026", 2.36],
        ["Nov 2026", 2.51],
      ],

      "CPI measures changes in rental prices, not the actual monthly rent paid by individual tenants."
    ),

    comparisonTitle: "Rental Inflation Comparison",

    comparisonDescription:
      "Compare rental inflation with headline CPI inflation.",

    comparisonFirstLabel: "Period",
    comparisonLabel: "Rental Inflation",
    comparisonSecondLabel: "Headline CPI",

    comparison: [
      row("October 2026", "2.36%", "6.09%"),
      row("November 2026", "2.51%", "6.17%"),
    ],

    insights: [
      insight(
        "Rental inflation increased",
        "House rent inflation increased from 2.36% in October to 2.51% in November 2026."
      ),

      insight(
        "Below headline inflation",
        "Rental inflation remained below the national headline CPI rate of 6.17%."
      ),

      insight(
        "Household expenditure impact",
        "Housing rent represents 10.88% of the national CPI basket, making it an important component of household living expenses."
      ),
    ],

    source: {
      name: "IndiaInflation — House Rent CPI",
      publisher: "MoSPI CPI data via IndiaInflation",
      published: "14 December 2026 (MoSPI release)",
      url: "https://indiainflation.com/cpi/item/house-rent",
    },
  }),

  // ========================================
  // 05. CONSTRUCTION MATERIALS
  // ========================================

  "construction-materials": property({
    name: "Construction Materials",
    period: "November 2026",
    status: "Provisional",
    dataType: "Wholesale Price Index (2022-23 = 100)",

    description:
      "Analyse wholesale price inflation across major construction materials and understand changes in building input costs.",

    metrics: [
      metric(
        "Mild Steel Bars & Rods",
        "16.92%",
        "-0.10 pp",
        "Annual wholesale inflation",
        "positive"
      ),

      metric(
        "Portland Cement",
        "3.26%",
        "Unchanged",
        "Annual wholesale inflation",
        "positive"
      ),

      metric(
        "Plain Bricks",
        "2.26%",
        "-0.10 pp",
        "Annual wholesale inflation",
        "positive"
      ),

      metric(
        "Ceramic Tiles",
        "5.91%",
        "+0.48 pp",
        "Annual wholesale inflation",
        "positive"
      ),
    ],

    chart: makeChart(
      "Construction Material Inflation",
      "Compare annual wholesale price changes across selected materials.",

      materials.map(
        ([name, october, november]) =>
          [name, november]
      ),

      "WPI measures wholesale price changes. It does not represent retail prices or the total cost of constructing a building."
    ),

    comparisonTitle: "Material Price Comparison",
    comparisonDescription:
      "Compare October and November wholesale inflation rates.",

    comparisonFirstLabel: "Material",
    comparisonLabel: "October 2026",
    comparisonSecondLabel: "November 2026",

    comparison: materials.map(
      ([name, october, november]) =>
        row(
          name,
          percent(october),
          percent(november)
        )
    ),

    insights: [
      insight(
        "Steel prices show elevated inflation",
        "Mild steel bars and rods recorded annual wholesale inflation of 16.92%, the largest increase among the four selected materials."
      ),

      insight(
        "Cement inflation remains unchanged",
        "Ordinary Portland Cement recorded annual wholesale inflation of 3.26% in both October and November."
      ),

      insight(
        "Construction cost implications",
        "Rising material prices can increase building project costs, although final construction costs also depend on labour, logistics, land and project specifications."
      ),
    ],

    source: {
      name: "Office of the Economic Adviser — WPI",
      publisher: "DPIIT, Ministry of Commerce & Industry",
      published: "14 December 2026",
      url: "https://indiainflation.com/wpi/item",
      officialUrl:
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349238&lang=1&reg=48",
    },
  }),

};