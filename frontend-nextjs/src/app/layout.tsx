import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Smart Fountain – Nhạc Nước Thông Minh",
    template: "%s | Smart Fountain",
  },
  description:
    "Thiết kế và thi công hệ thống nhạc nước thông minh – LED RGB đồng bộ âm nhạc, điều khiển không dây. Báo giá miễn phí.",
  keywords: [
    "nhạc nước",
    "đài phun nước",
    "nhạc nước thông minh",
    "LED RGB",
    "tiểu cảnh nhạc nước",
  ],
  openGraph: {
    siteName: "Smart Fountain",
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased bg-white text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
