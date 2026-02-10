"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Search,
  Plus,
  Sun,
  Moon,
  User,
  CreditCard,
  History,
  Key,
  HelpCircle,
  LogOut,
  Menu,
  Bell,
  Users,
  FileDown,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAppState } from "@/contexts/app-state";
import { formatCurrency } from "@/lib/utils";
import { VirtualCardReveal } from "./virtual-card";

export function Header({
  onAddSubscription,
  onSearchChange,
  searchQuery,
  onMenuClick,
}: {
  onAddSubscription?: () => void;
  onSearchChange?: (q: string) => void;
  searchQuery?: string;
  onMenuClick?: () => void;
}) {
  const { theme, setTheme } = useTheme();
  const { user, profile, subscriptions } = useAppState();
  const [mounted, setMounted] = React.useState(false);
  const monthlyTotal = subscriptions
    .filter((s) => s.status?.toLowerCase() === "active")
    .reduce((sum, s) => sum + Number(s.monthly_cost), 0);
  const activeCount = subscriptions.filter((s) => s.status?.toLowerCase() === "active").length;

  React.useEffect(() => setMounted(true), []);

  const displayName = profile?.full_name || profile?.email || user?.email || "User";
  const initial = displayName[0]?.toUpperCase() ?? "U";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border bg-card/95 px-4 shadow-sm backdrop-blur-sm md:gap-4 md:px-6">
      {onMenuClick && (
        <Button variant="ghost" size="icon" className="md:hidden rounded-[12px]" onClick={onMenuClick} aria-label="Open menu">
          <Menu className="size-5" />
        </Button>
      )}
      <div className="flex flex-1 items-center gap-4">
        {onSearchChange && (
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search subscriptions..."
              className="rounded-[12px] pl-9"
              value={searchQuery ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Button onClick={onAddSubscription} size="sm" className="rounded-[12px] bg-primary hover:bg-primary/90">
          <Plus className="size-4" />
          <span className="hidden sm:inline">Add New</span>
        </Button>
        {mounted && (
          <Button
            variant="ghost"
            size="icon"
            className="rounded-[12px]"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative size-10 rounded-full">
              <Avatar className="size-9 rounded-full ring-2 ring-border">
                <AvatarImage src={profile?.avatar_url ?? undefined} alt={displayName} />
                <AvatarFallback className="rounded-full bg-primary/20 text-primary text-sm font-medium">{initial}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-72 rounded-[12px] shadow-lg" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-semibold">{displayName}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
                <p className="text-xs font-medium text-foreground pt-1">
                  Monthly: {formatCurrency(monthlyTotal, "USD")} · {activeCount} active
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings?tab=profile" className="cursor-pointer">
                <User className="mr-2 size-4" />
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/dashboard" className="cursor-pointer">
                <BarChart3 className="mr-2 size-4" />
                Usage Summary
              </Link>
            </DropdownMenuItem>
            <VirtualCardReveal />
            <DropdownMenuItem asChild>
              <Link href="/plans" className="cursor-pointer">
                <CreditCard className="mr-2 size-4" />
                Plans
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings?tab=history" className="cursor-pointer">
                <History className="mr-2 size-4" />
                Payment History
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings?tab=security" className="cursor-pointer">
                <Key className="mr-2 size-4" />
                Reset Password
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/support" className="cursor-pointer">
                <HelpCircle className="mr-2 size-4" />
                Support
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings?tab=notifications" className="cursor-pointer">
                <Bell className="mr-2 size-4" />
                Notification Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/shared" className="cursor-pointer">
                <Users className="mr-2 size-4" />
                Family / Team
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/export" className="cursor-pointer">
                <FileDown className="mr-2 size-4" />
                Data Export
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/logout" className="cursor-pointer text-destructive focus:text-destructive">
                <LogOut className="mr-2 size-4" />
                Logout
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
