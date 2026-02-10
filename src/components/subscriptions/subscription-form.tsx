"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES } from "@/lib/constants";
import type { Subscription } from "@/lib/supabase/types";

type FormData = {
  service_name: string;
  category: string;
  cost: string;
  renewal_date: string;
  shared_members: string;
  status: "active" | "paused";
};

const defaultForm: FormData = {
  service_name: "",
  category: "Other",
  cost: "",
  renewal_date: "",
  shared_members: "",
  status: "active",
};

export function SubscriptionForm({
  subscription,
  onSubmit,
  onCancel,
  loading,
}: {
  subscription?: Subscription | null;
  onSubmit: (data: FormData) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}) {
  const [form, setForm] = React.useState<FormData>(() =>
    subscription
      ? {
          service_name: subscription.service_name,
          category: subscription.category ?? "Other",
          cost: String(subscription.monthly_cost),
          renewal_date: subscription.renewal_date ?? "",
          shared_members: subscription.shared_with ?? "",
          status: (subscription.status?.toLowerCase() === "paused" ? "paused" : "active") as "active" | "paused",
        }
      : defaultForm
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="service_name">Service name</Label>
        <Input
          id="service_name"
          placeholder="e.g. Netflix, Spotify"
          value={form.service_name}
          onChange={(e) => setForm((p) => ({ ...p, service_name: e.target.value }))}
          required
        />
      </div>
      <div className="space-y-2">
        <Label>Category</Label>
        <Select value={form.category} onValueChange={(v) => setForm((p) => ({ ...p, category: v }))}>
          <SelectTrigger className="rounded-[12px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="cost">Cost</Label>
          <Input
            id="cost"
            type="number"
            min="0"
            step="0.01"
            placeholder="0"
            value={form.cost}
            onChange={(e) => setForm((p) => ({ ...p, cost: e.target.value }))}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="renewal_date">Renewal date</Label>
          <Input
            id="renewal_date"
            type="date"
            value={form.renewal_date}
            onChange={(e) => setForm((p) => ({ ...p, renewal_date: e.target.value }))}
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="shared_members">Shared members (comma-separated)</Label>
        <Input
          id="shared_members"
          placeholder="e.g. Family, Team"
          value={form.shared_members}
          onChange={(e) => setForm((p) => ({ ...p, shared_members: e.target.value }))}
        />
      </div>
      <div className="space-y-2">
        <Label>Status</Label>
        <Select value={form.status} onValueChange={(v: "active" | "paused") => setForm((p) => ({ ...p, status: v }))}>
          <SelectTrigger className="rounded-[12px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} className="rounded-[12px]">
          Cancel
        </Button>
        <Button type="submit" disabled={loading} className="rounded-[12px]">
          {loading ? "Saving…" : subscription ? "Save changes" : "Add subscription"}
        </Button>
      </div>
    </form>
  );
}
