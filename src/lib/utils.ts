import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string, locale: string = "en"): string {
  return new Date(dateStr).toLocaleDateString(locale === "hi" ? "hi-IN" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function daysUntil(dateStr: string): number {
  const d = new Date(dateStr);
  d.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function isWasting(lastUsed: string | null): boolean {
  if (!lastUsed) return true;
  const diff = Math.floor(
    (Date.now() - new Date(lastUsed).getTime()) / (1000 * 60 * 60 * 24)
  );
  return diff >= 7;
}

export function isWasting30(lastUsed: string | null): boolean {
  if (!lastUsed) return true;
  const diff = Math.floor(
    (Date.now() - new Date(lastUsed).getTime()) / (1000 * 60 * 60 * 24)
  );
  return diff >= 30;
}
