import Link from "next/link";
import { Check } from "lucide-react";

export const metadata = { title: "Cảm Ơn — Smart Fountain" };

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 pt-20 pb-16">
      <div className="max-w-md mx-auto text-center">
        <div className="mx-auto mb-8 flex size-16 items-center justify-center rounded-full bg-blue-600 shadow-lg shadow-blue-100">
          <Check className="size-7 text-white" strokeWidth={2} />
        </div>

        <div className="inline-flex items-center rounded-full px-3 py-1 text-sm text-gray-600 ring-1 ring-gray-900/10 mb-4">
          Đã ghi nhận
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-4">
          Cảm ơn bạn!
        </h1>
        <p className="text-gray-500 leading-relaxed mb-8">
          Yêu cầu báo giá của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ qua số điện thoại / Zalo
          trong vòng{" "}
          <span className="text-blue-600 font-semibold">2 giờ làm việc</span>.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors shadow-xs"
          >
            Về trang chủ
          </Link>
          <Link
            href="/du-an"
            className="rounded-md ring-1 ring-gray-300 px-3.5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
          >
            Xem dự án thực tế
          </Link>
        </div>
      </div>
    </div>
  );
}
