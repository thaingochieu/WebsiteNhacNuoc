"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Loader2, X, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { GradientBadge } from "@/components/shared/GradientBadge";
import type { Project } from "@/types";

const EMPTY: Partial<Project> = { title: "", location: "", category: "HOME", year: new Date().getFullYear(), thumbnailUrl: "", mediaUrls: [], description: "" };

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Partial<Project> | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetch_ = async () => {
    setLoading(true);
    const r = await fetch("/api/projects");
    if (r.ok) setProjects(await r.json());
    setLoading(false);
  };
  useEffect(() => { fetch_(); }, []);

  const uploadFile = async (file: File): Promise<string> => {
    setUploading(true);
    const fd = new FormData(); fd.append("file", file);
    const r = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await r.json();
    setUploading(false);
    return data.url;
  };

  const save = async () => {
    if (!form) return;
    setSaving(true);
    const method = form.id ? "PATCH" : "POST";
    const url = form.id ? `/api/projects/${form.id}` : "/api/projects";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false);
    setForm(null);
    fetch_();
  };

  const del = async (id: string) => {
    if (!confirm("Xoá dự án này?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    fetch_();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold font-heading text-white">Dự Án</h1>
        <button onClick={() => setForm(EMPTY)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-all glow-cyan">
          <Plus className="w-4 h-4" /> Thêm dự án
        </button>
      </div>

      {loading ? <div className="flex justify-center py-16"><Loader2 className="w-6 h-6 animate-spin text-cyan-400" /></div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div key={p.id} className="rounded-2xl overflow-hidden bg-white/[0.03] border border-white/8">
              {p.thumbnailUrl && (
                <div className="relative aspect-video">
                  <Image src={p.thumbnailUrl} alt={p.title} fill className="object-cover" />
                </div>
              )}
              <div className="p-4">
                <GradientBadge label={p.category} />
                <h3 className="text-white font-semibold mt-1 text-sm">{p.title}</h3>
                <div className="flex items-center gap-1 text-white/40 text-xs mt-0.5"><MapPin className="w-3 h-3" />{p.location} · {p.year}</div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => setForm(p)} className="flex-1 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white text-xs flex items-center justify-center gap-1">
                    <Pencil className="w-3 h-3" /> Sửa
                  </button>
                  <button onClick={() => del(p.id)} className="flex-1 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 text-xs flex items-center justify-center gap-1">
                    <Trash2 className="w-3 h-3" /> Xoá
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form Modal */}
      {form && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#0d0d0f] border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-white">{form.id ? "Sửa" : "Thêm"} Dự Án</h2>
              <button onClick={() => setForm(null)}><X className="w-5 h-5 text-white/50" /></button>
            </div>
            <div className="space-y-4">
              <div><Label className="text-white/70 mb-1 block text-sm">Tên dự án</Label><Input value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-white/5 border-white/10 text-white" /></div>
              <div><Label className="text-white/70 mb-1 block text-sm">Địa điểm</Label><Input value={form.location ?? ""} onChange={(e) => setForm({ ...form, location: e.target.value })} className="bg-white/5 border-white/10 text-white" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label className="text-white/70 mb-1 block text-sm">Loại hình</Label>
                  <select value={form.category ?? "HOME"} onChange={(e) => setForm({ ...form, category: e.target.value as Project["category"] })} className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white rounded-lg text-sm focus:outline-none">
                    {["HOME","RESORT","PARK","COMMERCIAL"].map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div><Label className="text-white/70 mb-1 block text-sm">Năm</Label><Input type="number" value={form.year ?? 2025} onChange={(e) => setForm({ ...form, year: +e.target.value })} className="bg-white/5 border-white/10 text-white" /></div>
              </div>
              <div>
                <Label className="text-white/70 mb-1 block text-sm">Ảnh bìa</Label>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const url = await uploadFile(f); setForm({ ...form, thumbnailUrl: url }); }}} />
                <div className="flex gap-2">
                  <Input value={form.thumbnailUrl ?? ""} onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })} placeholder="URL ảnh hoặc upload" className="bg-white/5 border-white/10 text-white flex-1" />
                  <button onClick={() => fileRef.current?.click()} disabled={uploading} className="px-3 py-2 bg-white/5 border border-white/10 text-white/60 hover:text-white rounded-lg text-sm">
                    {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Upload"}
                  </button>
                </div>
              </div>
              <div><Label className="text-white/70 mb-1 block text-sm">Mô tả</Label><Textarea value={form.description ?? ""} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="bg-white/5 border-white/10 text-white resize-none" /></div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setForm(null)} className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/60 text-sm">Huỷ</button>
                <button onClick={save} disabled={saving} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 text-white font-semibold text-sm glow-cyan disabled:opacity-60 flex items-center justify-center gap-2">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null} Lưu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

