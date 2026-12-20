# Xflate Labs

## 🔗 Live Demo
[View Project](https://xflate-labs.vercel.app/)

Inflation, Deflation & Everyday Price Impact Analyzer

Xflate Labs is a web-based economic data analytics platform developed as a CSBS Mini Project for the academic year 2026–27. The platform focuses on analysing inflation, deflation, consumer price movements, and the impact of changing economic conditions on everyday goods and services. By integrating officially published economic statistics from the Ministry of Statistics and Programme Implementation (MoSPI), the Reserve Bank of India (RBI), and other relevant economic data sources, Xflate Labs simplifies complex economic information through a centralized, structured, and accessible interface.

The platform features an interactive dashboard with 3D visualization, comprehensive inflation analysis, historical Consumer Price Index (CPI) trends, RBI Repo Rate tracking, CPI basket distribution, interactive charts, period-based filtering, and economic insights. It includes five major spending categories—Food & Beverages, Fuel & Energy, Electronics, Property & Housing, and Personal Expenses—covering 25 dedicated subcategory analytics pages. Each analytical section presents relevant economic indicators, price comparisons, statistical visualizations, and source references, enabling users to better understand price fluctuations, purchasing power, and changes in the cost of living.

Xflate Labs is built using React.js, Vite, JavaScript, CSS, React Router, Chart.js, Three.js, and Lucide React, with version control managed through Git and GitHub and deployment on Vercel. Its modular, component-based architecture organizes the application into reusable UI components, dedicated analytical pages, structured economic datasets, interactive visualization components, and responsive styling resources. The platform integrates dated economic datasets with transparent source attribution and reporting-period information, providing a maintainable, scalable, and accessible foundation for understanding inflation, economic trends, and everyday price movements.

## Project Structure

```
xflate-labs/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── inflation/
│   │   │   ├── CategoryComparison.jsx
│   │   │   ├── InflationTrend.jsx
│   │   │   └── MetricCard.jsx
│   │   ├── layout/
│   │   └── visuals/
│   │
│   ├── data/
│   │   ├── categoryData.js
│   │   ├── cpiData.js
│   │   ├── electronicsAnalytics.js
│   │   ├── fuelAnalytics.js
│   │   ├── inflationData.js
│   │   ├── personalExpensesAnalytics.js
│   │   ├── propertyAnalytics.js
│   │   └── subcategoryAnalytics.js
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Categories.jsx
│   │   ├── CategoryDetails.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Inflation.jsx
│   │   └── SubcategoryDetails.jsx
│   │
│   ├── styles/
│   │   ├── Categories.css
│   │   ├── Dashboard.css
│   │   └── Inflation.css
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── vercel.json
└── README.md
```