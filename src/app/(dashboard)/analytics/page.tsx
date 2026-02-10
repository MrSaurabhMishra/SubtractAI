"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useAppState } from "@/contexts/app-state";
import { formatCurrency, formatDate, daysUntil, isWasting, isWasting30 } from "@/lib/utils";
import { SubscriptionTable } from "@/components/subscriptions/subscription-table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EditSubscriptionModal } from "@/components/subscriptions/edit-subscription-modal";
import type { Subscription } from "@/lib/supabase/types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const CURRENCY = "USD";
const INDIGO = "rgb(79, 70, 229)";
const CATEGORY_COLORS = ["#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e", "#f97316", "#eab308"];

function costPerDay(sub: Subscription): number {
  return Number(sub.monthly_cost) / 30;
}

function costPerHour(sub: Subscription): number {
  return costPerDay(sub) / 24;
}

export default function AnalyticsPage() {
  const { subscriptions, lastUsedMap, selectedSubscriptionId, setSelectedSubscriptionId } = useAppState();
  const [editingSub, setEditingSub] = React.useState<Subscription | null>(null);
  const [editModalOpen, setEditModalOpen] = React.useState(false);

  const filterId = selectedSubscriptionId;
  const filtered = filterId
    ? subscriptions.filter((s) => s.id === filterId)
    : subscriptions;
  const activeSubs = subscriptions.filter((s) => s.status?.toLowerCase() === "active");

  const monthlySpendData = React.useMemo(() => {
    const months = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];
    const total = activeSubs.reduce((sum, s) => sum + Number(s.monthly_cost), 0);
    return months.map((name, i) => ({
      name,
      spend: Math.round((total * (0.85 + Math.random() * 0.3)) * 100) / 100,
    }));
  }, [activeSubs]);

  const categoryData = React.useMemo(() => {
    const byCat: Record<string, number> = {};
    activeSubs.forEach((s) => {
      const cat = s.category || "Other";
      byCat[cat] = (byCat[cat] || 0) + Number(s.monthly_cost);
    });
    return Object.entries(byCat).map(([name, value]) => ({ name, value }));
  }, [activeSubs]);

  const lowUsage30 = React.useMemo(() => {
    return activeSubs.filter((s) => {
      const lastUsed = lastUsedMap[s.id] ?? s.last_used ?? null;
      return isWasting30(lastUsed);
    });
  }, [activeSubs, lastUsedMap]);

  const lowUsageSavings = lowUsage30.reduce((sum, s) => sum + Number(s.monthly_cost), 0);

  const upcomingRenewals = React.useMemo(() => {
    return activeSubs
      .filter((s) => s.renewal_date)
      .map((s) => ({
        ...s,
        days: daysUntil(s.renewal_date!),
      }))
      .sort((a, b) => a.days - b.days)
      .slice(0, 8);
  }, [activeSubs]);

  const handleRowClick = (sub: Subscription) => {
    setEditingSub(sub);
    setEditModalOpen(true);
  };

  const clearFilter = () => setSelectedSubscriptionId(null);

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Analytics</h1>
            <p className="text-muted-foreground">Usage trends and cost breakdown</p>
          </div>
          {filterId && (
            <Button variant="outline" size="sm" className="rounded-[12px] w-fit gap-2" onClick={clearFilter}>
              <ArrowLeft className="size-4" />
              Back to global view
            </Button>
          )}
        </div>

        {lowUsage30.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[12px] border-2 border-amber-200 bg-amber-50 p-5 dark:border-amber-900/50 dark:bg-amber-950/30"
          >
            <h3 className="font-semibold text-foreground">Low usage alerts</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              These apps haven&apos;t been used in 30+ days. Consider pausing to save{" "}
              <span className="font-semibold text-foreground">{formatCurrency(lowUsageSavings, CURRENCY)}/month</span>.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {lowUsage30.map((s) => (
                <Badge key={s.id} variant="secondary" className="rounded-full">
                  {s.service_name}
                </Badge>
              ))}
            </div>
          </motion.div>
        )}

        <div className="overflow-x-auto pb-2">
          <h3 className="font-semibold text-foreground mb-3">Upcoming renewals</h3>
          <div className="flex gap-3 min-w-max">
            {upcomingRenewals.map((sub) => (
              <motion.div
                key={sub.id}
                whileHover={{ scale: 1.02 }}
                className="w-40 shrink-0 cursor-pointer rounded-[12px] border border-border bg-card p-4 shadow-sm"
                onClick={() => setSelectedSubscriptionId(sub.id)}
              >
                <p className="font-medium text-foreground truncate">{sub.service_name}</p>
                <p className="text-xs text-muted-foreground mt-1">in {sub.days} days</p>
                <p className="text-sm font-medium text-foreground mt-2">{formatCurrency(Number(sub.monthly_cost), CURRENCY)}</p>
              </motion.div>
            ))}
            {upcomingRenewals.length === 0 && (
              <p className="text-sm text-muted-foreground">No upcoming renewals.</p>
            )}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[12px] border border-border bg-card p-5 shadow-sm">
            <h2 className="font-semibold text-foreground">Monthly spend trend</h2>
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height={256}>
                <BarChart data={monthlySpendData}>
                  <XAxis dataKey="name" fontSize={12} />
                  <YAxis fontSize={12} tickFormatter={(v) => formatCurrency(v, CURRENCY)} />
                  <Tooltip formatter={(v: number | undefined) => [v != null ? formatCurrency(v, CURRENCY) : "", "Spend"]} />
                  <Bar dataKey="spend" fill={INDIGO} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-[12px] border border-border bg-card p-5 shadow-sm">
            <h2 className="font-semibold text-foreground">Spend by category</h2>
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height={256}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  >
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number | undefined) => (v != null ? formatCurrency(v, CURRENCY) : "")} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activeSubs.slice(0, 4).map((sub) => {
            const lastUsed = lastUsedMap[sub.id] ?? sub.last_used ?? null;
            const wasting = isWasting(lastUsed);
            const days = sub.renewal_date ? daysUntil(sub.renewal_date) : 0;
            const progress = sub.renewal_date ? Math.max(0, Math.min(100, 100 - (days / 30) * 100)) : 0;
            return (
              <motion.div
                key={sub.id}
                layout
                className={`rounded-[12px] border border-border bg-card p-4 shadow-sm ${wasting ? "waste-glow" : ""}`}
                onClick={() => setSelectedSubscriptionId(sub.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setSelectedSubscriptionId(sub.id)}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{sub.service_name}</span>
                  <Badge variant={wasting ? "destructive" : "success"} className="rounded-full">
                    {wasting ? "Wasting" : "Healthy"}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatCurrency(costPerHour(sub), CURRENCY)}/hr · {formatCurrency(costPerDay(sub), CURRENCY)}/day
                </p>
                <div className="mt-3">
                  <p className="text-xs text-muted-foreground">{sub.renewal_date ? `Renewal in ${days} days` : "No renewal date"}</p>
                  <Progress value={progress} className="mt-1 h-1.5 rounded-full" />
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="rounded-[12px] border border-border bg-card shadow-sm overflow-hidden">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-semibold text-foreground">All subscriptions</h2>
            <p className="text-sm text-muted-foreground">Click a row to filter dashboard or edit</p>
          </div>
          <SubscriptionTable
            subscriptions={filtered}
            onRowClick={handleRowClick}
            currency={CURRENCY}
            showLastUsed
            lastUsedMap={lastUsedMap}
            filterBySubscriptionId={filterId}
          />
        </div>
      </div>

      <EditSubscriptionModal
        subscription={editingSub}
        open={editModalOpen}
        onOpenChange={(open) => {
          setEditModalOpen(open);
          if (!open) setEditingSub(null);
        }}
      />
    </>
  );
}
