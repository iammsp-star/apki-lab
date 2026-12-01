"use client";

import { cn } from "@/lib/utils";

const STEPS: { id: string; label: string }[] = [
  { id: "BOOKED", label: "Booking" },
  { id: "PARTNER_ASSIGNED", label: "Partner" },
  { id: "ON_THE_WAY", label: "Raaste mein" },
  { id: "SAMPLE_COLLECTED", label: "Sample" },
  { id: "TESTING_IN_LAB", label: "Testing" },
  { id: "DOCTOR_VERIFIED", label: "Doctor verified" },
  { id: "REPORT_READY", label: "Report ready" },
];

const STEP_INDEX: Record<string, number> = Object.fromEntries(
  STEPS.map((s, i) => [s.id, i]),
);

interface StepperProps {
  currentStep: string;
}

export function Stepper({ currentStep }: StepperProps) {
  const current = STEP_INDEX[currentStep] ?? 0;

  return (
    <div className="flex w-full items-center gap-1">
      {STEPS.map((step, i) => {
        const isDone = i < current;
        const isActive = i === current;
        return (
          <div
            key={step.id}
            className="flex-1 flex flex-col items-center gap-1 relative"
          >
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all shadow-sm z-10",
                isDone
                  ? "bg-emerald-600 border-emerald-600 text-white"
                  : isActive
                    ? "bg-primary border-primary text-white shadow-md ring-2 ring-primary-200"
                    : "bg-slate-100 border-slate-200 text-slate-400",
              )}
            >
              {isDone ? "✓" : String(i + 1)}
            </div>
            <span className={cn("text-[10px] font-medium leading-none", isActive ? "text-primary" : "text-slate-500")}>
              {step.label}
            </span>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  "absolute -inset-0.5 h-px flex items-center",
                  isDone ? "bg-emerald-400" : "bg-slate-200",
                )}
              >
                <div className="h-full w-full" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
