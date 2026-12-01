"use client";

import { useStore } from "@/lib/useStore";
import { store } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { Role } from "@/types";
import { User, ShieldCheck, Building2 } from "lucide-react";

const ROLE_ICONS: Record<string, React.ElementType> = {
  PATIENT: User,
  LAB_STAFF: ShieldCheck,
  OWNER: Building2,
};

export function RoleSwitcher() {
  const role = useStore((s) => s.role);

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/90 backdrop-blur-md px-3 py-1.5 shadow-lg ring-1 ring-slate-100">
      {["PATIENT", "LAB_STAFF", "OWNER"].map((r) => {
        const Icon = ROLE_ICONS[r];
        return (
          <button
            key={r}
            onClick={() => store.setRole(r as Role)}
            className={cn(
              "flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium transition-colors",
              role === r ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:bg-slate-100",
            )}
          >
            <Icon className="w-3 h-3" />
            {r === "PATIENT" ? "Patient" : r === "LAB_STAFF" ? "Staff" : "Malik"}
          </button>
        );
      })}
    </div>
  );
}
