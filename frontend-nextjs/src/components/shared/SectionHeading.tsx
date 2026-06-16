"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}

export function SectionHeading({ badge, title, highlight, subtitle, center = true, className }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("mb-12", center && "text-center", className)}
    >
      {badge && (
        <span className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium border border-blue-200 mb-4",
          center && "justify-center"
        )}>
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold font-heading tracking-tight uppercase leading-tight">
        <span className="text-slate-900">{title}</span>
        {highlight && <> <span className="text-blue-600">{highlight}</span></>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-500 text-base max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
