"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const stats = [
  { value: "50+", label: "Công Trình Hoàn Thành" },
  { value: "8+", label: "Năm Kinh Nghiệm" },
  { value: "100%", label: "Bảo Hành Đầy Đủ" },
];

const CLIP =
  "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)";

export function HeroSection() {
  return (
    <section className="relative bg-white isolate px-6 pt-14 lg:px-8 overflow-hidden">
      {/* Gradient blob — top */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none"
      >
        <div
          style={{ clipPath: CLIP }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-200 to-indigo-400 opacity-25 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        />
      </div>

      <div className="mx-auto max-w-3xl py-24 sm:py-36 lg:py-44 text-center">
        {/* Announcement badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="hidden sm:mb-8 sm:flex sm:justify-center"
        >
          <div className="relative rounded-full px-4 py-1.5 text-sm text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20 transition-all">
            Hệ thống nhạc nước công nghệ cao — thiết kế &amp; thi công trọn gói.{" "}
            <Link href="/du-an" className="font-semibold text-blue-600">
              <span aria-hidden="true" className="absolute inset-0" />
              Xem dự án <span aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl"
        >
          Thiết Kế &amp; Thi Công{" "}
          <span className="text-blue-600">Nhạc Nước Thông Minh</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8"
        >
          LED RGB 16 triệu màu đồng bộ âm nhạc. Điều khiển không dây qua ứng dụng.
          Thiết kế theo yêu cầu — lắp đặt trọn gói từ A đến Z.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex items-center justify-center gap-x-6"
        >
          <Link
            href="/bao-gia"
            className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
          >
            Nhận Báo Giá Miễn Phí
          </Link>
          <Link
            href="/du-an"
            className="text-sm/6 font-semibold text-gray-900 hover:text-blue-600 transition-colors"
          >
            Xem dự án thực tế <span aria-hidden="true">→</span>
          </Link>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 grid grid-cols-3 gap-x-8 border-t border-gray-200 pt-8"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-bold text-gray-900">{s.value}</div>
              <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Gradient blob — bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)] pointer-events-none"
      >
        <div
          style={{ clipPath: CLIP }}
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-sky-200 to-blue-300 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
        />
      </div>
    </section>
  );
}
