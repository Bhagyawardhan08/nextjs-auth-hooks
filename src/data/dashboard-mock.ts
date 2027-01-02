export interface KpiMetric {
  id: "revenue" | "users" | "sales" | "active";
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  description: string;
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  target: number;
}

export interface UserGrowthPoint {
  month: string;
  activeUsers: number;
  newUsers: number;
}

export interface ChannelSharePoint {
  name: string;
  value: number;
  fill: string;
}

export type TransactionStatus = "Paid" | "Pending" | "Refunded";

export interface TransactionRow {
  id: string;
  customer: string;
  email: string;
  plan: "Starter" | "Pro" | "Enterprise";
  status: TransactionStatus;
  amount: number;
  date: string; // YYYY-MM-DD
}

export interface CustomerRow {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: "Starter" | "Pro" | "Enterprise";
  status: "Active" | "Trial" | "Churned";
  lifetimeValue: number;
  joined: string;
}

export const KPI_METRICS: KpiMetric[] = [
  {
    id: "revenue",
    title: "Total Revenue",
    value: "$84,230.50",
    change: "+18.4%",
    trend: "up",
    description: "vs. last 30 days",
  },
  {
    id: "users",
    title: "Total Users",
    value: "12,482",
    change: "+12.1%",
    trend: "up",
    description: "+1,346 new accounts",
  },
  {
    id: "sales",
    title: "Total Sales",
    value: "3,649",
    change: "+6.8%",
    trend: "up",
    description: "vs. 3,417 prior period",
  },
  {
    id: "active",
    title: "Active Now",
    value: "573",
    change: "-2.4%",
    trend: "down",
    description: "live sessions right now",
  },
];

export const REVENUE_BAR_DATA: RevenuePoint[] = [
  { month: "Jul", revenue: 42800, target: 40000 },
  { month: "Aug", revenue: 48600, target: 45000 },
  { month: "Sep", revenue: 51200, target: 50000 },
  { month: "Oct", revenue: 60400, target: 55000 },
  { month: "Nov", revenue: 72100, target: 65000 },
  { month: "Dec", revenue: 84230, target: 75000 },
];

export const USER_GROWTH_LINE_DATA: UserGrowthPoint[] = [
  { month: "Jul", activeUsers: 7420, newUsers: 820 },
  { month: "Aug", activeUsers: 8190, newUsers: 960 },
  { month: "Sep", activeUsers: 9040, newUsers: 1120 },
  { month: "Oct", activeUsers: 10110, newUsers: 1210 },
  { month: "Nov", activeUsers: 11136, newUsers: 1295 },
  { month: "Dec", activeUsers: 12482, newUsers: 1346 },
];

export const CHANNEL_PIE_DATA: ChannelSharePoint[] = [
  { name: "Enterprise", value: 42, fill: "var(--chart-1)" },
  { name: "Pro Plan", value: 36, fill: "var(--chart-2)" },
  { name: "Starter", value: 22, fill: "var(--chart-3)" },
];

export const RECENT_TRANSACTIONS: TransactionRow[] = [
  {
    id: "TXN-1042",
    customer: "Aarav Sharma",
    email: "aarav.sharma@novatech.io",
    plan: "Enterprise",
    status: "Paid",
    amount: 2499,
    date: "2027-01-01",
  },
  {
    id: "TXN-1041",
    customer: "Olivia Martin",
    email: "olivia.martin@northwind.co",
    plan: "Pro",
    status: "Paid",
    amount: 299,
    date: "2026-12-31",
  },
  {
    id: "TXN-1040",
    customer: "Jackson Lee",
    email: "jackson.lee@acme.dev",
    plan: "Starter",
    status: "Pending",
    amount: 79,
    date: "2026-12-30",
  },
  {
    id: "TXN-1039",
    customer: "Isabella Nguyen",
    email: "isabella@horizonlabs.ai",
    plan: "Enterprise",
    status: "Paid",
    amount: 1999,
    date: "2026-12-29",
  },
  {
    id: "TXN-1038",
    customer: "William Kim",
    email: "will.kim@cloudspire.io",
    plan: "Pro",
    status: "Paid",
    amount: 299,
    date: "2026-12-28",
  },
  {
    id: "TXN-1037",
    customer: "Sofia Davis",
    email: "sofia.davis@pixelcraft.co",
    plan: "Pro",
    status: "Refunded",
    amount: 299,
    date: "2026-12-27",
  },
  {
    id: "TXN-1036",
    customer: "Ethan Patel",
    email: "ethan.patel@vertex.app",
    plan: "Enterprise",
    status: "Paid",
    amount: 2499,
    date: "2026-12-26",
  },
  {
    id: "TXN-1035",
    customer: "Mia Robinson",
    email: "mia.robinson@lumenhq.com",
    plan: "Starter",
    status: "Paid",
    amount: 79,
    date: "2026-12-25",
  },
  {
    id: "TXN-1034",
    customer: "Liam Walker",
    email: "liam.w@cobaltware.io",
    plan: "Pro",
    status: "Pending",
    amount: 299,
    date: "2026-12-24",
  },
  {
    id: "TXN-1033",
    customer: "Charlotte Hall",
    email: "charlotte@meridian.dev",
    plan: "Enterprise",
    status: "Paid",
    amount: 1999,
    date: "2026-12-22",
  },
  {
    id: "TXN-1032",
    customer: "Noah Young",
    email: "noah.young@signalgrid.co",
    plan: "Starter",
    status: "Paid",
    amount: 79,
    date: "2026-12-20",
  },
  {
    id: "TXN-1031",
    customer: "Amelia King",
    email: "amelia.k@brightline.io",
    plan: "Pro",
    status: "Paid",
    amount: 299,
    date: "2026-12-18",
  },
  {
    id: "TXN-1030",
    customer: "Lucas Wright",
    email: "lucas@datastream.ai",
    plan: "Enterprise",
    status: "Paid",
    amount: 2499,
    date: "2026-12-15",
  },
  {
    id: "TXN-1029",
    customer: "Harper Lopez",
    email: "harper.lopez@arcstudio.co",
    plan: "Pro",
    status: "Pending",
    amount: 299,
    date: "2026-12-12",
  },
  {
    id: "TXN-1028",
    customer: "Benjamin Hill",
    email: "ben.hill@stackforge.dev",
    plan: "Starter",
    status: "Refunded",
    amount: 79,
    date: "2026-12-10",
  },
  {
    id: "TXN-1027",
    customer: "Evelyn Scott",
    email: "evelyn@aurorahealth.io",
    plan: "Enterprise",
    status: "Paid",
    amount: 1999,
    date: "2026-12-08",
  },
  {
    id: "TXN-1026",
    customer: "Daniel Green",
    email: "daniel.g@pulsemetrics.com",
    plan: "Pro",
    status: "Paid",
    amount: 299,
    date: "2026-12-05",
  },
  {
    id: "TXN-1025",
    customer: "Grace Adams",
    email: "grace@orbitcloud.io",
    plan: "Starter",
    status: "Paid",
    amount: 79,
    date: "2026-12-02",
  },
];

export const CUSTOMERS_DATA: CustomerRow[] = [
  {
    id: "CUS-001",
    name: "Aarav Sharma",
    email: "aarav.sharma@novatech.io",
    company: "NovaTech Systems",
    plan: "Enterprise",
    status: "Active",
    lifetimeValue: 18450,
    joined: "2025-03-14",
  },
  {
    id: "CUS-002",
    name: "Olivia Martin",
    email: "olivia.martin@northwind.co",
    company: "Northwind Digital",
    plan: "Pro",
    status: "Active",
    lifetimeValue: 3588,
    joined: "2025-06-02",
  },
  {
    id: "CUS-003",
    name: "Isabella Nguyen",
    email: "isabella@horizonlabs.ai",
    company: "Horizon Labs",
    plan: "Enterprise",
    status: "Active",
    lifetimeValue: 23988,
    joined: "2024-11-19",
  },
  {
    id: "CUS-004",
    name: "Jackson Lee",
    email: "jackson.lee@acme.dev",
    company: "Acme Dev",
    plan: "Starter",
    status: "Trial",
    lifetimeValue: 158,
    joined: "2026-12-10",
  },
  {
    id: "CUS-005",
    name: "William Kim",
    email: "will.kim@cloudspire.io",
    company: "CloudSpire",
    plan: "Pro",
    status: "Active",
    lifetimeValue: 5382,
    joined: "2025-01-08",
  },
  {
    id: "CUS-006",
    name: "Sofia Davis",
    email: "sofia.davis@pixelcraft.co",
    company: "PixelCraft Studio",
    plan: "Pro",
    status: "Churned",
    lifetimeValue: 1196,
    joined: "2025-08-22",
  },
  {
    id: "CUS-007",
    name: "Ethan Patel",
    email: "ethan.patel@vertex.app",
    company: "Vertex Apps",
    plan: "Enterprise",
    status: "Active",
    lifetimeValue: 14994,
    joined: "2025-05-01",
  },
  {
    id: "CUS-008",
    name: "Mia Robinson",
    email: "mia.robinson@lumenhq.com",
    company: "Lumen HQ",
    plan: "Starter",
    status: "Active",
    lifetimeValue: 948,
    joined: "2026-01-12",
  },
  {
    id: "CUS-009",
    name: "Charlotte Hall",
    email: "charlotte@meridian.dev",
    company: "Meridian Dev",
    plan: "Enterprise",
    status: "Active",
    lifetimeValue: 11994,
    joined: "2025-09-07",
  },
  {
    id: "CUS-010",
    name: "Lucas Wright",
    email: "lucas@datastream.ai",
    company: "DataStream AI",
    plan: "Enterprise",
    status: "Active",
    lifetimeValue: 19992,
    joined: "2024-10-28",
  },
];

export const ANALYTICS_CONVERSION_DATA = [
  { stage: "Visitors", count: 48200, rate: "100%" },
  { stage: "Signups", count: 12482, rate: "25.9%" },
  { stage: "Activated", count: 7890, rate: "63.2%" },
  { stage: "Paid Plans", count: 3649, rate: "46.2%" },
];
