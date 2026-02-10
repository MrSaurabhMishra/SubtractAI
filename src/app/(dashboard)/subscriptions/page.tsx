"use client";

import * as React from "react";
import { useAppState } from "@/contexts/app-state";
import { EditSubscriptionModal } from "@/components/subscriptions/edit-subscription-modal";
import { SubscriptionTable } from "@/components/subscriptions/subscription-table";
import type { Subscription } from "@/lib/supabase/types";

export default function SubscriptionsPage() {
  const { subscriptions, profile, lastUsedMap } = useAppState();
  const [editingSub, setEditingSub] = React.useState<Subscription | null>(null);
  const [editModalOpen, setEditModalOpen] = React.useState(false);
  const currency = "USD";

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Subscriptions</h1>
          <p className="text-muted-foreground">Manage and edit your subscriptions</p>
        </div>
        <div className="rounded-[12px] border border-border bg-card">
          <div className="border-b border-border px-4 py-3">
            <h2 className="font-semibold text-foreground">Your subscriptions</h2>
            <p className="text-sm text-muted-foreground">Click any row to open the edit modal</p>
          </div>
          <SubscriptionTable
            subscriptions={subscriptions}
            onRowClick={(sub) => {
              setEditingSub(sub);
              setEditModalOpen(true);
            }}
            currency={currency}
            showLastUsed
            lastUsedMap={lastUsedMap}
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
