export type HistoryItem = {
  logo: string;
  name: string;
  delta: string;
  date: string;
  time: string;
  status: string;
  amount: string;
};

export type EngagementPoint = {
  month: string;
  value: number;
  highlighted?: boolean;
};
