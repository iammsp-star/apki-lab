"use client";

import { store } from "@/lib/store";
import { User, Phone, Settings } from "lucide-react";

export default function ProfilePage() {
  const patient = store.patient;
  const members = store.familyMembers;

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
        <div className="clinical-card p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center text-primary text-2xl font-bold shadow-inner">
              {patient.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-900 text-sm">{patient.name}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <Phone className="w-3 h-3" /> {patient.phone}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl border border-slate-100 bg-white">
              <p className="text-[10px] font-semibold text-slate-500 uppercase">Total bookings</p>
              <p className="text-sm font-bold text-slate-900">{store.bookings.length}</p>
            </div>
            <div className="p-3 rounded-xl border border-slate-100 bg-white">
              <p className="text-[10px] font-semibold text-slate-500 uppercase">Family members</p>
              <p className="text-sm font-bold text-slate-900">{members.length}</p>
            </div>
          </div>
        </div>

        <div className="clinical-card p-4">
          <p className="text-xs font-semibold text-slate-900 mb-3 uppercase tracking-wider">Family members</p>
          <div className="space-y-2">
            {members.map((m) => (
              <div key={m.id} className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-white">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs">
                    {m.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{m.name}</p>
                    <p className="text-[10px] text-slate-500">{m.age}y · {m.relation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="clinical-card p-4">
          <p className="text-xs font-semibold text-slate-900 mb-3 uppercase tracking-wider">Settings</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-white">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-700">Language: English / Hindi</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded border bg-primary-50 border-primary-100 text-primary-700 font-bold">EN</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-white">
              <Settings className="w-4 h-4 text-slate-500" />
              <span className="text-sm text-slate-700">Notifications</span>
            </div>
          </div>
        </div>

        <button className="w-full py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 transition-colors">
          Log out
        </button>
      </div>
    </div>
  );
}
