"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, TrendingUp } from "lucide-react";
import { useAppState } from "@/contexts/app-state";
import { useSearch } from "@/contexts/search-context";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SubscriptionTable } from "@/components/subscriptions/subscription-table";
import { EditSubscriptionModal } from "@/components/subscriptions/edit-subscription-modal";
import type { Subscription } from "@/lib/supabase/types";
import { DailyVibeCheck } from "@/components/daily-vibe-check";

export default function DashboardPage() {
  const { subscriptions, lastUsedMap } = useAppState();
  const { query: searchQuery } = useSearch();
  const [editingSub, setEditingSub] = React.useState<Subscription | null>(null);
  const [editModalOpen, setEditModalOpen] = React.useState(false);

  const filteredSubs = searchQuery.trim()
    ? subscriptions.filter(
        (s) =>
          s.service_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (s.category ?? "").toLowerCase().includes(searchQuery.toLowerCase())
      )
    : subscriptions;
  const activeSubs = subscriptions.filter((s) => s.status?.toLowerCase() === "active");
  const monthlyTotal = activeSubs.reduce((sum, s) => sum + Number(s.monthly_cost), 0);

  const handleRowClick = (sub: Subscription) => {
    setEditingSub(sub);
    setEditModalOpen(true);
  };

  const zeroData = subscriptions.length === 0;

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Your subscription overview</p>
        </div>

        <DailyVibeCheck asCard />

        <AnimatePresence mode="wait">
          {zeroData ? (
            <motion.div
              key="zero"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center rounded-[12px] border border-dashed border-border bg-card py-16 px-6 text-center"
            >
              <div className="rounded-full bg-muted p-4">
                <CreditCard className="size-10 text-muted-foreground" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-foreground">No subscriptions yet</h2>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Add your first subscription to start tracking spending and usage.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                Use &quot;Add New&quot; in the header to get started.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div
                  className="rounded-[12px] border border-border bg-card p-5 shadow-sm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Monthly Spend</p>
                      <p className="mt-1 text-2xl font-bold text-foreground">
                        {formatCurrency(monthlyTotal, "USD")}
                      </p>
                    </div>
                    <div className="rounded-full bg-primary/10 p-2">
                      <TrendingUp className="size-5 text-primary" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Across all active subscriptions</p>
                </motion.div>
                <motion.div
                  className="rounded-[12px] border border-border bg-card p-5 shadow-sm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Active Subscriptions</p>
                      <p className="mt-1 text-2xl font-bold text-foreground">{activeSubs.length}</p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Currently active</p>
                </motion.div>
              </div>

              <div className="rounded-[12px] border border-border bg-card shadow-sm overflow-hidden">
                <div className="border-b border-border px-5 py-4">
                  <h2 className="font-semibold text-foreground">Your subscriptions</h2>
                  <p className="text-sm text-muted-foreground">Click a row to edit or view details</p>
                </div>
                <SubscriptionTable
                  subscriptions={filteredSubs}
                  onRowClick={handleRowClick}
                  currency="USD"
                  showLastUsed
                  lastUsedMap={lastUsedMap}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
