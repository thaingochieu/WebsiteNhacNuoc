import { QuoteCalculator } from "@/components/marketing/QuoteCalculator";

export const metadata = { title: "Báo Giá Miễn Phí — Smart Fountain" };

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm text-gray-600 ring-1 ring-gray-900/10 mb-4">
            Hoàn toàn miễn phí
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl mb-2">
            Nhận báo giá trọn gói
          </h1>
          <p className="text-gray-500 text-base leading-relaxed">
            Điền form 3 bước đơn giản — chúng tôi sẽ gửi báo giá chi tiết trong vòng 2 giờ làm việc.
          </p>
        </div>
        <QuoteCalculator />
      </div>
    </div>
  );
}
