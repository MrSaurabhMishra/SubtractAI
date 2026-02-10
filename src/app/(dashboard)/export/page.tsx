"use client";

import * as React from "react";
import { useAppState } from "@/contexts/app-state";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FileDown, FileText } from "lucide-react";

export default function DataExportPage() {
  const { subscriptions, profile, lastUsedMap } = useAppState();
  const currency = "USD";

  const exportCsv = () => {
    const headers = ["Service", "Category", "Cost", "Renewal Date", "Last Used", "Status"];
    const rows = subscriptions.map((s) => [
      s.service_name,
      s.category ?? "",
      s.monthly_cost,
      s.renewal_date ?? "",
      lastUsedMap[s.id] ?? s.last_used ?? "",
      s.status,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.map((c) => `"${c}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subscriptions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPdf = () => {
    const content = subscriptions
      .map(
        (s) =>
          `${s.service_name} | ${s.category} | ${formatCurrency(Number(s.monthly_cost), currency)} | ${formatDate(s.renewal_date ?? "")} | ${s.status}`
      )
      .join("\n");
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`
      <pre style="font-family:system-ui; padding: 24px;">${content}</pre>
      <p style="padding: 24px;">Export date: ${new Date().toLocaleString()}</p>
    `);
    w.document.close();
    w.print();
    w.close();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Data Export</h1>
        <p className="text-muted-foreground">Download your data as CSV or PDF</p>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Button onClick={exportCsv} variant="outline" className="rounded-[12px] gap-2">
          <FileDown className="size-4" />
          Export CSV
        </Button>
        <Button onClick={exportPdf} variant="outline" className="rounded-[12px] gap-2">
          <FileText className="size-4" />
          Export PDF (print)
        </Button>
      </div>
    </div>
  );
}
