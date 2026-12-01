"use client";

import { useParams } from "next/navigation";
import { store } from "@/lib/store";
import { BookOpen, ShieldCheck, Download, Share2 } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
} from "recharts";
import { PDFDownloadLink, Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { formatTime, formatDateShort } from "@/lib/utils";

const styles = StyleSheet.create({
  page: { flexDirection: "column", backgroundColor: "#FFFFFF", padding: 40, fontFamily: "Helvetica" },
  header: { alignItems: "center", marginBottom: 20 },
  labName: { fontSize: 18, fontWeight: "bold", color: "#0F766E" },
  section: { marginTop: 20 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  cell: { fontSize: 11, color: "#333" },
  flagNormal: { color: "#059669", fontWeight: "bold" },
  flagAlert: { color: "#B91C1C", fontWeight: "bold" },
  footer: { marginTop: 30, fontSize: 9, color: "#666" },
});

export default function ReportPage() {
  const { id: bookingId } = useParams();
  const booking = store.bookings.find((b) => b.id === bookingId);
  const results = store.testResults.filter((r) => r.booking_id === bookingId);
  const member = store.familyMembers.find((m) => m.id === booking?.family_member_id);
  const latestLog = store.timelineLogs
    .filter((l) => l.booking_id === bookingId)
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp))
    .pop();

  if (!booking) return <div className="min-h-screen flex items-center justify-center p-4">Report nahi mila</div>;

  const categories = [...new Set(results.map((r) => r.test_id))].map((tid) => {
    const t = store.tests.find((t) => t.id === tid);
    return t?.name;
  }).filter(Boolean);

  const trendData = [
    { date: "Sep '25", value: 4.1 },
    { date: "Feb '26", value: 4.6 },
    { date: "Aug '26", value: 5.9 },
    { date: "Nov '26", value: 6.8 },
  ];

  const handleWhatsAppShare = () => {
    const text = `Aapki Lab: ${member?.name ?? "Patient"} ki report (#${booking.booking_number.slice(1)}) ready hai. TSH: ${results.find((r) => r.parameter_name === "TSH")?.value} µIU/mL (High). Download: aapkilab.app/report/${bookingId}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-100">
        <div className="max-w-[430px] mx-auto px-4 py-3 flex items-center gap-2">
          <button onClick={() => window.history.back()} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600">
            <span className="text-[10px]">←</span>
          </button>
          <div className="flex-1 flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white text-xs font-bold">AL</div>
            <span className="font-bold text-slate-900 text-sm tracking-tight">Aapki Lab</span>
          </div>
        </div>
      </div>

      <div className="max-w-[430px] mx-auto px-4 py-6 space-y-5">
        {/* Report header */}
        <div className="clinical-card p-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary-50 opacity-50 rounded-2xl" />
          <div className="relative z-10 flex flex-col items-start gap-1 mb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary" />
              <span className="text-xs font-bold text-primary tracking-wider uppercase">Aapki Lab</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-700">Doctor verified · {latestLog ? formatTime(latestLog.timestamp) : ""}</span>
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-900">{booking.booking_number}</p>
              <p className="text-xs text-slate-500">{member?.name ?? "Patient"} · {member?.age}y · {member?.relation}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-slate-900">{formatDateShort(booking.created_at)}</p>
              <p className="text-xs text-slate-500">{booking.collection_type === "HOME" ? "Home collection" : "Lab visit"}</p>
            </div>
          </div>
          <div className="relative z-10 mt-3 flex gap-2">
            {categories.map((c) => (
              <span key={c} className="text-[10px] px-2 py-1 rounded border border-slate-200 bg-white text-slate-600 font-medium">
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Results table */}
        <div className="clinical-card p-4">
          <p className="text-xs font-semibold text-slate-900 mb-3">Test parameters</p>
          <div className="space-y-2">
            {results.map((r) => {
              const test = store.tests.find((t) => t.id === r.test_id);
              return (
                <div key={r.id} className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-white">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">{r.parameter_name}</p>
                    <p className="text-[10px] text-slate-500">{test?.category ?? ""} · Ref: {r.min_range} – {r.max_range} {r.unit}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono font-bold text-slate-900">{r.value}</span>
                    <span className="text-[10px] text-slate-500">{r.unit}</span>
                    <FlagPill flag={r.flag} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trend chart */}
        <div className="clinical-card p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-slate-900">Purani reports · TSH trend</p>
            <span className="text-[10px] px-2 py-0.5 rounded border bg-emerald-50 border-emerald-100 text-emerald-700">Normal 0.4–4.0</span>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" stroke="#94A3B8" fontSize="10" />
                <YAxis stroke="#94A3B8" fontSize="10" domain={[0, "dataMax"]} />
                <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", fontSize: "11px" }} />
                <ReferenceArea y1={0.4} y2={4.0} fill="#10B981" fillOpacity="0.1" />
                <Line type="monotone" dataKey="value" stroke="#DC2626" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-[10px] text-slate-500">TSH badhta ja raha hai — doctor se salah lein.</p>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <PDFDownloadLink
            document={(
              <Document style={styles.page}>
                <Page size="A4" style={styles.page}>
                  <View style={styles.header}>
                    <Text style={styles.labName}>AAPKI LAB</Text>
                  </View>
                  <View style={styles.section}>
                    <Text style={styles.cell}>{booking.booking_number} — {member?.name}</Text>
                    <Text style={styles.cell}>{formatDateShort(booking.created_at)}</Text>
                  </View>
                  <View style={styles.section}>
                    {results.map((r) => (
                      <> 
                        <View style={styles.row}>
                          <Text style={styles.cell}>{r.parameter_name}</Text>
                          <Text style={styles.cell}>{r.value} {r.unit}</Text>
                          <Text style={styles.cell}>{r.min_range} – {r.max_range}</Text>
                        </View>
                      </>
                    ))}
                  </View>
                  <View style={styles.footer}>
                    <Text>Generated by Aapki Lab — Doctor Verified. Not a substitute for medical advice.</Text>
                  </View>
                </Page>
              </Document>
            )}
            fileName={`report-${booking.booking_number}.pdf`}
          >
            {({ url }: { url: string | null }) => (
              <button
                onClick={() => {
                  if (url) window.open(url, "_blank");
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                <Download className="w-4 h-4" /> PDF download
              </button>
            )}
          </PDFDownloadLink>
          <button
            onClick={handleWhatsAppShare}
            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 font-semibold text-sm hover:bg-emerald-100 transition-colors"
          >
            <Share2 className="w-4 h-4" /> Doctor ko bhejo
          </button>
        </div>
      </div>
    </div>
  );
}

function FlagPill({ flag }: { flag: string }) {
  const base = flag === "NORMAL" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : flag === "LOW" ? "border-amber-200 bg-amber-50 text-amber-700" : "border-crimson-200 bg-crimson-50 text-crimson-700";
  return <span className={`status-pill ${base}`}>{flag}</span>;
}
