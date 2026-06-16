"use client";
import { motion } from "framer-motion";
import { Smartphone, Palette, Clock, Shield, Zap, Wifi } from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "Điều khiển qua App",
    description: "Quản lý toàn bộ hệ thống từ điện thoại — bật/tắt, chọn nhạc, cài lịch tự động.",
    tag: "Mobile Control",
  },
  {
    icon: Palette,
    title: "LED RGB 16 triệu màu",
    description: "Hệ thống đèn LED cao cấp đồng bộ theo nhịp nhạc, tạo hiệu ứng ánh sáng đỉnh cao.",
    tag: "Lighting",
  },
  {
    icon: Clock,
    title: "Kịch bản tự động",
    description: "Lập trình lịch phun nước tự động theo giờ, ngày trong tuần hoặc sự kiện đặc biệt.",
    tag: "Automation",
  },
  {
    icon: Zap,
    title: "Đồng bộ âm nhạc",
    description: "Phân tích nhịp điệu thời gian thực — vòi nước và đèn LED chuyển động theo từng beat.",
    tag: "Sync",
  },
  {
    icon: Wifi,
    title: "Kết nối không dây",
    description: "WiFi tích hợp, không cần đi dây điều khiển phức tạp, dễ dàng mở rộng quy mô.",
    tag: "Wireless",
  },
  {
    icon: Shield,
    title: "Chuẩn IP68",
    description: "Linh kiện đạt chuẩn chống nước, chống bụi IP68 — hoạt động ổn định mọi thời tiết.",
    tag: "Durability",
  },
];

export function TechFeaturesSection() {
  return (
    <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
      {/* Soft section divider blob */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(219,234,254,0.4) 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm text-gray-600 ring-1 ring-gray-900/10 mb-4">
            Công nghệ &amp; kỹ thuật
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Được trang bị công nghệ tiên tiến
          </h2>
          <p className="mt-4 text-base text-gray-500 leading-relaxed">
            Mỗi hệ thống SmartFountain tích hợp những công nghệ hàng đầu để mang lại trải nghiệm tốt nhất.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="relative rounded-2xl bg-white ring-1 ring-gray-200 p-6 hover:ring-blue-300 hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 group-hover:bg-blue-500 transition-colors">
                  <feature.icon className="size-5 text-white" strokeWidth={1.5} />
                </div>
                <span className="text-xs text-gray-400 font-mono tracking-widest uppercase">
                  {feature.tag}
                </span>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
