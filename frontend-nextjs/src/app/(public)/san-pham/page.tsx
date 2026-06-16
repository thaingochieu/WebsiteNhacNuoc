import Image from "next/image";
import Link from "next/link";
import type { DesignTemplate } from "@/types";

async function getTemplates(): Promise<DesignTemplate[]> {
  try {
    const res = await fetch(`${process.env.NEXTAUTH_URL}/api/templates`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return res.json();
  } catch { return []; }
}

export const metadata = { title: "Mẫu Sản Phẩm — Smart Fountain" };

export default async function ProductsPage() {
  const templates = await getTemplates();

  return (
    <div className="min-h-screen bg-white pt-28 pb-16">
      <div className="container mx-auto px-6">
        <div className="mb-14">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm text-gray-600 ring-1 ring-gray-900/10 mb-4">Danh mục sản phẩm</div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Mẫu thiết kế sẵn có
          </h1>
          <p className="text-gray-500 text-base mt-3 max-w-xl leading-relaxed">
            Bộ sưu tập mẫu nhạc nước được thiết kế sẵn — thi công nhanh, giá tốt, đẹp ngay từ đầu.
          </p>
        </div>

        {templates.length === 0 ? (
          <div className="py-24 ring-1 ring-gray-200 rounded-2xl text-center bg-gray-50">
            <div className="w-12 h-12 rounded-full ring-1 ring-gray-200 bg-white flex items-center justify-center mx-auto mb-4 shadow-sm">
              <span className="text-gray-400 text-xs">—</span>
            </div>
            <p className="text-gray-500 text-sm font-medium mb-2">Chưa có mẫu sản phẩm</p>
            <p className="text-gray-400 text-xs mb-6">Hãy quay lại sớm hoặc liên hệ để được tư vấn riêng</p>
            <Link href="/bao-gia"
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors shadow-xs">
              Nhận tư vấn riêng
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <div key={template.id}
                className="group rounded-2xl overflow-hidden ring-1 ring-gray-200 bg-white hover:ring-blue-300 hover:shadow-md transition-all duration-200">
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  <Image src={template.imageUrl} alt={template.title} fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="text-slate-900 font-semibold font-heading text-sm">{template.title}</h3>
                  <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">{template.description}</p>
                  <div className="flex items-center justify-between mt-5">
                    <span className="text-blue-600 font-mono font-bold text-sm">
                      Từ {new Intl.NumberFormat("vi-VN").format(template.basePrice)}đ
                    </span>
                    <Link href={`/bao-gia?template=${template.id}`}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors">
                      Báo Giá
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
