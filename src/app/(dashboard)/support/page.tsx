"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ = [
  {
    q: "How do I cancel a subscription?",
    a: "Open the Subscriptions page, click the subscription you want to cancel, and use the Edit modal to set status to Paused. For the service itself, visit the provider's website or app to cancel billing.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. We use industry-standard encryption and Supabase for auth and data. We never store your payment credentials for the services you track.",
  },
  {
    q: "Can I export my data?",
    a: "Yes. Go to Data Export from your profile menu to download your subscriptions as CSV or PDF.",
  },
  {
    q: "How does the Daily Vibe Check work?",
    a: "Each day we ask a quick question per subscription to log whether you used it. This helps track 'Last used' and surfaces low-usage alerts so you can pause unused subscriptions.",
  },
];

export default function SupportPage() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Support</h1>
        <p className="text-muted-foreground">FAQ and contact</p>
      </div>

      <div className="rounded-[12px] border border-border bg-card shadow-sm overflow-hidden">
        <div className="divide-y divide-border">
          {FAQ.map((item, i) => (
            <div key={i}>
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-muted/50 transition-colors"
              >
                <span className="font-medium text-foreground">{item.q}</span>
                <ChevronDown
                  className={cn("size-4 shrink-0 text-muted-foreground transition-transform", openIndex === i && "rotate-180")}
                />
              </button>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-5 pb-4"
                >
                  <p className="text-sm text-muted-foreground">{item.a}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[12px] border border-border bg-card p-6 shadow-sm">
        <h2 className="font-semibold text-foreground">Contact us</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Can&apos;t find what you need? Email us and we&apos;ll get back to you.
        </p>
        <a
          href="mailto:support@subcentral.app"
          className="mt-4 inline-flex items-center gap-2 rounded-[12px] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Mail className="size-4" />
          support@subcentral.app
        </a>
      </div>
    </div>
  );
}
