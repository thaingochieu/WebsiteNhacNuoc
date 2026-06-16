"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const STEPS = ["Hình thức", "Kích thước", "Thông tin"];

const serviceTypes = [
  { value: "READY_MADE", label: "Lắp Mẫu Sẵn Có", desc: "Chọn từ bộ sưu tập mẫu thiết kế đẹp, thi công nhanh." },
  { value: "CUSTOM_AZ", label: "Thiết Kế Riêng", desc: "Thiết kế độc quyền theo ý tưởng và không gian của bạn." },
  { value: "DEVICE_ONLY", label: "Mua Thiết Bị", desc: "Chỉ cần thiết bị — bạn tự lắp hoặc có thợ riêng." },
];

const areaSizes = [
  { value: "SMALL", label: "Dưới 5m²", desc: "Tiểu cảnh nhỏ, ban công, hành lang." },
  { value: "MEDIUM", label: "5 – 20m²", desc: "Sân vườn, sân thượng, khoảng sân nhỏ." },
  { value: "LARGE", label: "Trên 20m²", desc: "Công viên, resort, sân lớn, công trình thương mại." },
];

const schema = z.object({
  fullName: z.string().min(2, "Vui lòng nhập họ tên (ít nhất 2 ký tự)"),
  phone: z.string().regex(/^(0|\+84)[0-9]{8,10}$/, "Số điện thoại không hợp lệ"),
  location: z.string().optional(),
  note: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

export function QuoteCalculator() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [serviceType, setServiceType] = useState("");
  const [areaSize, setAreaSize] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const progress = Math.round(((step + 1) / STEPS.length) * 100);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, serviceType, areaSize }),
      });
      if (!res.ok) throw new Error("Gửi thất bại");
      router.push("/cam-on");
    } catch {
      setError("Có lỗi xảy ra, vui lòng thử lại hoặc liên hệ trực tiếp.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      {/* Step progress bar */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-3">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded border flex items-center justify-center text-xs font-mono transition-colors ${
                  i < step
                    ? "bg-blue-600 border-blue-600 text-white"
                    : i === step
                    ? "border-blue-500 text-blue-600 bg-blue-50"
                    : "border-slate-200 text-slate-400 bg-white"
                }`}
              >
                {i < step ? <Check className="w-3.5 h-3.5" strokeWidth={2} /> : i + 1}
              </div>
              <span className={`hidden sm:block text-xs font-mono uppercase tracking-wider transition-colors ${
                i <= step ? "text-slate-700" : "text-slate-400"
              }`}>{s}</span>
            </div>
          ))}
        </div>
        <div className="h-1 bg-slate-100 rounded-full relative">
          <div
            className="absolute top-0 left-0 h-1 bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1 */}
        {step === 0 && (
          <motion.div key="s0" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
            <h2 className="text-xl font-bold font-heading text-slate-900 uppercase tracking-tight mb-1">
              Bạn Cần Hình Thức Nào?
            </h2>
            <p className="text-slate-500 text-sm mb-6">Chọn hình thức phù hợp để chúng tôi tư vấn chính xác hơn.</p>
            <div className="space-y-2">
              {serviceTypes.map((s) => (
                <button
                  key={s.value}
                  onClick={() => { setServiceType(s.value); setStep(1); }}
                  className={`w-full p-4 rounded-lg border text-left transition-all flex items-center justify-between gap-4 ${
                    serviceType === s.value
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/50"
                  }`}
                >
                  <div>
                    <div className="text-slate-900 font-medium text-sm">{s.label}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{s.desc}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2 */}
        {step === 1 && (
          <motion.div key="s1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
            <h2 className="text-xl font-bold font-heading text-slate-900 uppercase tracking-tight mb-1">
              Diện Tích Mặt Bằng?
            </h2>
            <p className="text-slate-500 text-sm mb-6">Kích thước giúp chúng tôi ước tính chi phí phù hợp.</p>
            <div className="space-y-2">
              {areaSizes.map((a) => (
                <button
                  key={a.value}
                  onClick={() => { setAreaSize(a.value); setStep(2); }}
                  className={`w-full p-4 rounded-lg border text-left transition-all flex items-center justify-between gap-4 ${
                    areaSize === a.value
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/50"
                  }`}
                >
                  <div>
                    <div className="text-slate-900 font-medium text-sm">{a.label}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{a.desc}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.5} />
                </button>
              ))}
            </div>
            <button onClick={() => setStep(0)} className="mt-5 text-slate-400 hover:text-slate-700 text-xs font-mono uppercase tracking-wider transition-colors">
              ← Quay lại
            </button>
          </motion.div>
        )}

        {/* Step 3 */}
        {step === 2 && (
          <motion.div key="s2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
            <h2 className="text-xl font-bold font-heading text-slate-900 uppercase tracking-tight mb-1">
              Thông Tin Nhận Báo Giá
            </h2>
            <p className="text-slate-500 text-sm mb-6">Chúng tôi sẽ liên hệ trong vòng 2 giờ làm việc.</p>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label className="text-slate-500 text-xs uppercase tracking-wider font-mono mb-1.5 block">
                  Họ và tên *
                </Label>
                <Input
                  {...register("fullName")}
                  placeholder="Nguyễn Văn A"
                  className="bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 rounded-lg"
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
              </div>
              <div>
                <Label className="text-slate-500 text-xs uppercase tracking-wider font-mono mb-1.5 block">
                  Số điện thoại / Zalo *
                </Label>
                <Input
                  {...register("phone")}
                  placeholder="0901 234 567"
                  className="bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 rounded-lg"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <Label className="text-slate-500 text-xs uppercase tracking-wider font-mono mb-1.5 block">
                  Địa chỉ / Khu vực
                </Label>
                <Input
                  {...register("location")}
                  placeholder="TP.HCM, Bình Dương..."
                  className="bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-slate-500 text-xs uppercase tracking-wider font-mono mb-1.5 block">
                  Ghi chú thêm
                </Label>
                <Textarea
                  {...register("note")}
                  placeholder="Mô tả thêm về không gian, yêu cầu đặc biệt..."
                  rows={3}
                  className="bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 resize-none rounded-lg"
                />
              </div>
              {error && (
                <p className="text-red-600 text-sm border border-red-200 bg-red-50 rounded-lg p-3">{error}</p>
              )}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-400 text-sm font-mono uppercase tracking-wider transition-colors"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} /> Đang gửi...</>
                  ) : (
                    "Gửi Yêu Cầu Báo Giá"
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
