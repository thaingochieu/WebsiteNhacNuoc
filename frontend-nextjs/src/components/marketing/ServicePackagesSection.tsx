"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";

const packages = [
  {
    tier: "01",
    title: "Bán Lẻ Thiết Bị",
    subtitle: "Tự lắp đặt",
    price: "Từ 5.000.000đ",
    description: "Cung cấp thiết bị nhạc nước chính hãng, bảo hành đầy đủ, hỗ trợ hướng dẫn lắp đặt.",
    features: [
      "Thiết bị điều khiển trung tâm",
      "Hệ thống vòi phun đa dạng",
      "LED RGB chống nước IP68",
      "Hỗ trợ kỹ thuật online",
      "Bảo hành 12 tháng",
    ],
    cta: "Xem thiết bị",
    href: "/san-pham",
    featured: false,
  },
  {
    tier: "02",
    title: "Mẫu Sẵn Có",
    subtitle: "Lắp đặt nhanh",
    price: "Từ 15.000.000đ",
    description: "Chọn từ thư viện mẫu thiết kế có sẵn — thi công nhanh, giá tốt, đẹp ngay từ đầu.",
    features: [
      "10+ mẫu thiết kế đa phong cách",
      "Lắp đặt trong 3–5 ngày",
      "Đào tạo vận hành",
      "Bảo trì định kỳ 1 năm",
      "Bảo hành 24 tháng",
    ],
    cta: "Xem mẫu thiết kế",
    href: "/san-pham",
    featured: true,
  },
  {
    tier: "03",
    title: "Thiết Kế Trọn Gói A-Z",
    subtitle: "Theo yêu cầu",
    price: "Từ 30.000.000đ",
    description: "Thiết kế riêng theo không gian và ý tưởng — từ bản vẽ đến nghiệm thu.",
    features: [
      "Khảo sát & tư vấn miễn phí",
      "Thiết kế 3D trước thi công",
      "Thi công trọn gói A-Z",
      "Lập trình kịch bản theo yêu cầu",
      "Bảo hành 36 tháng",
    ],
    cta: "Nhận báo giá",
    href: "/bao-gia",
    featured: false,
  },
];

export function ServicePackagesSection() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm text-gray-600 ring-1 ring-gray-900/10 mb-4">
            Gói dịch vụ
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Lựa chọn phù hợp với bạn
          </h2>
          <p className="mt-4 text-base text-gray-500">
            Từ mua lẻ thiết bị đến thiết kế trọn gói — chúng tôi có giải pháp cho mọi nhu cầu.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.tier}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 flex flex-col ${
                pkg.featured
                  ? "ring-2 ring-blue-600 shadow-lg shadow-blue-100/60 bg-white"
                  : "ring-1 ring-gray-200 bg-white"
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold text-white shadow-sm whitespace-nowrap">
                    Phổ biến nhất
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-xs text-gray-400 font-mono tracking-widest uppercase mb-1">
                  {pkg.tier} / {pkg.subtitle}
                </p>
                <h3 className="text-lg font-semibold text-gray-900">{pkg.title}</h3>
                <p className="mt-3 text-2xl font-bold text-gray-900">{pkg.price}</p>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">{pkg.description}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-gray-600">
                    <Check className={`size-4 shrink-0 mt-0.5 ${pkg.featured ? "text-blue-600" : "text-gray-400"}`} strokeWidth={2} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={pkg.href}
                className={`text-center rounded-md px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  pkg.featured
                    ? "bg-blue-600 text-white hover:bg-blue-500 shadow-xs"
                    : "ring-1 ring-gray-300 text-gray-900 hover:bg-gray-50"
                }`}
              >
                {pkg.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
