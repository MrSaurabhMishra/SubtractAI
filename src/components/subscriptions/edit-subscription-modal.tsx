"use client";

import * as React from "react";
import { createClient } from "@/lib/supabase/client";
import { useAppState } from "@/contexts/app-state";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SubscriptionForm } from "./subscription-form";
import type { Subscription } from "@/lib/supabase/types";

type FormData = {
  service_name: string;
  category: string;
  cost: string;
  renewal_date: string;
  shared_members: string;
  status: "active" | "paused";
};

export function EditSubscriptionModal({
  subscription,
  open,
  onOpenChange,
}: {
  subscription: Subscription | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [loading, setLoading] = React.useState(false);
  const { profile, refreshSubscriptions, refreshLastUsed } = useAppState();
  const supabase = createClient();

  const handleSubmit = async (data: FormData) => {
    if (!subscription) return;
    setLoading(true);

    const { error } = await supabase
      .from("subscriptions")
      .update({
        service_name: data.service_name.trim(),
        category: data.category || null,
        monthly_cost: parseFloat(data.cost) || 0,
        renewal_date: data.renewal_date || null,
        shared_with: data.shared_members?.trim() || null,
        status: data.status === "paused" ? "Paused" : "Active",
      })
      .eq("id", subscription.id);
  
    setLoading(false);
  
    if (error) {
      console.error("Submission Error:", error.message);
      return;
    }
  
    await refreshSubscriptions();
    await refreshLastUsed();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-[12px] sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit subscription</DialogTitle>
        </DialogHeader>
        <SubscriptionForm
          subscription={subscription}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
          loading={loading}
        />
      </DialogContent>
    </Dialog>
  );
}
