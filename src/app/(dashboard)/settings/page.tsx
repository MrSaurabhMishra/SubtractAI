"use client";

import * as React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAppState } from "@/contexts/app-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
function SettingsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tab = searchParams.get("tab") ?? "profile";
  const { user, profile, settings, refreshProfile, refreshSettings } = useAppState();
  const supabase = createClient();

  const [fullName, setFullName] = React.useState(profile?.full_name ?? "");
  const [email, setEmail] = React.useState(profile?.email ?? user?.email ?? "");
  const [password, setPassword] = React.useState("");
  const [avatarFile, setAvatarFile] = React.useState<File | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState<{ type: "ok" | "error"; text: string } | null>(null);

  const notif = settings
    ? {
        email_renewal_7d: settings.email_renewal_7d,
        email_renewal_3d: settings.email_renewal_3d,
        email_renewal_1d: settings.email_renewal_1d,
        email_usage_alerts: settings.email_usage_alerts,
        email_weekly_summary: settings.email_weekly_summary,
        push_renewal_7d: settings.push_renewal_7d,
        push_renewal_3d: settings.push_renewal_3d,
        push_renewal_1d: settings.push_renewal_1d,
        push_usage_alerts: settings.push_usage_alerts,
        push_weekly_summary: settings.push_weekly_summary,
      }
    : null;

  const [notifState, setNotifState] = React.useState(notif ?? {
    email_renewal_7d: true,
    email_renewal_3d: true,
    email_renewal_1d: true,
    email_usage_alerts: true,
    email_weekly_summary: true,
    push_renewal_7d: false,
    push_renewal_3d: false,
    push_renewal_1d: false,
    push_usage_alerts: false,
    push_weekly_summary: false,
  });

  React.useEffect(() => {
    if (profile) {
      setFullName(profile.full_name ?? "");
      setEmail(profile.email ?? user?.email ?? "");
    }
  }, [profile, user?.email]);

  React.useEffect(() => {
    if (settings) setNotifState({
      email_renewal_7d: settings.email_renewal_7d,
      email_renewal_3d: settings.email_renewal_3d,
      email_renewal_1d: settings.email_renewal_1d,
      email_usage_alerts: settings.email_usage_alerts,
      email_weekly_summary: settings.email_weekly_summary,
      push_renewal_7d: settings.push_renewal_7d,
      push_renewal_3d: settings.push_renewal_3d,
      push_renewal_1d: settings.push_renewal_1d,
      push_usage_alerts: settings.push_usage_alerts,
      push_weekly_summary: settings.push_weekly_summary,
    });
  }, [settings]);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    setMessage(null);
    const updates: { full_name?: string; avatar_url?: string } = {};
    if (fullName !== (profile?.full_name ?? "")) updates.full_name = fullName;
    if (avatarFile) {
      const ext = avatarFile.name.split(".").pop();
      const path = `${user.id}/avatar.${ext}`;
      const { error: uploadErr } = await supabase.storage.from("avatars").upload(path, avatarFile, { upsert: true });
      if (!uploadErr) {
        const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
        updates.avatar_url = urlData.publicUrl;
      }
    }
    if (Object.keys(updates).length > 0) {
      const { error } = await supabase.from("profiles").update(updates).eq("user_id", user.id);
      if (error) setMessage({ type: "error", text: error.message });
      else {
        setMessage({ type: "ok", text: "Profile updated." });
        await refreshProfile();
      }
    }
    if (password) {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) setMessage({ type: "error", text: error.message });
      else setMessage((m) => m ?? { type: "ok", text: "Password updated." });
      setPassword("");
    }
    setLoading(false);
  };

  const saveNotif = async () => {
    if (!user) return;
    const { error } = await supabase.from("settings").update(notifState).eq("user_id", user.id);
    if (error) setMessage({ type: "error", text: error.message });
    else {
      setMessage({ type: "ok", text: "Notifications updated." });
      await refreshSettings();
    }
  };

  const displayName = profile?.full_name || profile?.email || user?.email || "User";
  const initial = displayName[0]?.toUpperCase() ?? "U";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Profile, locale, and notifications</p>
      </div>

      <Tabs value={tab} onValueChange={(v) => router.push(`/settings?tab=${v}`)} className="w-full">
        <TabsList className="rounded-[12px] w-full flex-wrap">
          <TabsTrigger value="profile" className="rounded-[10px]">Profile</TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-[10px]">Notification Settings</TabsTrigger>
          <TabsTrigger value="security" className="rounded-[10px]">Reset Password</TabsTrigger>
          <TabsTrigger value="history" className="rounded-[10px]">Payment History</TabsTrigger>
          <TabsTrigger value="billing" className="rounded-[10px]">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <form onSubmit={saveProfile} className="max-w-md space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="size-20">
                <AvatarImage src={profile?.avatar_url ?? undefined} />
                <AvatarFallback className="text-xl">{initial}</AvatarFallback>
              </Avatar>
              <div>
                <Label htmlFor="avatar">Profile picture</Label>
                <Input
                  id="avatar"
                  type="file"
                  accept="image/*"
                  className="mt-1"
                  onChange={(e) => setAvatarFile(e.target.files?.[0] ?? null)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} readOnly className="bg-muted" />
              <p className="text-xs text-muted-foreground">Email is managed by your account provider.</p>
            </div>
            {message && <p className={message.type === "error" ? "text-destructive" : "text-savings"}>{message.text}</p>}
            <Button type="submit" disabled={loading} className="rounded-[12px]">Save</Button>
          </form>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <div className="max-w-lg space-y-8">
            <div>
              <h3 className="font-medium text-foreground">Email notifications</h3>
              <p className="text-sm text-muted-foreground mt-1">Weekly summaries and payment alerts</p>
              <div className="mt-4 space-y-4">
                {( [
                  { key: "email_renewal_7d", label: "7 days before renewal" },
                  { key: "email_renewal_3d", label: "3 days before renewal" },
                  { key: "email_renewal_1d", label: "1 day before renewal" },
                  { key: "email_usage_alerts", label: "Usage alerts" },
                  { key: "email_weekly_summary", label: "Weekly summary" },
                ] as const ).map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between rounded-[12px] border border-border px-4 py-3">
                    <Label className="font-normal">{label}</Label>
                    <Switch
                      checked={notifState[key]}
                      onCheckedChange={(v) => setNotifState((s) => ({ ...s, [key]: v }))}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-medium text-foreground">Push notifications</h3>
              <p className="text-sm text-muted-foreground mt-1">Renewal reminders and payment confirmation</p>
              <div className="mt-4 space-y-4">
                {( [
                  { key: "push_renewal_7d", label: "7 days before renewal" },
                  { key: "push_renewal_3d", label: "3 days before renewal" },
                  { key: "push_renewal_1d", label: "1 day before renewal" },
                  { key: "push_usage_alerts", label: "Usage alerts" },
                  { key: "push_weekly_summary", label: "Weekly summary" },
                ] as const ).map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between rounded-[12px] border border-border px-4 py-3">
                    <Label className="font-normal">{label}</Label>
                    <Switch
                      checked={notifState[key]}
                      onCheckedChange={(v) => setNotifState((s) => ({ ...s, [key]: v }))}
                    />
                  </div>
                ))}
              </div>
            </div>
            <Button onClick={saveNotif} className="rounded-[12px]">Save notification settings</Button>
          </div>
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <form onSubmit={saveProfile} className="max-w-md space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">New password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-[12px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm new password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                className="rounded-[12px]"
              />
            </div>
            <Button type="submit" disabled={loading} className="rounded-[12px]">Save changes</Button>
          </form>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <p className="text-muted-foreground">Payment history placeholder. Connect your billing provider to see transactions.</p>
        </TabsContent>

        <TabsContent value="billing" className="mt-6">
          <p className="text-muted-foreground">Virtual card & billing management. Connect your provider to manage cards.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading settings…</div>}>
      <SettingsContent />
    </Suspense>
  );
}
