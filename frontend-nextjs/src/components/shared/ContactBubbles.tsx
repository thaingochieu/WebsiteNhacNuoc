"use client";
import { useState } from "react";
import { Phone, MessageCircle, X, MessageSquare } from "lucide-react";

const contacts = [
  {
    id: "phone",
    label: "Gọi Điện",
    sublabel: "0901 234 567",
    href: "tel:0901234567",
    icon: Phone,
    bg: "bg-emerald-600 hover:bg-emerald-500",
    ring: "ring-emerald-600/30",
  },
  {
    id: "zalo",
    label: "Zalo",
    sublabel: "Chat ngay",
    href: "https://zalo.me/0901234567",
    icon: MessageSquare,
    bg: "bg-blue-600 hover:bg-blue-500",
    ring: "ring-blue-600/30",
  },
  {
    id: "messenger",
    label: "Messenger",
    sublabel: "Chat ngay",
    href: "https://m.me/smartfountain",
    icon: MessageCircle,
    bg: "bg-violet-600 hover:bg-violet-500",
    ring: "ring-violet-600/30",
  },
];

export function ContactBubbles() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Contact buttons — shown when open */}
      <div
        className={`flex flex-col items-end gap-2.5 transition-all duration-300 ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {contacts.map((c) => (
          <a
            key={c.id}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 group"
            title={c.label}
          >
            {/* Label tooltip */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 bg-white border border-slate-200 shadow-md rounded-lg px-3 py-1.5 text-right pointer-events-none">
              <div className="text-slate-900 text-xs font-medium leading-none">{c.label}</div>
              <div className="text-slate-400 text-xs mt-0.5 font-mono">{c.sublabel}</div>
            </div>
            {/* Bubble */}
            <button
              className={`w-11 h-11 rounded-full flex items-center justify-center text-white transition-all duration-200 ring-4 ${c.bg} ${c.ring}`}
            >
              <c.icon className="w-4.5 h-4.5" strokeWidth={1.75} />
            </button>
          </a>
        ))}
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-13 h-13 rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-lg ring-4 ${
          open
            ? "bg-zinc-800 hover:bg-zinc-700 ring-zinc-700/30 rotate-0"
            : "bg-blue-600 hover:bg-blue-500 ring-blue-600/30"
        }`}
        style={{ width: 52, height: 52 }}
        aria-label="Liên hệ"
      >
        {open ? (
          <X className="w-5 h-5" strokeWidth={1.75} />
        ) : (
          <Phone className="w-5 h-5" strokeWidth={1.75} />
        )}
      </button>

      {/* Pulse ring — only when closed */}
      {!open && (
        <span className="absolute bottom-0 right-0 w-[52px] h-[52px] rounded-full bg-blue-600/25 animate-ping pointer-events-none" />
      )}
    </div>
  );
}

