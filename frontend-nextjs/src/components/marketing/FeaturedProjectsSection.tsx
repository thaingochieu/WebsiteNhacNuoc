"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import type { Project } from "@/types";

const PLACEHOLDER_PROJECTS: Project[] = [
  { id: "1", title: "Đài Phun Nước Biệt Thự Thảo Điền", location: "Quận 2, TP.HCM", category: "HOME", year: 2024, thumbnailUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", mediaUrls: [], isFeatured: true, createdAt: "", updatedAt: "" },
  { id: "2", title: "Nhạc Nước Resort Phú Quốc", location: "Phú Quốc, Kiên Giang", category: "RESORT", year: 2024, thumbnailUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", mediaUrls: [], isFeatured: true, createdAt: "", updatedAt: "" },
  { id: "3", title: "Tiểu Cảnh Nhạc Nước Shophouse", location: "Bình Dương", category: "COMMERCIAL", year: 2025, thumbnailUrl: "https://images.unsplash.com/photo-1545579133-99bb5ad189be?w=800&q=80", mediaUrls: [], isFeatured: true, createdAt: "", updatedAt: "" },
];

const CATEGORY_LABELS: Record<string, string> = {
  HOME: "Nhà Ở", RESORT: "Resort", PARK: "Công Viên", COMMERCIAL: "Thương Mại",
};

interface FeaturedProjectsSectionProps { projects?: Project[]; }

export function FeaturedProjectsSection({ projects = PLACEHOLDER_PROJECTS }: FeaturedProjectsSectionProps) {
  return (
    <section className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm text-gray-600 ring-1 ring-gray-900/10 mb-4">
              Công trình tiêu biểu
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              Dự án nổi bật
            </h2>
          </div>
          <Link
            href="/du-an"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-500 transition-colors"
          >
            Xem tất cả <ArrowRight className="size-4" strokeWidth={1.5} />
          </Link>
        </motion.div>

        <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden snap-start shrink-0 w-[280px] md:w-auto aspect-[4/3] cursor-pointer ring-1 ring-gray-200 hover:ring-blue-300 hover:shadow-lg transition-all"
            >
              <Image
                src={project.thumbnailUrl}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="inline-block px-2 py-0.5 rounded-full bg-white/90 text-blue-700 text-xs font-medium mb-2">
                  {CATEGORY_LABELS[project.category] ?? project.category}
                </span>
                <h3 className="text-white font-semibold text-sm leading-tight">{project.title}</h3>
                <div className="flex items-center gap-1.5 mt-1 text-white/70 text-xs">
                  <MapPin className="size-3" strokeWidth={1.5} /> {project.location}
                </div>
              </div>
              <div className="absolute top-3 right-3 px-2 py-0.5 bg-white/90 rounded-full text-gray-600 text-xs font-medium shadow-sm">
                {project.year}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-center md:hidden">
          <Link href="/du-an" className="text-sm font-semibold text-blue-600 hover:text-blue-500 transition-colors">
            Xem tất cả dự án →
          </Link>
        </div>
      </div>
    </section>
  );
}
