import {
  monthlyInflationData,
  inflationDataSource,
} from "./inflationData";

export const monthlyCpiData = monthlyInflationData.map(
  ({ month, cpi }) => ({
    month,
    cpi,
  })
);

export const cpiDataSource = {
  ...inflationDataSource,
  label: "Official Consumer Price Index (2024 = 100)",
};