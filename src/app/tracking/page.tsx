"use client";

"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Phone, MessageCircle, Play, Pause, AlertCircle } from "lucide-react";
import { store } from "@/lib/store";
import { useStore } from "@/lib/useStore";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/utils";
import { Stepper } from "@/components/Stepper";
import type { BookingStatus } from "@/types";

const simSteps: { step: BookingStatus; delay: number }[] = [
  { step: "PARTNER_ASSIGNED", delay: 1000 },
  { step: "ON_THE_WAY", delay: 2000 },
  { step: "SAMPLE_COLLECTED", delay: 3000 },
  { step: "TESTING_IN_LAB", delay: 4000 },
  { step: "DOCTOR_VERIFIED", delay: 5000 },
  { step: "REPORT_READY", delay: 6000 },
];

export default function TrackingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("booking") || store.bookings[0]?.id;
  const booking = useStore((s) => s.bookings.find((b) => b.id === bookingId));
  const partner = useStore((s) => (bookingId ? s.partner : null));

  const [sim, setSim] = useState<{ active: boolean; interval: ReturnType<typeof setInterval> | null }>({ active: false, interval: null });

  const startSim = useCallback(() => {
    setSim((prev) => ({ ...prev, active: true }));
    let i = 0;
    const iv = setInterval(() => {
      if (i >= simSteps.length) {
        clearInterval(iv);
        setSim((prev) => ({ ...prev, active: false, interval: null }));
        return;
      }
      store.updateBookingStatus(bookingId, simSteps[i].step);
      i++;
    }, 1500);
    setSim((prev) => ({ ...prev, interval: iv }));
  }, [bookingId]);

  const stopSim = useCallback(() => {
    if (sim.interval) clearInterval(sim.interval);
    setSim({ active: false, interval: null });
  }, [sim.interval]);

  useEffect(() => {
    return () => {
      if (sim.interval) clearInterval(sim.interval);
    };
  }, [sim.interval]);

  const etaMin = booking?.status === "ON_THE_WAY" ? 5 : booking?.status === "PARTNER_ASSIGNED" ? 12 : booking?.status === "BOOKED" ? 20 : 0;

  if (!booking) return <div className="min-h-screen flex items-center justify-center p-4">Booking nahi mila</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-100">
        <div className="max-w-[430px] mx-auto px-4 py-3 flex items-center gap-2">
          <button onClick={() => router.back()} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600">
            <span className="text-[10px]">←</span>
          </button>
          <div className="flex-1 flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white text-xs font-bold">AL</div>
            <span className="font-bold text-slate-900 text-sm tracking-tight">Aapki Lab</span>
          </div>
        </div>
      </div>

      <div className="max-w-[430px] mx-auto px-4 py-6 space-y-5">
        {/* Header */}
        <div className="clinical-card p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Appointment window</p>
              <p className="text-lg font-bold text-slate-900">
                {booking.scheduled_date} · {booking.time_slot} · {booking.collection_type === "HOME" ? "Ghar pe" : "Lab pe"}
              </p>
            </div>
            <span className="text-xs font-semibold px-2 py-1 rounded border bg-primary-50 border-primary-100 text-primary-700">
              #{booking.booking_number.slice(1)}
            </span>
          </div>

          <div className="mb-3">
            <p className="text-xs font-semibold text-slate-700 mb-2">Progress</p>
            <Stepper currentStep={booking.status} />
          </div>

          {booking.collection_type === "HOME" && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5" />
                <p className="text-xs text-amber-800 leading-snug">
                  <span className="font-semibold">Fasting reminder:</span> Kal raat 9:00 PM se paani chhodo — sample collection tak sirf paani.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Phlebotomist card */}
        {booking.collection_type === "HOME" && partner && (
          <div className="clinical-card p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned phlebotomist</p>
              <span className="text-xs font-semibold px-2 py-1 rounded border bg-emerald-50 border-emerald-100 text-emerald-700">
                Live · {etaMin} min door
              </span>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xl shadow-inner">
                {initials(partner.name)}
              </div>
              <div className="flex-1">
                <p className="font-bold text-slate-900 text-sm">{partner.name}</p>
                <div className="flex items-center gap-1 text-xs text-slate-600 mt-0.5">
                  <span className="text-yellow-500">★</span>
                  <span>{partner.rating}</span>
                  <span className="ml-1">· 42 pickups</span>
                </div>
              </div>
            </div>

            <div className="h-1 bg-slate-200 rounded-full overflow-hidden mb-3 relative">
              <div className="h-full bg-primary transition-all duration-1000" style={{ width: booking.status === "ON_THE_WAY" ? 65 : booking.status === "PARTNER_ASSIGNED" ? 30 : 90 }} />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 mb-4">
              <span>Lab</span>
              <span>Patient address</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => (window.location.href = `tel:${partner.phone}`)}
                className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                <Phone className="w-4 h-4" /> Call
              </button>
              <button
                onClick={() => {
                  window.location.href = `https://wa.me/${partner.phone.replace(/\s/g, "")}?text=Hi ${partner.name}, main booking #${booking.booking_number.slice(1)} ke liye taiyaar hun.`;
                }}
                className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 font-semibold text-sm hover:bg-emerald-100 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </button>
            </div>
          </div>
        )}

        {/* Security handshake OTP */}
        <div className="clinical-card p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Security handshake</p>
            <span className="text-xs font-semibold px-2 py-1 rounded border bg-primary-50 border-primary-100 text-primary-700">
              Share with partner
            </span>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600">Phlebotomist se ye OTP confirm karein:</p>
            <div className="flex gap-1">
              {booking.collection_otp.split("").map((d: string, i: number) => (
                <span
                  key={i}
                  className="w-8 h-8 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-xl font-mono font-bold text-slate-900 shadow-sm"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">Ye 4-digit code sirf aapke booked appointment ke liye valid hai.</p>
        </div>

        {/* Simulate progress demo button */}
        <div className="flex items-center gap-2">
          <button
            onClick={sim.active ? stopSim : startSim}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all",
              sim.active
                ? "bg-amber-100 border-amber-200 text-amber-800 hover:bg-amber-200"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50",
            )}
          >
            {sim.active ? (
              <span>
                <Pause className="w-4 h-4" /> Stop demo
              </span>
            ) : (
              <span>
                <Play className="w-4 h-4" /> Simulate partner progress
              </span>
            )}
          </button>
          {sim.active && <span className="text-xs text-slate-500">Demo mode live</span>}
        </div>
      </div>
    </div>
  );
}
