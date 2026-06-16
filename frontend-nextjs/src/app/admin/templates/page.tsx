"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Loader2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { DesignTemplate } from "@/types";

const EMPTY: Partial<DesignTemplate> = { title: "", description: "", imageUrl: "", basePrice: 0, isActive: true };

export default function AdminTemplatesPage() {
  const [templates, setTemplates] = useState<DesignTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Partial<DesignTemplate> | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetch_ = async () => {
    setLoading(true);
    const r = await fetch("/api/templates");
    if (r.ok) setTemplates(await r.json());
    setLoading(false);
  };
  useEffect(() => { fetch_(); }, []);

  const uploadImage = async (file: File) => {
    setUploading(true);
    const fd = new FormData(); fd.append("file", file);
    const r = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await r.json();
    setUploading(false);
    setForm((f) => f ? { ...f, imageUrl: data.url } : f);
  };

  const save = async () => {
    if (!form) return;
    setSaving(true);
    const method = form.id ? "PATCH" : "POST";
    const url = form.id ? `/api/templates/${form.id}` : "/api/templates";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false);
    setForm(null);
    fetch_();
  };

  const del = async (id: string) => {
    if (!confirm("Xoá mẫu này?")) return;
    await fetch(`/api/templates/${id}`, { method: "DELETE" });
    fetch_();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold font-heading text-white">Mẫu Sản Phẩm</h1>
        <button onClick={() => setForm(EMPTY)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-all glow-cyan">
          <Plus className="w-4 h-4" /> Thêm mẫu
        </button>
      </div>

      {loading ? <div className="flex justify-center py-16"><Loader2 className="w-6 h-6 animate-spin text-cyan-400" /></div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.length === 0 && <p className="text-white/40 col-span-3 text-center py-16">Chưa có mẫu nào.</p>}
          {templates.map((t) => (
            <div key={t.id} className="rounded-2xl overflow-hidden bg-white/[0.03] border border-white/8">
              {t.imageUrl && <div className="relative aspect-video"><Image src={t.imageUrl} alt={t.title} fill className="object-cover" /></div>}
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm">{t.title}</h3>
                <p className="text-cyan-400 text-sm font-bold mt-1">{new Intl.NumberFormat("vi-VN").format(t.basePrice)}đ</p>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => setForm(t)} className="flex-1 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white text-xs flex items-center justify-center gap-1"><Pencil className="w-3 h-3" /> Sửa</button>
                  <button onClick={() => del(t.id)} className="flex-1 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center justify-center gap-1"><Trash2 className="w-3 h-3" /> Xoá</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {form && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#0d0d0f] border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-white">{form.id ? "Sửa" : "Thêm"} Mẫu</h2>
              <button onClick={() => setForm(null)}><X className="w-5 h-5 text-white/50" /></button>
            </div>
            <div className="space-y-4">
              <div><Label className="text-white/70 mb-1 block text-sm">Tên mẫu</Label><Input value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-white/5 border-white/10 text-white" /></div>
              <div><Label className="text-white/70 mb-1 block text-sm">Mô tả</Label><Textarea value={form.description ?? ""} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="bg-white/5 border-white/10 text-white resize-none" /></div>
              <div><Label className="text-white/70 mb-1 block text-sm">Giá khởi điểm (VNĐ)</Label><Input type="number" value={form.basePrice ?? 0} onChange={(e) => setForm({ ...form, basePrice: +e.target.value })} className="bg-white/5 border-white/10 text-white" /></div>
              <div>
                <Label className="text-white/70 mb-1 block text-sm">Ảnh</Label>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f); }} />
                <div className="flex gap-2">
                  <Input value={form.imageUrl ?? ""} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="URL hoặc upload" className="bg-white/5 border-white/10 text-white flex-1" />
                  <button onClick={() => fileRef.current?.click()} disabled={uploading} className="px-3 bg-white/5 border border-white/10 text-white/60 hover:text-white rounded-lg text-sm">
                    {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Upload"}
                  </button>
                </div>
              </div>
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

