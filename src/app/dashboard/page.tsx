"use client";

import { useStore } from "@/lib/useStore";
import { store } from "@/lib/store";
import { useState } from "react";
import { Clock, FileText, UserPlus, TrendingUp, Send, Download } from "lucide-react";
export const dynamic = "force-dynamic";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";
import { formatINR, formatTime } from "@/lib/utils";

export default function DashboardPage() {
  const [openResultEntry, setOpenResultEntry] = useState(false);

  // Subscribe so live booking updates from other screens re-render this dashboard
  useStore(() => store);

  const bookings = store.bookings;
  const today = new Date().toISOString().split("T")[0];
  const todayBookings = bookings.filter((b) => b.created_at.startsWith(today));
  const pendingReports = bookings.filter((b) => b.status !== "REPORT_READY" && b.status !== "COMPLETED");
  const { total, cash, upi, pending } = store.todayCollection;

  // Hourly load: 7 AM to 7 PM
  const hourly = Array.from({ length: 13 }, (_, i) => {
    const hour = 7 + i;
    const label = `${hour}:00`;
    const count = todayBookings.filter((b) => {
      const h = new Date(b.created_at).getHours();
      return h === hour;
    }).length;
    return { hour: label, count };
  });

  const slaQueue = [...pendingReports]
    .map((b) => {
      const sampleHour = new Date(b.created_at).getHours();
      const overdue = sampleHour < 12 && b.status !== "REPORT_READY";
      return { ...b, overdue };
    })
    .sort((a, b) => (b.overdue === a.overdue ? 0 : b.overdue ? -1 : 1));

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Malik Dashboard</h1>
          <p className="text-xs text-slate-500">Aaj ka hisaab — {new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</p>
        </div>
        <div className="flex gap-2">
          <button className="w-8 h-8 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50">
            <UserPlus className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <KPICard label="Today's patients" value={todayBookings.length} icon={<UserPlus className="w-5 h-5" />} accent="bg-blue-50 text-blue-600 border-blue-100" />
        <KPICard label="Total tests" value={store.totalTestsToday} icon={<TrendingUp className="w-5 h-5" />} accent="bg-emerald-50 text-emerald-600 border-emerald-100" />
        <KPICard label="Pending reports" value={pendingReports.length} icon={<Clock className="w-5 h-5" />} accent="bg-amber-50 text-amber-600 border-amber-100" />
      </div>

      {/* Financial card */}
      <div className="clinical-card p-5 mb-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Aaj ka hisaab</p>
            <p className="text-lg font-bold text-slate-900">Total collection</p>
          </div>
          <span className="text-xl font-bold text-slate-900">{formatINR(total)}</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <StatMini label="Cash" value={formatINR(cash)} accent="text-slate-700" />
          <StatMini label="UPI" value={formatINR(upi)} accent="text-emerald-600" />
          <StatMini label="Baaki (pending)" value={formatINR(pending)} accent="text-amber-600" />
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Baaki dues — WhatsApp UPI link bhejo</p>
          <div className="space-y-2">
            {store.pendingPatients.map((b) => {
              const member = store.familyMembers.find((m) => m.id === b.family_member_id);
              return (
                <div key={b.id} className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-white">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{member?.name ?? "Patient"}</p>
                    <p className="text-[10px] text-slate-500">{b.booking_number} · {formatINR(b.total_amount - b.paid_amount)} due</p>
                  </div>
                  <button
                    onClick={() => {
                      const phone = member ? "+919876543210" : store.patient.phone;
                      window.open(`https://wa.me/${phone}?text=Namaste ${member?.name ?? ""}, aapki lab payment baaki hai: ₹${b.total_amount - b.paid_amount}. Yahan se pay karein: https://rzp.io/l/aapkilab-${b.id}`, "_blank");
                    }}
                    className="text-[10px] px-2.5 py-1 rounded border border-emerald-200 bg-emerald-50 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors"
                  >
                    Send UPI link
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hourly sample load */}
        <div className="lg:col-span-2 clinical-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Hourly sample load</p>
              <p className="text-sm font-bold text-slate-900">7 AM – 7 PM</p>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded border bg-amber-50 border-amber-100 text-amber-700 font-bold">Peak 8–10 AM</span>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={hourly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="hour" stroke="#94A3B8" fontSize="10" tick={{ fontSize: 10 }} />
                <YAxis stroke="#94A3B8" fontSize="10" />
                <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", fontSize: "11px" }} />
                <Bar dataKey="count" fill="#0F766E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SLA queue */}
        <div className="clinical-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">SLA pending queue</p>
              <p className="text-sm font-bold text-slate-900">{slaQueue.length} reports</p>
            </div>
          </div>
          <div className="space-y-2">
            {slaQueue.slice(0, 6).map((b) => {
              const member = store.familyMembers.find((m) => m.id === b.family_member_id);
              const late = b.overdue;
              return (
                <div key={b.id} className={cn("flex items-center justify-between p-2.5 rounded-xl border transition-all", late ? "border-crimson-200 bg-crimson-50" : "border-emerald-200 bg-emerald-50")}>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">{member?.name ?? "Patient"} — {b.status.replace(/_/g, " ")}</p>
                    <p className="text-[10px] text-slate-500">{b.booking_number} · Sample {formatTime(b.created_at)}</p>
                  </div>
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded", late ? "bg-crimson/20 text-crimson-600 border border-crimson-200" : "bg-emerald/20 text-emerald-600 border border-emerald-200")}>
                    {late ? "2 ghante late" : "On-track"}
                  </span>
                </div>
              );
            })}
            {slaQueue.length === 0 && (
              <div className="text-center py-4 text-xs text-slate-500">Koi pending report nahi.</div>
            )}
          </div>
        </div>
      </div>

      {/* Result entry modal drawer */}
      {openResultEntry && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setOpenResultEntry(false)}>
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-100 flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <p className="text-sm font-bold text-slate-900">Lab staff — Result entry</p>
              <button onClick={() => setOpenResultEntry(false)} className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50">
                <span className="text-[10px]">✕</span>
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[10px] font-semibold text-slate-500 uppercase">Booking</label>
                <select className="mt-1 w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:ring-2 focus:ring-primary">
                  {store.bookings.map((b) => (
                    <option key={b.id} value={b.id}>{b.booking_number}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Parameter" className="px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                <input placeholder="Value" className="px-3 py-2 rounded-xl border border-slate-200 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Unit" className="px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                <select className="px-3 py-2 rounded-xl border border-slate-200 text-sm">
                  <option>NORMAL</option>
                  <option>HIGH</option>
                  <option>LOW</option>
                </select>
              </div>
              <button className="w-full btn-primary">Verify &amp; push to WhatsApp</button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center gap-3">
        <button onClick={() => setOpenResultEntry(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50">
          <FileText className="w-4 h-4" /> Enter result
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50">
          <Send className="w-4 h-4" /> Monthly export
        </button>
      </div>
    </div>
  );
}

function KPICard({ label, value, icon, accent }: { label: string; value: number; icon: React.ReactNode; accent: string }) {
  return (
    <div className="clinical-card p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
        <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center", accent)}>{icon}</div>
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function StatMini({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div>
      <p className="text-[10px] font-semibold text-slate-500 uppercase">{label}</p>
      <p className={`text-sm font-bold ${accent}`}>{value}</p>
    </div>
  );
}
