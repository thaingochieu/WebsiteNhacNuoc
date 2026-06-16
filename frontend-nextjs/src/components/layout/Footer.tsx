import Link from "next/link";
import { Phone, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/du-an", label: "Dự Án Thực Tế" },
  { href: "/san-pham", label: "Mẫu Sản Phẩm" },
  { href: "/blog", label: "Blog & Kiến Thức" },
  { href: "/bao-gia", label: "Báo Giá Miễn Phí" },
];

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-5">
              <span className="font-semibold text-base tracking-tight text-gray-900">
                Smart Fountain
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              Chuyên thiết kế và thi công hệ thống nhạc nước thông minh —
              LED RGB đồng bộ âm nhạc, điều khiển không dây qua ứng dụng.
            </p>

            {/* Social */}
            <div className="flex items-center gap-2 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-full ring-1 ring-gray-300 text-gray-500 hover:text-gray-900 hover:ring-gray-400 text-xs font-medium transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://zalo.me"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-full ring-1 ring-gray-300 text-gray-500 hover:text-gray-900 hover:ring-gray-400 text-xs font-medium transition-colors"
              >
                Zalo
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-5">
              Khám Phá
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-5">
              Liên Hệ
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-gray-500 text-sm">
                <Phone className="size-4 mt-0.5 shrink-0 text-blue-600" strokeWidth={1.5} />
                <span>0901 234 567</span>
              </li>
              <li className="flex items-start gap-2.5 text-gray-500 text-sm">
                <MapPin className="size-4 mt-0.5 shrink-0 text-blue-600" strokeWidth={1.5} />
                <span>TP. Hồ Chí Minh, Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Smart Fountain — Bảo lưu mọi quyền.
          </p>
          <p className="text-gray-400 text-xs">
            Built with Next.js · Supabase · Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
