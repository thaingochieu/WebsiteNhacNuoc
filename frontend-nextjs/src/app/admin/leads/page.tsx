"use client";
import { useState, useEffect } from "react";
import { Loader2, Phone, MapPin, Calendar, ChevronDown } from "lucide-react";
import type { Lead } from "@/types";

const STATUS_CONFIG = {
  PENDING: { label: "Chờ xử lý", color: "bg-yellow-500/15 text-yellow-300 border-yellow-500/20" },
  CONTACTED: { label: "Đã liên hệ", color: "bg-blue-500/15 text-blue-300 border-blue-500/20" },
  DONE: { label: "Hoàn thành", color: "bg-green-500/15 text-green-300 border-green-500/20" },
};

const SERVICE_LABELS: Record<string, string> = {
  DEVICE_ONLY: "Mua thiết bị",
  READY_MADE: "Mẫu sẵn",
  CUSTOM_AZ: "Trọn gói A-Z",
};

const AREA_LABELS: Record<string, string> = {
  SMALL: "< 5m²",
  MEDIUM: "5–20m²",
  LARGE: "> 20m²",
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");

  const fetchLeads = async () => {
    setLoading(true);
    const url = filter === "ALL" ? "/api/leads" : `/api/leads?status=${filter}`;
    const res = await fetch(url);
    if (res.ok) setLeads(await res.json());
    setLoading(false);
  };

  useEffect(() => { fetchLeads(); }, [filter]);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchLeads();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold font-heading text-white">Yêu Cầu Báo Giá</h1>
        <div className="flex gap-2">
          {["ALL", "PENDING", "CONTACTED", "DONE"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === s ? "bg-cyan-500 text-white" : "bg-white/5 border border-white/10 text-white/60 hover:text-white"
              }`}
            >
              {s === "ALL" ? "Tất cả" : STATUS_CONFIG[s as keyof typeof STATUS_CONFIG]?.label ?? s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 className="w-6 h-6 animate-spin text-cyan-400" /></div>
      ) : leads.length === 0 ? (
        <div className="text-center py-16 text-white/40">Chưa có yêu cầu báo giá nào.</div>
      ) : (
        <div className="space-y-3">
          {leads.map((lead) => (
            <div key={lead.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-white/12 transition-all">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-white font-semibold">{lead.fullName}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs border ${STATUS_CONFIG[lead.status as keyof typeof STATUS_CONFIG]?.color}`}>
                      {STATUS_CONFIG[lead.status as keyof typeof STATUS_CONFIG]?.label ?? lead.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-white/50">
                    <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-cyan-500" />{lead.phone}</span>
                    {lead.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-cyan-500" />{lead.location}</span>}
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{new Date(lead.createdAt).toLocaleString("vi-VN")}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-white/5 rounded text-xs text-white/50">{SERVICE_LABELS[lead.serviceType] ?? lead.serviceType}</span>
                    <span className="px-2 py-0.5 bg-white/5 rounded text-xs text-white/50">{AREA_LABELS[lead.areaSize] ?? lead.areaSize}</span>
                    {lead.estimatedCost && (
                      <span className="px-2 py-0.5 bg-cyan-500/10 rounded text-xs text-cyan-400">
                        ~{new Intl.NumberFormat("vi-VN").format(lead.estimatedCost)}đ
                      </span>
                    )}
                  </div>
                  {lead.note && <p className="mt-2 text-white/40 text-sm italic">"{lead.note}"</p>}
                </div>
                <div className="relative">
                  <select
                    value={lead.status}
                    onChange={(e) => updateStatus(lead.id, e.target.value)}
                    className="appearance-none pl-3 pr-8 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm cursor-pointer hover:border-white/20 focus:outline-none"
                  >
                    <option value="PENDING">Chờ xử lý</option>
                    <option value="CONTACTED">Đã liên hệ</option>
                    <option value="DONE">Hoàn thành</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

