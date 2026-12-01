import { flagColor } from "@/lib/utils";
import type { Flag } from "@/types";

export function StatusPill({ step }: { step: string }) {
  return (
    <span
      className={`status-pill ${step === "BOOKED" || step === "PARTNER_ASSIGNED" ? "border-amber-200 bg-amber-50 text-amber-700" : step === "ON_THE_WAY" || step === "TESTING_IN_LAB" ? "border-blue-200 bg-blue-50 text-blue-700" : step === "SAMPLE_COLLECTED" || step === "DOCTOR_VERIFIED" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-primary-200 bg-primary-50 text-primary-700"}`}
    >
      {step}
    </span>
  );
}

export function FlagPill({ flag }: { flag: Flag }) {
  return <span className={`status-pill ${flagColor(flag)}`}>{flag}</span>;
}
