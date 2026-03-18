import type { EngagementPoint, HistoryItem } from "./types";

export const engagementData: EngagementPoint[] = [
  { month: "JAN", value: 2200 },
  { month: "FEB", value: 4100 },
  { month: "MAR", value: 3200 },
  { month: "APR", value: 5000, highlighted: true },
  { month: "MAY", value: 3900 },
  { month: "JUN", value: 4500 },
];

export const balanceData = [24, 23, 31, 25, 22, 29, 27, 21, 26, 25, 30];

export const historyRows: HistoryItem[] = [
  {
    logo: "/foto_dribbble.jpg",
    name: "Dribbble Design",
    delta: "+18.67%",
    date: "16 Jun 2025",
    time: "10:30 PM",
    status: "Successful",
    amount: "89, 345. 23 USD",
  },
  {
    logo: "/foto_google.jpg",
    name: "Google Pay",
    delta: "+9.34%",
    date: "15 Jun 2025",
    time: "11:45 PM",
    status: "Successful",
    amount: "12. 345. 89 USD",
  },
  {
    logo: "/foto_amazon.jpg",
    name: "Amazon Shopping",
    delta: "+12.23%",
    date: "14 Jun 2025",
    time: "10:15 PM",
    status: "Successful",
    amount: "32. 123. 67 USD",
  },
];
