export const BASE_PATH = "/minhtri";

export const DEFAULT_API_URL =
  "https://script.google.com/macros/s/AKfycbwshEIKnUg5YY6RFi6EMXI_LX7bU0VhFFBrrJJheR2cCYER8vZeZyWDDgupIM7vljUE/exec";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim() || DEFAULT_API_URL;

export function assetUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized.startsWith(`${BASE_PATH}/`) || normalized === BASE_PATH) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}

export interface OfficialLogo {
  src: string;
  alt: string;
  rounded: boolean;
}

export const OFFICIAL_LOGOS: OfficialLogo[] = [
  { src: assetUrl("/logo-doan.png"), alt: "Logo Đoàn", rounded: false },
  { src: assetUrl("/logo-hoi.png"), alt: "Logo Hội", rounded: true },
  { src: assetUrl("/logo-ctut.png"), alt: "CTUT Logo", rounded: true },
  { src: assetUrl("/logo-bookclub.png"), alt: "BookClub Logo", rounded: true },
];

export const eventConfig = {
  title: process.env.NEXT_PUBLIC_EVENT_TITLE || "Kỷ Niệm 8 Năm Thành Lập",
  fullTitle:
    process.env.NEXT_PUBLIC_EVENT_FULL_TITLE ||
    "CLB Sinh Viên Yêu Thích Sách - CTUT",
  date: process.env.NEXT_PUBLIC_EVENT_DATE || "18/10/2026",
  time: process.env.NEXT_PUBLIC_EVENT_TIME || "18:00",
  location:
    process.env.NEXT_PUBLIC_EVENT_LOCATION ||
    "Hội trường A (HTA), Trường ĐH Kỹ thuật - Công nghệ Cần Thơ",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "bookclubctut@gmail.com",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  slogan: process.env.NEXT_PUBLIC_EVENT_SLOGAN || "Sách là đam mê",
};

export function formatPositionLines(
  position: string | null | undefined
): string[] {
  if (!position) return [];
  return position
    .split(/,\s*|;\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
}
