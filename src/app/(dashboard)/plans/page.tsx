"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: 0,
    description: "Get started tracking your subscriptions",
    features: [
      "Up to 5 subscriptions",
      "Basic analytics",
      "Monthly spend summary",
      "Email support",
    ],
    cta: "Current Plan",
    highlighted: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: 9.99,
    description: "For power users who want more",
    features: [
      "Unlimited subscriptions",
      "Advanced analytics & trends",
      "Low usage alerts",
      "Upcoming renewals widget",
      "Data export (CSV/PDF)",
      "Priority email support",
    ],
    cta: "Buy Now",
    highlighted: true,
  },
  {
    id: "premium_plus",
    name: "Premium+",
    price: 19.99,
    description: "Everything plus family sharing",
    features: [
      "Everything in Premium",
      "Family / Team accounts",
      "Shared subscription management",
      "Custom categories",
      "API access (coming soon)",
      "Dedicated support",
    ],
    cta: "Buy Now",
    highlighted: false,
  },
] as const;

export default function PlansPage() {
  const [currentPlan, setCurrentPlan] = React.useState<string>("basic");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Your Plans</h1>
        <p className="text-muted-foreground">Manage your SubCentral subscription</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {PLANS.map((plan, i) => {
          const isCurrent = currentPlan === plan.id;
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative flex flex-col rounded-[12px] border bg-card p-6 shadow-sm",
                plan.highlighted
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-border"
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">
                  Most popular
                </span>
              )}
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-foreground">{plan.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                <p className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">
                    ${plan.price.toFixed(2)}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </p>
              </div>
              <ul className="flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-6 w-full rounded-[12px]"
                variant={isCurrent ? "secondary" : "default"}
                disabled={isCurrent}
                onClick={() => !isCurrent && setCurrentPlan(plan.id)}
              >
                {isCurrent ? "Current Plan" : plan.cta}
              </Button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
