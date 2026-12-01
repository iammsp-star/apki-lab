"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Upload, Send, AlertCircle, CheckCircle2 } from "lucide-react";
import { store } from "@/lib/store";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

const POPULAR = [
  { id: "test_1", name: "CBC (Complete Blood Count)", price: 300, tats: "6 hrs", fasting: false },
  { id: "test_2", name: "Thyroid Profile (T3, T4, TSH)", price: 550, tats: "Same day", fasting: false },
  { id: "test_3", name: "Sugar (Fasting)", price: 100, tats: "4 hrs", fasting: true, fastingNote: "10–12 hrs fasting" },
  { id: "test_4", name: "Lipid Profile", price: 600, tats: "8 hrs", fasting: true, fastingNote: "Fasting required" },
  { id: "pkg_1", name: "Full Body Checkup", price: 2499, tats: "24 hrs", fasting: true, fastingNote: "10–12 hrs fasting", type: "Package" },
  { id: "test_5", name: "Vitamin D", price: 1200, tats: "24 hrs", fasting: false },
];

const TIME_SLOTS = ["6–7 AM", "7–8 AM", "8–9 AM", "9–10 AM"];

export default function BookingPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [collectionType, setCollectionType] = useState<"LAB" | "HOME">("LAB");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [prescription, setPrescription] = useState<File | null>(null);
  const [paymentMode, setPaymentMode] = useState<"UPI" | "PENDING">("UPI");
  const [confirming, setConfirming] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "info" } | null>(null);

  const homeFee = collectionType === "HOME" ? 100 : 0;
  const testsTotal = selected.reduce((sum, id) => sum + (POPULAR.find((t) => t.id === id)?.price ?? 0), 0);
  const total = testsTotal + homeFee;

  const filtered = POPULAR.filter((t) =>
    t.name.toLowerCase().includes(query.toLowerCase()),
  );

  const minDate = new Date().toISOString().split("T")[0];

  const handleConfirm = async () => {
    if (selected.length === 0) {
      setToast({ msg: "Kam se kam ek test select karein", type: "info" });
      return;
    }
    if (!date) {
      setToast({ msg: "Date select karein", type: "info" });
      return;
    }
    if (!timeSlot) {
      setToast({ msg: "Time slot select karein", type: "info" });
      return;
    }

    setConfirming(true);
    await new Promise((r) => setTimeout(r, 800));

    store.bookTests({
      familyMemberId: "fm_1",
      collectionType,
      timeSlot,
      scheduledDate: date,
      testIds: selected,
      prescriptionUrl: prescription ? URL.createObjectURL(prescription) : null,
      paymentMode,
    });

    setConfirming(false);
    setToast({
      msg: collectionType === "HOME"
        ? `Booking confirm! Phlebotomist aa raha hai. OTP bana liya hai.`
        : "Booking confirm! Lab mein sample dein.",
      type: "success",
    });

    setTimeout(() => {
      router.push(`/tracking?booking=${store.bookings[0].id}`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-100">
        <div className="max-w-[430px] mx-auto px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white text-xs font-bold">
              AL
            </div>
            <span className="font-bold text-slate-900 text-sm tracking-tight">Aapki Lab</span>
          </div>
          <div className="mt-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Test ya package search karein..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[430px] mx-auto px-4 py-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Popular tests & packages</h2>
          <span className="text-xs text-slate-500">{POPULAR.length} available</span>
        </div>

        <div className="grid gap-3">
          {filtered.map((t) => {
            const isSel = selected.includes(t.id);
            return (
              <button
                key={t.id}
                onClick={() =>
                  setSelected((prev) =>
                    prev.includes(t.id) ? prev.filter((x) => x !== t.id) : [...prev, t.id],
                  )
                }
                className={cn(
                  "flex items-center justify-between p-3 rounded-xl border transition-all",
                  isSel
                    ? "border-primary bg-primary-50 shadow-sm"
                    : "border-slate-200 bg-white hover:bg-slate-50",
                )}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium text-slate-900 text-sm">{t.name}</span>
                    {t.fasting && (
                      <span className="text-[10px] px-2 py-0.5 rounded border border-amber-200 bg-amber-50 text-amber-700 font-semibold">
                        {t.fastingNote}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t.tats} turnaround · {t.type ? t.type : "Test"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{formatINR(t.price)}</span>
                  <div className={cn("w-5 h-5 rounded-full border transition-all", isSel ? "bg-primary border-primary" : "border-slate-200")}>
                    {isSel && <CheckCircle2 className="w-2.5 h-2.5 text-white fill-white" />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="clinical-card p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-slate-900">Collection mode</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setCollectionType("LAB")}
              className={cn(
                "flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all",
                collectionType === "LAB"
                  ? "bg-primary-50 border-primary shadow-sm"
                  : "bg-white border-slate-200 hover:bg-slate-50",
              )}
            >
              <MapPin className="w-4 h-4" />
              <span className="text-xs font-medium">Lab pe aaunga</span>
              <span className="text-[10px] text-slate-500">Free</span>
            </button>
            <button
              onClick={() => setCollectionType("HOME")}
              className={cn(
                "flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all",
                collectionType === "HOME"
                  ? "bg-primary-50 border-primary shadow-sm"
                  : "bg-white border-slate-200 hover:bg-slate-50",
              )}
            >
              <MapPin className="w-4 h-4" />
              <span className="text-xs font-medium">Ghar pe</span>
              <span className="text-[10px] text-slate-500">+₹100</span>
            </button>
          </div>
        </div>

        <div className="clinical-card p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-slate-900">Slot picker</span>
          </div>
          <div className="flex gap-2 mb-3">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={minDate}
              className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:ring-2 focus:ring-primary"
            />
            <span className="text-xs text-slate-500 self-end">Aaj se book karein</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {TIME_SLOTS.map((slot) => {
              const active = timeSlot === slot;
              return (
                <button
                  key={slot}
                  onClick={() => setTimeSlot(slot)}
                  className={cn(
                    "flex-1 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all",
                    active
                      ? "bg-primary border-primary text-white shadow-sm"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50",
                  )}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <div className="clinical-card p-4 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-slate-900">Prescription (optional)</span>
          </div>
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-slate-300 transition-colors group">
            <Upload className="w-5 h-5 text-slate-400 group-hover:text-primary mb-1" />
            <p className="text-xs text-slate-600">Doctor ki prescription upload karein</p>
            <input
              type="file"
              accept="image/*,.pdf"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) setPrescription(e.target.files[0]);
              }}
            />
            <button
              onClick={() => {
                // trigger file input
              }}
              className="text-xs text-primary font-medium underline decoration-primary decoration-2 hover:opacity-80"
            >
              Browse files
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setPaymentMode("UPI")}
              className={cn(
                "p-3 rounded-xl border transition-all flex items-center gap-2 justify-center",
                paymentMode === "UPI"
                  ? "bg-primary-50 border-primary shadow-sm"
                  : "bg-white border-slate-200",
              )}
            >
              <Send className="w-4 h-4" />
              <span className="text-xs font-medium">Pay Online (UPI)</span>
            </button>
            <button
              onClick={() => setPaymentMode("PENDING")}
              className={cn(
                "p-3 rounded-xl border transition-all flex items-center gap-2 justify-center",
                paymentMode === "PENDING"
                  ? "bg-amber-50 border-amber shadow-sm"
                  : "bg-white border-slate-200",
              )}
            >
              <AlertCircle className="w-4 h-4" />
              <span className="text-xs font-medium">Pay at collection</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky checkout bar */}
      <div className="sticky bottom-[90px] z-30 w-full">
        <div className="max-w-[430px] mx-auto px-4 pb-4">
          <div className="clinical-card p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Order summary</span>
              <span className="text-sm font-bold text-slate-900">
                {selected.length} test{selected.length > 1 ? "s" : ""} ·
                {collectionType === "HOME" ? "Ghar pe (+₹100)" : "Lab pe (free)"}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-sm text-slate-600">Total payable</span>
              <span className="text-xl font-bold text-slate-900">{formatINR(total)}</span>
            </div>
          </div>
          <button
            onClick={handleConfirm}
            disabled={confirming || selected.length === 0 || !date || !timeSlot}
            className={cn(
              "w-full rounded-xl py-4 text-lg font-semibold transition-all disabled:opacity-50 disabled:pointer-events-none shadow-md",
              confirming || selected.length === 0 || !date || !timeSlot
                ? "bg-slate-200 text-slate-400"
                : "bg-primary text-white hover:bg-primary-600",
            )}
          >
            {confirming ? "Book ho raha hai..." : "Book karein"}
          </button>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-xl border bg-white px-4 py-3 shadow-xl ring-1 ring-slate-100 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {toast.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          ) : (
            <AlertCircle className="w-5 h-5 text-amber-600" />
          )}
          <span className="text-sm font-medium text-slate-900">{toast.msg}</span>
        </div>
      )}
    </div>
  );
}
