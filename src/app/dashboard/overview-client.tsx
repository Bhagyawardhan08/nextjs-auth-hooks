"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { format, isWithinInterval, parseISO, startOfDay } from "date-fns";
import type { DateRange } from "react-day-picker";
import {
  ArrowUpDown,
  Bell,
  CheckCheck,
  CreditCard,
  Download,
  FileSpreadsheet,
  Filter,
  RefreshCw,
  ShieldAlert,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import {
  ANALYTICS_CONVERSION_DATA,
  RECENT_TRANSACTIONS,
  REVENUE_BAR_DATA,
  USER_GROWTH_LINE_DATA,
  type TransactionRow,
  type TransactionStatus,
} from "@/data/dashboard-mock";
import { downloadCsv } from "@/lib/csv";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartsSection } from "@/components/dashboard/charts-section";
import { DataTable } from "@/components/dashboard/data-table";
import { DateRangePicker } from "@/components/dashboard/date-range-picker";
import { MetricCards } from "@/components/dashboard/metric-cards";

const STATUS_BADGE_CLASSES: Record<TransactionStatus, string> = {
  Paid: "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:bg-emerald-500/20 dark:text-emerald-300",
  Pending:
    "bg-amber-500/10 text-amber-700 hover:bg-amber-500/15 dark:bg-amber-500/20 dark:text-amber-300",
  Refunded:
    "bg-rose-500/10 text-rose-700 hover:bg-rose-500/15 dark:bg-rose-500/20 dark:text-rose-300",
};

const TRANSACTION_COLUMNS: ColumnDef<TransactionRow>[] = [
  {
    accessorKey: "id",
    header: "Invoice",
    cell: ({ row }) => (
      <span className="font-mono text-xs text-muted-foreground">
        {row.getValue<string>("id")}
      </span>
    ),
  },
  {
    accessorKey: "customer",
    header: ({ column }) => (
      <Button
        variant="ghost"
        size="sm"
        className="-ml-3 h-8"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Customer
        <ArrowUpDown className="ml-1.5 size-3.5" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium">{row.original.customer}</span>
        <span className="text-xs text-muted-foreground">
          {row.original.email}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "plan",
    header: "Plan",
    cell: ({ row }) => (
      <Badge variant="outline">{row.getValue<string>("plan")}</Badge>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue<TransactionStatus>("status");
      return (
        <Badge variant="secondary" className={STATUS_BADGE_CLASSES[status]}>
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "date",
    header: ({ column }) => (
      <Button
        variant="ghost"
        size="sm"
        className="-ml-3 h-8"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Date
        <ArrowUpDown className="ml-1.5 size-3.5" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {format(parseISO(row.getValue<string>("date")), "MMM dd, yyyy")}
      </span>
    ),
  },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <div className="text-right">
        <Button
          variant="ghost"
          size="sm"
          className="-mr-3 h-8"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Amount
          <ArrowUpDown className="ml-1.5 size-3.5" />
        </Button>
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-right font-medium tabular-nums">
        ${row.getValue<number>("amount").toLocaleString()}
      </div>
    ),
  },
];

const REPORTS = [
  {
    id: "rev-q4",
    title: "Q4 Revenue Summary",
    description: "Breakdown of MRR, ARR, expansion, and churn.",
    updated: "Updated 2 hours ago",
    filename: "q4-revenue-summary.csv",
  },
  {
    id: "user-cohort",
    title: "User Retention Cohorts",
    description: "Monthly active users and signup acquisition trends.",
    updated: "Updated yesterday",
    filename: "user-retention-cohorts.csv",
  },
  {
    id: "billing-audit",
    title: "Billing & Refund Ledger",
    description: "Reconciled invoice log ready for accounting export.",
    updated: "Updated Dec 31, 2026",
    filename: "billing-ledger.csv",
  },
] as const;

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  icon: "sale" | "signup" | "security" | "report";
  unread: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "New Enterprise subscription",
    description: "Aarav Sharma upgraded NovaTech Systems to Enterprise ($2,499).",
    timestamp: "2 minutes ago",
    icon: "sale",
    unread: true,
  },
  {
    id: "notif-2",
    title: "Team member signed up",
    description: "Olivia Martin joined the workspace from Northwind Digital.",
    timestamp: "48 minutes ago",
    icon: "signup",
    unread: true,
  },
  {
    id: "notif-3",
    title: "Monthly report generated",
    description: "December revenue summary and billing ledger are ready to export.",
    timestamp: "2 hours ago",
    icon: "report",
    unread: true,
  },
  {
    id: "notif-4",
    title: "New session detected",
    description: "Authenticated sign-in persisted securely to local storage.",
    timestamp: "Yesterday at 4:15 PM",
    icon: "security",
    unread: false,
  },
];

function NotificationIcon({ kind }: { kind: NotificationItem["icon"] }) {
  switch (kind) {
    case "sale":
      return <CreditCard className="size-4 text-emerald-600 dark:text-emerald-400" />;
    case "signup":
      return <UserPlus className="size-4 text-indigo-600 dark:text-indigo-400" />;
    case "security":
      return <ShieldAlert className="size-4 text-amber-600 dark:text-amber-400" />;
    case "report":
    default:
      return <Bell className="size-4 text-violet-600 dark:text-violet-400" />;
  }
}

export default function DashboardOverview() {
  const { user } = useAuth();
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 11, 1),
    to: new Date(2027, 0, 2),
  });
  const [paidOnly, setPaidOnly] = React.useState(false);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [notifications, setNotifications] = React.useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const refreshTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  React.useEffect(() => {
    return () => {
      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current);
      }
    };
  }, []);

  const filteredTransactions = React.useMemo(() => {
    return RECENT_TRANSACTIONS.filter((tx) => {
      if (paidOnly && tx.status !== "Paid") return false;
      if (dateRange?.from && dateRange?.to) {
        const txDate = startOfDay(parseISO(tx.date));
        return isWithinInterval(txDate, {
          start: startOfDay(dateRange.from),
          end: startOfDay(dateRange.to),
        });
      }
      return true;
    });
  }, [dateRange, paidOnly]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleDownloadTransactions = () => {
    downloadCsv(
      "dashboard-transactions.csv",
      ["Invoice ID", "Customer", "Email", "Plan", "Status", "Date", "Amount"],
      filteredTransactions.map((tx) => [
        tx.id,
        tx.customer,
        tx.email,
        tx.plan,
        tx.status,
        tx.date,
        tx.amount,
      ])
    );
    toast.success("Transactions CSV downloaded", {
      description: `Exported ${filteredTransactions.length} transactions.`,
    });
  };

  const handleExportReport = (report: (typeof REPORTS)[number]) => {
    if (report.id === "rev-q4") {
      downloadCsv(
        report.filename,
        ["Month", "Revenue (USD)", "Target (USD)"],
        REVENUE_BAR_DATA.map((row) => [row.month, row.revenue, row.target])
      );
    } else if (report.id === "user-cohort") {
      downloadCsv(
        report.filename,
        ["Month", "Active Users", "New Users"],
        USER_GROWTH_LINE_DATA.map((row) => [
          row.month,
          row.activeUsers,
          row.newUsers,
        ])
      );
    } else {
      downloadCsv(
        report.filename,
        ["Invoice ID", "Customer", "Email", "Plan", "Status", "Date", "Amount"],
        RECENT_TRANSACTIONS.map((tx) => [
          tx.id,
          tx.customer,
          tx.email,
          tx.plan,
          tx.status,
          tx.date,
          tx.amount,
        ])
      );
    }

    toast.success(`Downloaded ${report.title}`, {
      description: `Saved as ${report.filename}`,
    });
  };

  const handleRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    refreshTimerRef.current = setTimeout(() => {
      setIsRefreshing(false);
      toast.success("Dashboard data refreshed");
    }, 800);
  };

  const handleToggleFilter = () => {
    const next = !paidOnly;
    setPaidOnly(next);
    toast.info(next ? "Filter applied: Paid only" : "Filter cleared", {
      description: next
        ? "Showing only settled transactions."
        : "Showing all transaction statuses.",
    });
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
    toast.success("All notifications marked as read");
  };

  return (
    <div className="space-y-6">
      {/* Header row with greeting, date picker, and action buttons */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Welcome back, {user?.name ?? "User"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Here&apos;s what&apos;s happening across your workspace today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <DateRangePicker
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />
          <Button
            variant={paidOnly ? "default" : "outline"}
            size="sm"
            className="h-9"
            onClick={handleToggleFilter}
          >
            <Filter className="mr-1.5 size-4" />
            {paidOnly ? "Paid Only" : "Filter"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-9"
            disabled={isRefreshing}
            onClick={handleRefresh}
          >
            <RefreshCw
              className={`mr-1.5 size-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </Button>
          <Button
            size="sm"
            className="h-9"
            onClick={handleDownloadTransactions}
          >
            <Download className="mr-1.5 size-4" />
            Download
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <div className="overflow-x-auto">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="notifications" className="gap-1.5">
              Notifications
              {unreadCount > 0 && (
                <Badge
                  variant="secondary"
                  className="h-5 min-w-5 px-1.5 text-[11px] bg-indigo-500/15 text-indigo-700 dark:bg-indigo-500/25 dark:text-indigo-300"
                >
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview" className="space-y-6">
          <MetricCards />
          <ChartsSection />
          <Card>
            <CardHeader>
              <CardTitle>Recent Sales</CardTitle>
              <CardDescription>
                Latest customer transactions synced with your selected date
                range.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={TRANSACTION_COLUMNS}
                data={filteredTransactions}
                searchPlaceholder="Search customer, email, or plan..."
                pageSize={6}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <ChartsSection />
          <Card>
            <CardHeader>
              <CardTitle>Conversion Funnel</CardTitle>
              <CardDescription>
                End-to-end progression from first visit to paid subscription
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ANALYTICS_CONVERSION_DATA.map((step) => (
                <div
                  key={step.stage}
                  className="rounded-xl border bg-muted/30 p-4"
                >
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {step.stage}
                  </p>
                  <p className="mt-2 text-2xl font-bold tabular-nums">
                    {step.count.toLocaleString()}
                  </p>
                  <Badge variant="secondary" className="mt-2">
                    {step.rate} step rate
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {REPORTS.map((report) => (
              <Card key={report.id} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FileSpreadsheet className="size-4" />
                  </div>
                  <CardTitle className="text-base">{report.title}</CardTitle>
                  <CardDescription>{report.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between pt-0">
                  <span className="text-xs text-muted-foreground">
                    {report.updated}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleExportReport(report)}
                  >
                    <Download className="mr-1.5 size-3.5" />
                    Export
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Workspace Notifications</CardTitle>
                <CardDescription>
                  Recent billing, team, and security activity across your
                  account.
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAllRead}
                disabled={unreadCount === 0}
              >
                <CheckCheck className="mr-1.5 size-4" />
                Mark all as read
              </Button>
            </CardHeader>
            <CardContent className="divide-y">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border bg-muted/40">
                    <NotificationIcon kind={item.icon} />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium leading-none">
                        {item.title}
                      </p>
                      {item.unread && (
                        <span
                          aria-label="Unread"
                          className="size-2 shrink-0 rounded-full bg-indigo-500"
                        />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
