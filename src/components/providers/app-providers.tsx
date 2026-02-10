"use client";

import { ThemeProvider } from "./theme-provider";
import { AppStateProvider } from "@/contexts/app-state";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <AppStateProvider>{children}</AppStateProvider>
    </ThemeProvider>
  );
}
