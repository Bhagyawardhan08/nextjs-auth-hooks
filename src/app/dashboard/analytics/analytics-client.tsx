"use client";

import { Download, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { ANALYTICS_CONVERSION_DATA } from "@/data/dashboard-mock";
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
import { ChartsSection } from "@/components/dashboard/charts-section";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Analytics</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Track revenue velocity, user acquisition, and subscription mix.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            downloadCsv(
              "analytics-report.csv",
              ["Stage", "Count", "Conversion Rate"],
              ANALYTICS_CONVERSION_DATA.map((stage) => [
                stage.stage,
                stage.count,
                stage.rate,
              ])
            );
            toast.success("Analytics report downloaded", {
              description: "Saved as analytics-report.csv",
            });
          }}
        >
          <Download className="mr-1.5 size-4" />
          Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ANALYTICS_CONVERSION_DATA.map((stage) => (
          <Card key={stage.stage}>
            <CardHeader className="pb-2">
              <CardDescription>{stage.stage}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">
                {stage.count.toLocaleString()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge
                variant="secondary"
                className="gap-1 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
              >
                <TrendingUp className="size-3" />
                {stage.rate}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <ChartsSection />
    </div>
  );
}
