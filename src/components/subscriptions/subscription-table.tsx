"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { formatCurrency, formatDate, isWasting } from "@/lib/utils";
import { ServiceLogo } from "./service-logo";
import { Badge } from "@/components/ui/badge";
import type { Subscription } from "@/lib/supabase/types";
import { cn } from "@/lib/utils";

export function SubscriptionTable({
  subscriptions,
  onRowClick,
  currency,
  showLastUsed = false,
  lastUsedMap = {},
  filterBySubscriptionId,
}: {
  subscriptions: Subscription[];
  onRowClick?: (sub: Subscription) => void;
  currency: string;
  showLastUsed?: boolean;
  lastUsedMap?: Record<string, string>;
  filterBySubscriptionId?: string | null;
}) {
  const router = useRouter();
  const list = filterBySubscriptionId
    ? subscriptions.filter((s) => s.id === filterBySubscriptionId)
    : subscriptions;

  return (
    <div className="overflow-x-auto">
      <table className="w-full caption-bottom text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="h-12 px-5 text-left align-middle font-medium text-muted-foreground">Service</th>
            <th className="h-12 px-5 text-left align-middle font-medium text-muted-foreground">Status</th>
            <th className="h-12 px-5 text-left align-middle font-medium text-muted-foreground">Next Billing</th>
            <th className="h-12 px-5 text-left align-middle font-medium text-muted-foreground">Cost</th>
            {showLastUsed && (
              <th className="h-12 px-5 text-left align-middle font-medium text-muted-foreground">Last Used</th>
            )}
            <th className="h-12 px-5 text-left align-middle font-medium text-muted-foreground">Usage</th>
            <th className="h-12 px-5 text-left align-middle font-medium text-muted-foreground">Shared</th>
          </tr>
        </thead>
        <tbody>
          {list.map((sub) => {
            const lastUsed = lastUsedMap[sub.id] ?? sub.last_used ?? null;
            const wasting = showLastUsed && isWasting(lastUsed);
            return (
              <tr
                key={sub.id}
                onClick={() => (onRowClick ? onRowClick(sub) : router.push(`/subscriptions?id=${sub.id}`))}
                className={cn(
                  "border-b border-border transition-colors hover:bg-muted/50",
                  onRowClick && "cursor-pointer",
                  wasting && "waste-glow"
                )}
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <ServiceLogo serviceName={sub.service_name} logoUrl={null} size={40} className="shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">{sub.service_name}</p>
                      <p className="text-xs text-muted-foreground">{sub.category ?? "—"}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <Badge
                    variant={sub.status?.toLowerCase() === "active" ? "success" : "secondary"}
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                  >
                    {sub.status ?? "—"}
                  </Badge>
                </td>
                <td className="px-5 py-4 text-muted-foreground">
                  {sub.renewal_date ? formatDate(sub.renewal_date) : "—"}
                </td>
                <td className="px-5 py-4 font-medium tabular-nums">
                  {formatCurrency(Number(sub.monthly_cost), currency)}
                </td>
                {showLastUsed && (
                  <td className="px-5 py-4">
                    <span className={cn(wasting && "text-destructive font-medium")}>
                      {lastUsed ? formatDate(lastUsed) : "Never"}
                    </span>
                  </td>
                )}
                <td className="px-5 py-4 text-muted-foreground">
                  {sub.total_usage_hours != null && sub.total_usage_hours > 0
                    ? `${sub.total_usage_hours}h`
                    : "—"}
                </td>
                <td className="px-5 py-4 text-muted-foreground max-w-[120px] truncate" title={sub.shared_with ?? undefined}>
                  {sub.shared_with ?? "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
