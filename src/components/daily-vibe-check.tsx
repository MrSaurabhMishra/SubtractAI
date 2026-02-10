"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { useAppState } from "@/contexts/app-state";
import { Button } from "@/components/ui/button";
import { VIBE_TONES, type VibeTone } from "@/lib/constants";

const PHRASES: Record<VibeTone, (name: string, service: string) => string> = {
  funny: (name, service) => `${name}, did you ghost ${service} today? 😏`,
  cringe: (name, service) => `${name}... please tell me you used ${service} today. 🙈`,
  romantic: (name, service) => `${name}, did we spend time with ${service} today? 💚`,
};

const STORAGE_KEY = "subcentral_vibe_check_done";
const STORAGE_DATE_KEY = "subcentral_vibe_check_date";

export function DailyVibeCheck({ asCard = true }: { asCard?: boolean }) {
  const { user, profile, subscriptions, refreshLastUsed, refreshSubscriptions } = useAppState();
  const [step, setStep] = React.useState(0);
  const [visible, setVisible] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);
  const [tone, setTone] = React.useState<VibeTone>("funny");
  const supabase = createClient();

  const displayName = profile?.full_name || "Babu";
  const activeSubs = subscriptions.filter((s) => s.status?.toLowerCase() === "active");
  const currentSub = activeSubs[step] ?? null;
  const totalSteps = activeSubs.length;

  React.useEffect(() => {
    const today = new Date().toDateString();
    const done = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY) === "1";
    const lastDate = typeof window !== "undefined" ? localStorage.getItem(STORAGE_DATE_KEY) : null;
    if (done && lastDate === today) {
      setVisible(false);
      return;
    }
    if (totalSteps === 0) {
      setVisible(false);
      return;
    }
    setTone(VIBE_TONES[Math.floor(Math.random() * VIBE_TONES.length)]);
    setVisible(true);
  }, [totalSteps]);

  const markUsed = React.useCallback(
    async (used: boolean) => {
      if (!currentSub) return;
      if (used && user) {
        const today = new Date().toISOString().slice(0, 10);
        await supabase.from("subscriptions").update({ last_used: today }).eq("id", currentSub.id);
        await supabase.from("usage_logs").upsert(
          {
            user_id: user.id,
            subscription_id: currentSub.id,
            used_at: today,
          },
          { onConflict: "user_id,subscription_id,used_at" }
        ).then(() => {});
        await refreshLastUsed();
        await refreshSubscriptions();
      }
      if (step + 1 >= totalSteps) {
        if (typeof window !== "undefined") {
          localStorage.setItem(STORAGE_KEY, "1");
          localStorage.setItem(STORAGE_DATE_KEY, new Date().toDateString());
        }
        setVisible(false);
        return;
      }
      setStep((s) => s + 1);
    },
    [currentSub, step, totalSteps, supabase, refreshLastUsed, refreshSubscriptions, user]
  );

  const skipAll = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, "1");
      localStorage.setItem(STORAGE_DATE_KEY, new Date().toDateString());
    }
    setDismissed(true);
    setVisible(false);
  };

  if (!visible || !currentSub || dismissed) return null;

  const question = PHRASES[tone](displayName, currentSub.service_name);

  const content = (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-2xl rounded-[12px] border border-border bg-card p-6 shadow-sm"
    >
      <p className="text-base font-medium text-foreground">{question}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button className="rounded-[12px]" onClick={() => markUsed(true)} size="sm">
          Yes, I used it
        </Button>
        <Button variant="outline" className="rounded-[12px]" onClick={() => markUsed(false)} size="sm">
          No
        </Button>
        <span className="text-xs text-muted-foreground">
          {step + 1} of {totalSteps}
        </span>
        <button
          type="button"
          onClick={skipAll}
          className="ml-2 text-xs text-muted-foreground underline hover:text-foreground"
        >
          Skip for today
        </button>
      </div>
    </motion.div>
  );

  if (asCard) {
    return <AnimatePresence>{content}</AnimatePresence>;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="w-full max-w-md rounded-[12px] border border-border bg-card p-6 shadow-xl"
        >
          <p className="text-center text-lg text-foreground">{question}</p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button className="rounded-[12px]" onClick={() => markUsed(true)}>
              Yes
            </Button>
            <Button variant="outline" className="rounded-[12px]" onClick={() => markUsed(false)}>
              No
            </Button>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            {step + 1} of {totalSteps}
          </p>
          <button
            type="button"
            onClick={skipAll}
            className="mt-2 w-full text-center text-xs text-muted-foreground underline hover:text-foreground"
          >
            Skip all
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
