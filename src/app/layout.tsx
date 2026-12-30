import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { assetUrl } from "@/lib/config";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const ogImageUrl = `https://bookclub.io.vn${assetUrl("/og-image.png")}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://bookclub.io.vn"),
  title: "BookClub CTUT | CLB Sinh viên yêu thích sách",
  description:
    "Thiệp mời điện tử Kỷ Niệm 8 Năm Thành Lập — CLB Sinh viên yêu thích sách, Trường ĐH Kỹ thuật - Công nghệ Cần Thơ (CTUT).",
  keywords: ["BookClub", "CTUT", "CLB Sách", "Văn hóa đọc", "Cần Thơ", "Sinh nhật 8"],
  authors: [{ name: "BookClub CTUT" }],
  icons: {
    icon: assetUrl("/logo-bookclub.png"),
    shortcut: assetUrl("/logo-bookclub.png"),
    apple: assetUrl("/logo-bookclub.png"),
  },
  openGraph: {
    title: "BookClub CTUT | CLB Sinh viên yêu thích sách",
    description:
      "Thiệp mời điện tử Kỷ Niệm 8 Năm Thành Lập — CLB Sinh viên yêu thích sách CTUT.",
    url: "https://bookclub.io.vn/minhtri",
    siteName: "BookClub CTUT",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "BookClub CTUT - CLB Sinh viên yêu thích sách",
      },
    ],
    type: "website",
    locale: "vi_VN",
  },
  twitter: {
    card: "summary_large_image",
    title: "BookClub CTUT | CLB Sinh viên yêu thích sách",
    description:
      "Thiệp mời điện tử Kỷ Niệm 8 Năm Thành Lập — CLB Sinh viên yêu thích sách CTUT.",
    images: [ogImageUrl],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
