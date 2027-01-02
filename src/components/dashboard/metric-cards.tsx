import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  CreditCard,
  DollarSign,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KPI_METRICS, type KpiMetric } from "@/data/dashboard-mock";

const KPI_ICONS: Record<
  KpiMetric["id"],
  { icon: React.ComponentType<{ className?: string }>; accentClass: string }
> = {
  revenue: {
    icon: DollarSign,
    accentClass:
      "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300",
  },
  users: {
    icon: Users,
    accentClass:
      "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300",
  },
  sales: {
    icon: CreditCard,
    accentClass:
      "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300",
  },
  active: {
    icon: Activity,
    accentClass:
      "bg-violet-500/10 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300",
  },
};

export function MetricCards() {
  return (
    <section
      aria-label="Key performance indicators"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {KPI_METRICS.map((metric) => {
        const { icon: Icon, accentClass } = KPI_ICONS[metric.id];
        const isUp = metric.trend === "up";

        return (
          <Card
            key={metric.id}
            className="transition-shadow hover:shadow-md"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <div
                className={`flex size-9 items-center justify-center rounded-lg ${accentClass}`}
              >
                <Icon className="size-4" />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-2xl font-bold tracking-tight sm:text-3xl">
                {metric.value}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <Badge
                  variant={isUp ? "secondary" : "destructive"}
                  className={
                    isUp
                      ? "gap-0.5 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:bg-emerald-500/20 dark:text-emerald-300"
                      : "gap-0.5"
                  }
                >
                  {isUp ? (
                    <ArrowUpRight className="size-3" />
                  ) : (
                    <ArrowDownRight className="size-3" />
                  )}
                  {metric.change}
                </Badge>
                <span>{metric.description}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
