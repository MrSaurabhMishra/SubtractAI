"use client";

import Image from "next/image";
import { getServiceLogoUrl, getServiceInitial } from "@/lib/logo";
import { cn } from "@/lib/utils";

export function ServiceLogo({
  serviceName,
  logoUrl,
  className,
  size = 40,
}: {
  serviceName: string;
  logoUrl?: string | null;
  className?: string;
  size?: number;
}) {
  const url = getServiceLogoUrl(serviceName, logoUrl);
  const initial = getServiceInitial(serviceName);

  if (url) {
    return (
      <span
        className={cn("flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted", className)}
        style={{ width: size, height: size }}
      >
        <Image
          src={url}
          alt={serviceName}
          width={size}
          height={size}
          className="object-cover"
          unoptimized
          onError={(e) => {
            e.currentTarget.style.display = "none";
            const fallback = e.currentTarget.nextElementSibling as HTMLElement;
            if (fallback) fallback.classList.remove("hidden");
          }}
        />
        <span className="hidden size-full items-center justify-center bg-primary/20 text-sm font-semibold text-primary">
          {initial}
        </span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold text-primary",
        className
      )}
      style={{ width: size, height: size }}
    >
      {initial}
    </span>
  );
}
