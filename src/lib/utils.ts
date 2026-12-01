import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Flag } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateShort(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
  });
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function statusColor(step: string): string {
  switch (step) {
    case "BOOKED":
    case "PARTNER_ASSIGNED":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "ON_THE_WAY":
      return "border-blue-200 bg-blue-50 text-blue-700";
    case "SAMPLE_COLLECTED":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "TESTING_IN_LAB":
      return "border-blue-200 bg-blue-50 text-blue-700";
    case "DOCTOR_VERIFIED":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "REPORT_READY":
    case "COMPLETED":
      return "border-primary-200 bg-primary-50 text-primary-700";
    default:
      return "border-slate-200 bg-slate-50 text-slate-700";
  }
}

export function flagColor(flag: Flag): string {
  switch (flag) {
    case "NORMAL":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "LOW":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "HIGH":
      return "border-crimson-200 bg-crimson-50 text-crimson-700";
    default:
      return "border-slate-200 bg-slate-50 text-slate-700";
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
