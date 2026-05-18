export interface KPI {
  id: string;
  label: string;
  value: string;
  rawValue: number;
  delta: string;
  deltaNum: number;
  deltaDirection: "up" | "down";
  deltaGoodDirection: "up" | "down";
  vs: string;
  sparklineData: number[];
  sparklineColor: string;
  unit: string;
  status: "good" | "warning" | "critical";
}

function generateSparkline(base: number, variance: number, trend: "up" | "down" | "flat"): number[] {
  const points: number[] = [];
  let val = base * 0.8;
  for (let i = 0; i < 24; i++) {
    const noise = (Math.random() - 0.5) * variance;
    const trendFactor = trend === "up" ? (i / 24) * base * 0.3 : trend === "down" ? -(i / 24) * base * 0.15 : 0;
    val = Math.max(0, val + noise + trendFactor * 0.1);
    points.push(Math.round(val * 10) / 10);
  }
  return points;
}

export const kpis: KPI[] = [
  {
    id: "sales",
    label: "Sales Today",
    value: "$245,621",
    rawValue: 245621,
    delta: "+12.4%",
    deltaNum: 12.4,
    deltaDirection: "up",
    deltaGoodDirection: "up",
    vs: "vs yesterday",
    sparklineData: [12000, 8000, 6000, 5500, 8000, 14000, 18000, 22000, 21000, 19500, 18000, 20000, 24000, 26000, 23000, 22000, 20000, 19000, 21000, 25000, 24561, 23000, 21000, 19800],
    sparklineColor: "#F5A623",
    unit: "currency",
    status: "good",
  },
  {
    id: "labor",
    label: "Labor %",
    value: "28.6%",
    rawValue: 28.6,
    delta: "-2.1%",
    deltaNum: -2.1,
    deltaDirection: "down",
    deltaGoodDirection: "down",
    vs: "vs yesterday",
    sparklineData: [32, 31.5, 33, 30.5, 29, 28, 29.5, 31, 30, 28.5, 27, 28, 29, 28.6, 27.8, 28.2, 29, 28.6, 27.5, 28.1, 28.6, 29, 28.4, 28.6],
    sparklineColor: "#3B82F6",
    unit: "percent",
    status: "good",
  },
  {
    id: "foodcost",
    label: "Food Cost %",
    value: "29.3%",
    rawValue: 29.3,
    delta: "+1.3%",
    deltaNum: 1.3,
    deltaDirection: "up",
    deltaGoodDirection: "down",
    vs: "vs yesterday",
    sparklineData: [27, 27.5, 28, 28.5, 29, 29.2, 28.8, 29.5, 30, 29.8, 29.3, 29.1, 29.4, 29.6, 29.3, 29.0, 29.2, 29.5, 29.3, 29.1, 29.3, 29.5, 29.2, 29.3],
    sparklineColor: "#EF4444",
    unit: "percent",
    status: "warning",
  },
  {
    id: "throughput",
    label: "Throughput",
    value: "1,234",
    rawValue: 1234,
    delta: "+8.7%",
    deltaNum: 8.7,
    deltaDirection: "up",
    deltaGoodDirection: "up",
    vs: "vs yesterday",
    sparklineData: [20, 15, 12, 10, 15, 30, 55, 80, 85, 78, 72, 80, 95, 110, 100, 88, 78, 72, 80, 95, 88, 75, 60, 45],
    sparklineColor: "#3B82F6",
    unit: "count",
    status: "good",
  },
  {
    id: "drivethru",
    label: "Avg Drive-Thru Time",
    value: "2:47",
    rawValue: 167,
    delta: "+0.32",
    deltaNum: 0.32,
    deltaDirection: "up",
    deltaGoodDirection: "down",
    vs: "vs yesterday",
    sparklineData: [2.1, 2.2, 2.3, 2.0, 2.4, 2.8, 3.1, 3.0, 2.8, 2.6, 2.5, 2.7, 2.9, 3.0, 2.8, 2.7, 2.6, 2.8, 3.0, 2.9, 2.7, 2.8, 2.9, 2.47],
    sparklineColor: "#EF4444",
    unit: "time",
    status: "warning",
  },
  {
    id: "accuracy",
    label: "Order Accuracy",
    value: "96.3%",
    rawValue: 96.3,
    delta: "+1.8%",
    deltaNum: 1.8,
    deltaDirection: "up",
    deltaGoodDirection: "up",
    vs: "vs yesterday",
    sparklineData: [94, 94.5, 95, 94.2, 95.5, 96, 95.8, 96.2, 96.5, 96.1, 95.8, 96.0, 96.3, 96.5, 96.2, 95.9, 96.1, 96.4, 96.3, 96.1, 96.4, 96.2, 96.3, 96.3],
    sparklineColor: "#22C55E",
    unit: "percent",
    status: "good",
  },
];

export const salesTrend = [
  { time: "12 AM", value: 0 }, { time: "1 AM", value: 800 }, { time: "2 AM", value: 400 },
  { time: "3 AM", value: 200 }, { time: "4 AM", value: 300 }, { time: "5 AM", value: 1200 },
  { time: "6 AM", value: 4500 }, { time: "7 AM", value: 9800 }, { time: "8 AM", value: 14200 },
  { time: "9 AM", value: 18600 }, { time: "10 AM", value: 22100 }, { time: "11 AM", value: 28400 },
  { time: "12 PM", value: 35800 }, { time: "1 PM", value: 32000 }, { time: "2 PM", value: 24500 },
  { time: "3 PM", value: 19200 }, { time: "4 PM", value: 18742 }, { time: "5 PM", value: 0 },
  { time: "6 PM", value: 0 }, { time: "7 PM", value: 0 }, { time: "8 PM", value: 0 },
  { time: "9 PM", value: 0 }, { time: "10 PM", value: 0 }, { time: "11 PM", value: 0 },
];
