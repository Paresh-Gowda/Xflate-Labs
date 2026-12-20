export const categorySnapshot = {
  period: "November 2026",
  headlineInflation: "6.17%",
  status: "Provisional",
  published: "14 December 2026",
  source: "MoSPI — Government of India",
  url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349348&lang=1&reg=6",
};

export const categories = [
  {
    id: "food",
    name: "Food & Beverages",
    value: "8.64%",
    indicator: "Food & Beverages CPI",
    status: "Provisional",
    scope:
      "Represents year-on-year inflation for the official Food and Beverages CPI division.",
    description:
      "Track price movements across everyday food products and beverages using official economic indicators.",
    icon: "shopping-basket",
    subcategories: [
      "Vegetables",
      "Fruits",
      "Dairy Products",
      "Meat & Poultry",
      "Cereals & Grains",
    ],
  },
  {
    id: "fuel",
    name: "Fuel & Energy",
    value: "4.32%",
    indicator: "Household Energy CPI",
    status: "Provisional",
    scope:
      "Represents the CPI group for electricity, gas and other household fuels. Petrol, diesel and other transport fuels are analysed separately.",
    description:
      "Explore changes in fuel prices, electricity costs and household energy expenses.",
    icon: "fuel",
    subcategories: [
      "Petrol",
      "Diesel",
      "LPG",
      "CNG",
      "Electricity",
    ],
  },
  {
    id: "electronics",
    name: "Electronics",
    value: "8.86%",
    indicator: "IT & Communication Equipment CPI",
    status: "Provisional",
    scope:
      "Represents information and communication equipment inflation. Household appliances recorded a separate CPI inflation rate of 5.58%.",
    description:
      "Analyse price movements across consumer electronics, computing devices and household appliances.",
    icon: "monitor",
    subcategories: [
      "Smartphones",
      "Laptops & Computers",
      "Televisions",
      "Refrigerators",
      "Washing Machines",
    ],
  },
  {
    id: "property",
    name: "Property & Housing",
    value: "2.51%",
    indicator: "Housing Rent CPI",
    status: "Provisional",
    scope:
      "Represents inflation in actual housing rental payments, not property purchase prices or land valuations.",
    description:
      "Explore residential property, commercial real estate, rental expenses and construction costs.",
    icon: "house",
    subcategories: [
      "Residential Property",
      "Commercial Property",
      "Land & Plots",
      "House Rentals",
      "Construction Materials",
    ],
  },
  {
    id: "personal-expenses",
    name: "Personal Expenses",
    value: "2.47–5.98%",
    indicator: "Selected CPI Rate Range",
    status: "Provisional",
    scope:
      "Represents the range of inflation rates across healthcare, education, clothing, personal care and transportation. It is not an official combined inflation rate.",
    description:
      "Understand changes in essential personal expenses and everyday household spending.",
    icon: "wallet",
    subcategories: [
      "Healthcare",
      "Education",
      "Clothing & Footwear",
      "Personal Care",
      "Transportation",
    ],
  },
];