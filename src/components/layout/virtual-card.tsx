"use client";

import * as React from "react";
import Link from "next/link";
import { CreditCard, Eye, EyeOff } from "lucide-react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const MASKED = "•••• •••• •••• 4242";
const REVEALED = "4242 4242 4242 4242";

export function VirtualCardReveal() {
  const [revealed, setRevealed] = React.useState(false);

  return (
    <DropdownMenuItem
      onSelect={(e) => e.preventDefault()}
      className="cursor-default focus:bg-transparent"
      asChild
    >
      <div className="flex flex-col gap-2 py-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm">
            <CreditCard className="size-4" />
            Virtual Card
          </span>
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            className="rounded-[8px] p-1 hover:bg-secondary"
            aria-label={revealed ? "Mask number" : "Reveal number"}
          >
            {revealed ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        <div
          className={cn(
            "rounded-[12px] border border-border bg-muted/50 px-3 py-2 font-mono text-sm",
            !revealed && "select-none tracking-widest"
          )}
        >
          {revealed ? REVEALED : MASKED}
        </div>
        <Link
          href="/settings?tab=billing"
          className="text-xs text-primary hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          Manage card
        </Link>
      </div>
    </DropdownMenuItem>
  );
}
