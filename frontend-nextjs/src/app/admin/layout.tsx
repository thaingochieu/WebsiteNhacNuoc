import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Auth protection is handled by middleware (src/middleware.ts)
  // This layout only provides the UI shell
  return (
    <div className="min-h-screen bg-[#09090b]">
      <div className="border-b border-white/5 glass-dark sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-heading font-bold text-white">
            Smart<span className="gradient-text">Fountain</span> <span className="text-white/30 font-normal text-sm">Admin</span>
          </span>
          <a href="/api/auth/signout?callbackUrl=/login" className="text-xs text-white/40 hover:text-white transition-colors">Đăng xuất</a>
        </div>
        <nav className="container mx-auto px-4 pb-2 flex gap-1 overflow-x-auto">
          {[
            { href: "/admin/leads", label: "Yêu Cầu Báo Giá" },
            { href: "/admin/projects", label: "Dự Án" },
            { href: "/admin/blog", label: "Blog" },
            { href: "/admin/templates", label: "Mẫu Sản Phẩm" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-xs text-white/60 hover:text-white hover:bg-white/5 whitespace-nowrap transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
}

