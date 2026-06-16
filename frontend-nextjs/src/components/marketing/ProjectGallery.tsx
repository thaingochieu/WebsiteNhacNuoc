"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/types";

const CATEGORIES = [
  { value: "ALL", label: "Tất Cả" },
  { value: "HOME", label: "Nhà Ở" },
  { value: "RESORT", label: "Resort" },
  { value: "PARK", label: "Công Viên" },
  { value: "COMMERCIAL", label: "Thương Mại" },
];

const CATEGORY_LABELS: Record<string, string> = {
  HOME: "Nhà Ở", RESORT: "Resort", PARK: "Công Viên", COMMERCIAL: "Thương Mại",
};

interface ProjectGalleryProps { projects: Project[]; }

export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = activeCategory === "ALL" ? projects : projects.filter((p) => p.category === activeCategory);
  const allImages = lightboxProject
    ? [lightboxProject.thumbnailUrl, ...lightboxProject.mediaUrls.filter((u) => !u.includes(".mp4"))]
    : [];

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat.value
                ? "bg-blue-600 text-white"
                : "ring-1 ring-gray-300 text-gray-600 hover:text-gray-900 hover:ring-gray-400 bg-white"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        <AnimatePresence>
          {filtered.map((project) => (
            <motion.div
              key={project.id}
              layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer break-inside-avoid ring-1 ring-gray-200 hover:ring-blue-300 hover:shadow-md transition-all"
              onClick={() => { setLightboxProject(project); setLightboxIndex(0); }}
            >
              <Image src={project.thumbnailUrl} alt={project.title} width={800} height={600} className="w-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
                <span className="inline-block px-2 py-0.5 bg-white/90 text-blue-700 text-xs font-mono uppercase tracking-wider rounded mb-1.5">
                  {CATEGORY_LABELS[project.category] ?? project.category}
                </span>
                <h3 className="text-white font-semibold text-sm leading-tight">{project.title}</h3>
                <div className="flex items-center gap-1 text-white/70 text-xs mt-0.5">
                  <MapPin className="w-3 h-3" strokeWidth={1.5} /> {project.location}
                </div>
              </div>
              <div className="absolute top-3 right-3 px-2 py-0.5 bg-white/90 rounded text-slate-600 text-xs font-mono shadow-sm">
                {project.year}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-16 border border-slate-200 rounded-xl bg-slate-50">
          <p className="text-slate-400 text-sm font-mono uppercase tracking-wider">Chưa có dự án trong danh mục này</p>
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setLightboxProject(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl w-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setLightboxProject(null)}
                className="absolute top-4 right-4 z-10 p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900 transition-colors shadow-sm">
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <div className="relative aspect-video bg-slate-100">
                <Image src={allImages[lightboxIndex] || lightboxProject.thumbnailUrl} alt={lightboxProject.title} fill className="object-cover" />
                {allImages.length > 1 && (
                  <>
                    <button onClick={() => setLightboxIndex((i) => (i - 1 + allImages.length) % allImages.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 bg-white/90 border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 transition-colors shadow-sm">
                      <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    <button onClick={() => setLightboxIndex((i) => (i + 1) % allImages.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 bg-white/90 border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 transition-colors shadow-sm">
                      <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </>
                )}
              </div>
              <div className="p-6 border-t border-slate-100">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-block px-2 py-0.5 border border-blue-200 bg-blue-50 text-blue-700 text-xs font-mono uppercase tracking-wider rounded mb-2">
                      {CATEGORY_LABELS[lightboxProject.category] ?? lightboxProject.category}
                    </span>
                    <h2 className="text-lg font-bold text-slate-900 font-heading">{lightboxProject.title}</h2>
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs mt-1 font-mono">
                      <MapPin className="w-3 h-3" strokeWidth={1.5} />
                      {lightboxProject.location} · {lightboxProject.year}
                    </div>
                  </div>
                </div>
                {lightboxProject.description && (
                  <p className="text-slate-500 text-sm mt-3 leading-relaxed">{lightboxProject.description}</p>
                )}
                {lightboxProject.specs && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {Object.entries(lightboxProject.specs as Record<string, string>).map(([k, v]) => (
                      <span key={k} className="px-3 py-1 border border-slate-200 rounded text-slate-500 text-xs font-mono bg-slate-50">
                        {k}: {String(v)}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
