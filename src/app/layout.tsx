import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Thiệp Mời | CLB Sách CTUT",
  description:
    "Thiệp mời tham dự Đêm Giao Lưu & Đọc Sách — Câu lạc bộ Sách Trường Đại học Kỹ thuật - Công nghệ Cần Thơ (CTUT).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FAF6F0] font-sans text-[#1F1A17] selection:bg-[#1B4332] selection:text-[#FAF6F0]">
        {children}
      </body>
    </html>
  );
}
