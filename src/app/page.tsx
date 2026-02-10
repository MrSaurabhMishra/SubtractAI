"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function HomePage() {
  const router = useRouter();
  const didRedirect = useRef(false);

  useEffect(() => {
    const supabase = createClient();
    const redirectOnce = (to: string) => {
      if (didRedirect.current) return;
      didRedirect.current = true;
      router.replace(to);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      redirectOnce(session ? "/dashboard" : "/login");
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      redirectOnce(session ? "/dashboard" : "/login");
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-sm text-muted-foreground">Loading…</p>
    </div>
  );
}
