"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BarChart3,
  CreditCard,
  Package,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/subscriptions", label: "Subscriptions", icon: CreditCard },
  { href: "/plans", label: "Plans", icon: Package },
  { href: "/shared", label: "Shared Accounts", icon: Users },
];

function NavContent({ onItemClick }: { onItemClick?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-2 p-4">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onItemClick}
            className="relative block"
          >
            <span
              className={cn(
                "flex items-center gap-3 rounded-[12px] px-4 py-3 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-[12px] bg-primary"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">
                <item.icon className="size-5" />
              </span>
              <span className="relative z-10">{item.label}</span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar({
  open,
  onOpenChange,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <>
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card shadow-sm md:flex">
        <div className="flex h-16 items-center border-b border-border px-5">
          <Link href="/dashboard" className="text-lg font-semibold tracking-tight text-foreground">
            SubCentral
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <NavContent />
        </div>
      </aside>
      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => onOpenChange?.(false)}
            aria-hidden
          />
          <aside className="fixed left-0 top-0 z-50 h-full w-64 border-r border-border bg-card shadow-xl md:hidden rounded-r-[12px]">
            <div className="flex h-16 items-center border-b border-border px-5">
              <Link href="/dashboard" className="text-lg font-semibold text-foreground" onClick={() => onOpenChange?.(false)}>
                SubCentral
              </Link>
            </div>
            <div className="py-2">
              <NavContent onItemClick={() => onOpenChange?.(false)} />
            </div>
          </aside>
        </>
      )}
    </>
  );
}
