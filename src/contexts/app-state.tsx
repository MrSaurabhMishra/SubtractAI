"use client";

import * as React from "react";
import { createClient } from "@/lib/supabase/client";
import type { Profile, Subscription, Settings } from "@/lib/supabase/types";

type AppState = {
  user: { id: string; email?: string } | null;
  profile: Profile | null;
  subscriptions: Subscription[];
  settings: Settings | null;
  selectedSubscriptionId: string | null;
  lastUsedMap: Record<string, string>; // subscriptionId -> last used date ISO
  refreshSubscriptions: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  refreshSettings: () => Promise<void>;
  refreshLastUsed: () => Promise<void>;
  setSelectedSubscriptionId: (id: string | null) => void;
};

const AppStateContext = React.createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<{ id: string; email?: string } | null>(null);
  const [profile, setProfile] = React.useState<Profile | null>(null);
  const [subscriptions, setSubscriptions] = React.useState<Subscription[]>([]);
  const [settings, setSettings] = React.useState<Settings | null>(null);
  const [selectedSubscriptionId, setSelectedSubscriptionId] = React.useState<string | null>(null);
  const [lastUsedMap, setLastUsedMap] = React.useState<Record<string, string>>({});
  const supabase = createClient();

  const refreshSubscriptions = React.useCallback(async () => {
    const { data: { user: u } } = await supabase.auth.getUser();
    if (!u) {
      setSubscriptions([]);
      return;
    }
    const { data } = await supabase.from("subscriptions").select("*").order("created_at", { ascending: false });
    setSubscriptions(data ?? []);
  }, [supabase]);

  const refreshProfile = React.useCallback(async () => {
    const { data: { user: u } } = await supabase.auth.getUser();
    if (!u) {
      setProfile(null);
      return;
    }
    const { data } = await supabase.from("profiles").select("*").eq("user_id", u.id).single();
    setProfile(data ?? null);
  }, [supabase]);

  const refreshSettings = React.useCallback(async () => {
    const { data: { user: u } } = await supabase.auth.getUser();
    if (!u) {
      setSettings(null);
      return;
    }
    const { data } = await supabase.from("settings").select("*").eq("user_id", u.id).single();
    setSettings(data ?? null);
  }, [supabase]);

  const refreshLastUsed = React.useCallback(async () => {
    const { data: { user: u } } = await supabase.auth.getUser();
    if (!u) {
      setLastUsedMap({});
      return;
    }
    const { data: logs } = await supabase.from("usage_logs").select("subscription_id, used_at").eq("user_id", u.id);
    const map: Record<string, string> = {};
    (logs ?? []).forEach((log) => {
      const existing = map[log.subscription_id];
      if (!existing || log.used_at > existing) map[log.subscription_id] = log.used_at;
    });
    setLastUsedMap(map);
  }, [supabase]);

  React.useEffect(() => {
    const init = async () => {
      const { data: { user: u } } = await supabase.auth.getUser();
      setUser(u ? { id: u.id, email: u.email } : null);
      if (u) {
        await Promise.all([refreshSubscriptions(), refreshProfile(), refreshSettings(), refreshLastUsed()]);
      } else {
        setProfile(null);
        setSubscriptions([]);
        setSettings(null);
        setLastUsedMap({});
      }
    };
    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      const u = session?.user;
      setUser(u ? { id: u.id, email: u.email } : null);
      if (u) {
        await Promise.all([refreshSubscriptions(), refreshProfile(), refreshSettings(), refreshLastUsed()]);
      } else {
        setProfile(null);
        setSubscriptions([]);
        setSettings(null);
        setLastUsedMap({});
      }
    });
    return () => {
      subscription.unsubscribe();
    };
  }, [supabase.auth, refreshSubscriptions, refreshProfile, refreshSettings, refreshLastUsed]);

  const value: AppState = {
    user,
    profile,
    subscriptions,
    settings,
    selectedSubscriptionId,
    lastUsedMap,
    refreshSubscriptions,
    refreshProfile,
    refreshSettings,
    refreshLastUsed,
    setSelectedSubscriptionId,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = React.useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
