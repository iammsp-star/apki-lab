"use client";

import { useStore } from "@/lib/useStore";
import { store } from "@/lib/store";
import Link from "next/link";
import { FileText, MessageCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatTime, formatDateShort } from "@/lib/utils";

const STEP_LABELS: Record<string, string> = {
  BOOKED: "Booked",
  PARTNER_ASSIGNED: "Partner assigned",
  ON_THE_WAY: "Raaste mein",
  SAMPLE_COLLECTED: "Sample mila",
  TESTING_IN_LAB: "Test chal raha hai",
  DOCTOR_VERIFIED: "Doctor ne check kiya",
  REPORT_READY: "Report ready",
  COMPLETED: "Completed",
};

export default function ReportsPage() {
  const bookings = useStore((s) => s.bookings);

  const latestWhatsApp = store.whatsappLogs[0];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-100">
        <div className="max-w-[430px] mx-auto px-4 py-3 flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white text-xs font-bold">AL</div>
            <span className="font-bold text-slate-900 text-sm tracking-tight">Aapki Lab</span>
          </div>
          <Link href="/booking" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50">
            <FileText className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="max-w-[430px] mx-auto px-4 py-6 space-y-5">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Your reports</h2>

        {bookings.map((b) => {
          const logs = store.timelineLogs.filter((l) => l.booking_id === b.id).sort((a, b2) => a.timestamp.localeCompare(b2.timestamp));
          return (
            <div key={b.id} className="clinical-card p-4 overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs font-bold text-slate-900">{b.booking_number}</p>
                  <p className="text-xs text-slate-500">{b.collection_type === "HOME" ? "Ghar pe collection" : "Lab visit"} · {b.time_slot}</p>
                </div>
                <span className={cn("text-xs font-semibold px-2 py-1 rounded border", statusColorMap(b.status))}>
                  {b.status.replace(/_/g, " ")}
                </span>
              </div>

              <div className="mb-3">
                <p className="text-xs font-semibold text-slate-500 mb-1">Tests ({b.total_amount})</p>
                <div className="flex gap-2">
                  {store.testResults.filter((r) => r.booking_id === b.id).map((r) => (
                    <span key={r.id} className="text-[10px] px-2 py-1 rounded border border-slate-200 bg-white text-slate-600">
                      {r.parameter_name}
                    </span>
                  ))}
                </div>
              </div>

              {/* WhatsApp preview */}
              {latestWhatsApp && latestWhatsApp.booking_id === b.id && (
                <div className="mb-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span className="text-[10px] font-semibold text-emerald-800">WhatsApp update</span>
                  </div>
                  <p className="text-xs text-emerald-800">{latestWhatsApp.message}</p>
                  {b.status === "REPORT_READY" && (
                    <Link href={`/reports/${b.id}`} className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 underline decoration-emerald-200">
                      Report download <span>→</span>
                    </Link>
                  )}
                </div>
              )}

              {/* Timeline */}
              <div className="relative ml-2">
                <div className="absolute left-1 top-2 bottom-2 w-px bg-slate-200" />
                {logs.map((log, i) => {
                  const isLast = i === logs.length - 1;
                  return (
                    <div key={log.id} className="relative mb-6 pl-6 last:mb-0">
                      <div className="absolute left-[-4px] top-1 w-3 h-3 rounded-full border-2 bg-white z-10" />
                      <div className={cn("absolute left-0 top-1 w-2.5 h-2.5 rounded-full border border-slate-300", isLast ? "bg-emerald-500 border-emerald-500" : "bg-slate-100 border-slate-300")} />
                      <p className="text-sm font-medium text-slate-900">{STEP_LABELS[log.step] || log.step}</p>
                      <p className="text-xs text-slate-500">{formatTime(log.timestamp)} · {formatDateShort(log.timestamp)}</p>
                      {log.whatsapp_sent && (
                        <span className="text-[10px] flex items-center gap-1 mt-0.5 text-emerald-600">
                          <CheckCircle2 className="w-3 h-3" /> WhatsApp ✓
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function statusColorMap(status: string): string {
  switch (status) {
    case "REPORT_READY":
    case "COMPLETED":
      return "bg-primary-50 border-primary-100 text-primary-700";
    case "TESTING_IN_LAB":
    case "DOCTOR_VERIFIED":
      return "bg-blue-50 border-blue-100 text-blue-700";
    case "SAMPLE_COLLECTED":
      return "bg-emerald-50 border-emerald-100 text-emerald-700";
    case "ON_THE_WAY":
    case "PARTNER_ASSIGNED":
      return "bg-amber-50 border-amber-100 text-amber-700";
    default:
      return "bg-slate-50 border-slate-100 text-slate-700";
  }
}
