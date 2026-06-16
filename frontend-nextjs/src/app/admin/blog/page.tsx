"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Loader2, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Post } from "@/types";

const EMPTY: Partial<Post> = { title: "", slug: "", summary: "", content: "", coverImageUrl: "", tags: [], isPublished: false };

function toSlug(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Partial<Post> | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetch_ = async () => {
    setLoading(true);
    const r = await fetch("/api/posts");
    if (r.ok) setPosts(await r.json());
    setLoading(false);
  };
  useEffect(() => { fetch_(); }, []);

  const uploadCover = async (file: File) => {
    setUploading(true);
    const fd = new FormData(); fd.append("file", file);
    const r = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await r.json();
    setUploading(false);
    setForm((f) => f ? { ...f, coverImageUrl: data.url } : f);
  };

  const save = async () => {
    if (!form) return;
    setSaving(true);
    const payload = { ...form };
    if (payload.isPublished && !payload.publishedAt) payload.publishedAt = new Date().toISOString();
    const method = form.id ? "PATCH" : "POST";
    const url = form.id ? `/api/posts/${form.slug}` : "/api/posts";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSaving(false);
    setForm(null);
    fetch_();
  };

  const del = async (slug: string) => {
    if (!confirm("Xoá bài viết này?")) return;
    await fetch(`/api/posts/${slug}`, { method: "DELETE" });
    fetch_();
  };

  const togglePublish = async (post: Post) => {
    await fetch(`/api/posts/${post.slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !post.isPublished, publishedAt: !post.isPublished ? new Date().toISOString() : post.publishedAt }),
    });
    fetch_();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold font-heading text-white">Blog</h1>
        <button onClick={() => setForm(EMPTY)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-white text-sm font-semibold hover:bg-cyan-400 transition-all glow-cyan">
          <Plus className="w-4 h-4" /> Viết bài mới
        </button>
      </div>

      {loading ? <div className="flex justify-center py-16"><Loader2 className="w-6 h-6 animate-spin text-cyan-400" /></div> : (
        <div className="space-y-3">
          {posts.length === 0 && <div className="text-center py-16 text-white/40">Chưa có bài viết nào.</div>}
          {posts.map((p) => (
            <div key={p.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/8 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3 min-w-0">
                {p.coverImageUrl && (
                  <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0">
                    <Image src={p.coverImageUrl} alt={p.title} fill className="object-cover" />
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="text-white font-medium text-sm truncate">{p.title}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${p.isPublished ? "bg-green-500/15 text-green-400" : "bg-white/5 text-white/40"}`}>
                      {p.isPublished ? "Đã đăng" : "Nháp"}
                    </span>
                    <span className="text-white/30 text-xs">{new Date(p.createdAt).toLocaleDateString("vi-VN")}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => togglePublish(p)} className={`px-3 py-1.5 rounded-lg text-xs border transition-all ${p.isPublished ? "bg-white/5 border-white/10 text-white/60 hover:bg-white/10" : "bg-green-500/10 border-green-500/20 text-green-400 hover:bg-green-500/20"}`}>
                  {p.isPublished ? "Ẩn" : "Đăng"}
                </button>
                <button onClick={() => setForm(p)} className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white"><Pencil className="w-3.5 h-3.5" /></button>
                <button onClick={() => del(p.slug)} className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {form && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#0d0d0f] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-white">{form.id ? "Sửa" : "Bài viết mới"}</h2>
              <button onClick={() => setForm(null)}><X className="w-5 h-5 text-white/50" /></button>
            </div>
            <div className="space-y-4">
              <div><Label className="text-white/70 mb-1 block text-sm">Tiêu đề</Label>
                <Input value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value, slug: form.id ? form.slug : toSlug(e.target.value) })} className="bg-white/5 border-white/10 text-white" />
              </div>
              <div><Label className="text-white/70 mb-1 block text-sm">Slug (URL)</Label><Input value={form.slug ?? ""} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="bg-white/5 border-white/10 text-white" /></div>
              <div><Label className="text-white/70 mb-1 block text-sm">Tóm tắt</Label><Textarea value={form.summary ?? ""} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={2} className="bg-white/5 border-white/10 text-white resize-none" /></div>
              <div>
                <Label className="text-white/70 mb-1 block text-sm">Ảnh bìa</Label>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadCover(f); }} />
                <div className="flex gap-2">
                  <Input value={form.coverImageUrl ?? ""} onChange={(e) => setForm({ ...form, coverImageUrl: e.target.value })} placeholder="URL hoặc upload" className="bg-white/5 border-white/10 text-white flex-1" />
                  <button onClick={() => fileRef.current?.click()} disabled={uploading} className="px-3 bg-white/5 border border-white/10 text-white/60 hover:text-white rounded-lg text-sm">
                    {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Upload"}
                  </button>
                </div>
              </div>
              <div><Label className="text-white/70 mb-1 block text-sm">Tags (phân cách bằng dấu phẩy)</Label><Input value={(form.tags ?? []).join(", ")} onChange={(e) => setForm({ ...form, tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })} className="bg-white/5 border-white/10 text-white" /></div>
              <div><Label className="text-white/70 mb-1 block text-sm">Nội dung (HTML)</Label><Textarea value={form.content ?? ""} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={10} className="bg-white/5 border-white/10 text-white resize-none font-mono text-xs" placeholder="<h2>Tiêu đề</h2><p>Nội dung bài viết...</p>" /></div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isPublished ?? false} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="w-4 h-4 accent-cyan-500" />
                <span className="text-white/70 text-sm">Đăng ngay</span>
              </label>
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

