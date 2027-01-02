"use client";

import { useSyncExternalStore } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CHANNEL_PIE_DATA,
  REVENUE_BAR_DATA,
  USER_GROWTH_LINE_DATA,
} from "@/data/dashboard-mock";

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const TOOLTIP_STYLE = {
  backgroundColor: "var(--popover)",
  borderColor: "var(--border)",
  color: "var(--popover-foreground)",
  borderRadius: "0.75rem",
  fontSize: "0.75rem",
  boxShadow: "0 8px 24px -6px rgb(0 0 0 / 0.18)",
} as const;

export function ChartsSection() {
  const isClient = useIsClient();

  return (
    <section
      aria-label="Dashboard charts"
      className="grid grid-cols-1 gap-4 lg:grid-cols-12"
    >
      {/* Bar Chart: Revenue vs Target */}
      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle>Revenue Overview</CardTitle>
          <CardDescription>
            Monthly revenue compared against target (USD)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isClient ? (
            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={REVENUE_BAR_DATA}
                  margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="var(--border)"
                  />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                    tickFormatter={(value: number) => `$${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    cursor={{ fill: "var(--muted)", opacity: 0.4 }}
                    formatter={(value) => [
                      `$${Number(value ?? 0).toLocaleString()}`,
                      undefined,
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                  <Bar
                    dataKey="revenue"
                    name="Revenue"
                    fill="var(--chart-1)"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="target"
                    name="Target"
                    fill="var(--chart-2)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <Skeleton className="h-[290px] w-full rounded-xl" />
          )}
        </CardContent>
      </Card>

      {/* Pie Chart: Revenue by Plan */}
      <Card className="lg:col-span-5">
        <CardHeader>
          <CardTitle>Revenue by Plan</CardTitle>
          <CardDescription>Share of active subscriptions</CardDescription>
        </CardHeader>
        <CardContent>
          {isClient ? (
            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CHANNEL_PIE_DATA}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="48%"
                    innerRadius={62}
                    outerRadius={95}
                    paddingAngle={4}
                    strokeWidth={0}
                  >
                    {CHANNEL_PIE_DATA.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    formatter={(value) => [`${Number(value ?? 0)}%`, "Share"]}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <Skeleton className="h-[290px] w-full rounded-xl" />
          )}
        </CardContent>
      </Card>

      {/* Line Chart: User Growth */}
      <Card className="lg:col-span-12">
        <CardHeader>
          <CardTitle>User Growth</CardTitle>
          <CardDescription>
            Active users and new signups over the last 6 months
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isClient ? (
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={USER_GROWTH_LINE_DATA}
                  margin={{ top: 8, right: 16, left: -12, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="var(--border)"
                  />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                  <Line
                    type="monotone"
                    dataKey="activeUsers"
                    name="Active Users"
                    stroke="var(--chart-1)"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "var(--chart-1)" }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="newUsers"
                    name="New Signups"
                    stroke="var(--chart-3)"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "var(--chart-3)" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <Skeleton className="h-[280px] w-full rounded-xl" />
          )}
        </CardContent>
      </Card>
    </section>
  );
}
