"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Loader2, Droplets, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await signIn("credentials", { password, redirect: false });
    if (result?.ok) {
      router.push("/admin/leads");
    } else {
      setError("Mật khẩu không đúng.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-pink-500 flex items-center justify-center mx-auto mb-4 glow-cyan">
            <Droplets className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold font-heading text-white">Admin Panel</h1>
          <p className="text-white/40 text-sm mt-1">SmartFountain</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-6 rounded-2xl bg-white/[0.03] border border-white/8">
          <div>
            <label className="text-white/70 text-sm block mb-1.5">Mật khẩu Admin</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-500/50 transition-colors"
                placeholder="••••••••"
                required
              />
            </div>
          </div>
          {error && <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 text-white font-semibold hover:from-cyan-400 hover:to-cyan-300 transition-all glow-cyan disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}

