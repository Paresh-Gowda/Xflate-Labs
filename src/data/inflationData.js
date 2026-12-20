// Official MoSPI CPI data (2024 = 100)
// Source: November 2026 CPI release, Annexure IV

export const monthlyInflationData = [
  { month: "Jan", rate: 2.74, cpi: 104.45 },
  { month: "Feb", rate: 3.21, cpi: 104.57 },
  { month: "Mar", rate: 3.40, cpi: 104.84 },
  { month: "Apr", rate: 3.48, cpi: 105.12 },
  { month: "May", rate: 3.93, cpi: 105.91 },
  { month: "Jun", rate: 4.38, cpi: 107.00 },
  { month: "Jul", rate: 4.45, cpi: 107.95 },
  { month: "Aug", rate: 4.83, cpi: 108.74 },
  { month: "Sep", rate: 5.54, cpi: 109.49 },
  { month: "Oct", rate: 6.09, cpi: 110.06 },
  { month: "Nov", rate: 6.17, cpi: 110.43 },
];

// Official CPI division rates and basket weights
// November 2026 — Annexure I

export const inflationCategoryData = [
  {
    name: "Food & Beverages",
    fullName: "Food and beverages",
    rate: 8.64,
    share: 36.75,
  },
  {
    name: "Tobacco & Related",
    fullName: "Paan, tobacco and intoxicants",
    rate: 5.15,
    share: 2.99,
  },
  {
    name: "Clothing & Footwear",
    fullName: "Clothing and footwear",
    rate: 5.70,
    share: 6.38,
  },
  {
    name: "Housing & Utilities",
    fullName: "Housing, water, electricity, gas and other fuels",
    rate: 3.22,
    share: 17.66,
  },
  {
    name: "Household Goods",
    fullName:
      "Furnishings, household equipment and routine household maintenance",
    rate: 4.60,
    share: 4.47,
  },
  {
    name: "Healthcare",
    fullName: "Health",
    rate: 2.47,
    share: 6.10,
  },
  {
    name: "Transportation",
    fullName: "Transport",
    rate: 5.98,
    share: 8.80,
  },
  {
    name: "Communication",
    fullName: "Information and communication",
    rate: 3.42,
    share: 3.61,
  },
  {
    name: "Recreation",
    fullName: "Recreation, sport and culture",
    rate: 2.98,
    share: 1.52,
  },
  {
    name: "Education",
    fullName: "Education services",
    rate: 3.86,
    share: 3.33,
  },
  {
    name: "Restaurants & Hotels",
    fullName: "Restaurants and accommodation services",
    rate: 10.73,
    share: 3.35,
  },
  {
    name: "Personal & Misc.",
    fullName:
      "Personal care, social protection and miscellaneous goods and services",
    rate: 6.87,
    share: 5.04,
  },
];

export const inflationPeriodOptions = [
  { label: "3M", value: 3 },
  { label: "6M", value: 6 },
  { label: "9M", value: 9 },
  { label: "YTD", value: monthlyInflationData.length },
];

export const economicIndicators = {
  year: 2026,
  period: "November 2026",
  foodInflation: 9.04,
  previousFoodInflation: 8.94,
  ruralInflation: 6.74,
  urbanInflation: 5.46,
  repoRate: 6.00,
  previousRepoRate: 5.50,
  repoDate: "4 December 2026",
};

export const inflationDataSource = {
  label: "Official CPI · November 2026 (Provisional)",
  isOfficial: true,
  baseYear: 2024,
  published: "14 December 2026",
  publisher: "MoSPI, Government of India",
  url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349348&lang=1&reg=6",
  repoUrl: "https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64116",
};