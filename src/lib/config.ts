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
  { src: assetUrl("/logo-doan.png"), alt: "Logo Đoàn Thanh niên", rounded: false },
  { src: assetUrl("/logo-hoi.png"), alt: "Logo Hội Sinh viên", rounded: true },
  { src: assetUrl("/logo-ctut.png"), alt: "Logo Trường ĐH KT-CN Cần Thơ", rounded: true },
  { src: assetUrl("/logo-bookclub.png"), alt: "Logo CLB Sách CTUT", rounded: true },
];

export const EVENT_CONFIG = {
  clubName: "CLB Sinh Viên Yêu Thích Sách",
  shortName: "CLB Sách CTUT",
  school: "Trường Đại học Kỹ thuật - Công nghệ Cần Thơ (CTUT)",
  eventTitle: "Hẹn Gặp Giữa Những Trang Sách",
  eventSubtitle: "Đêm Giao Lưu & Đọc Sách · CLB Sách CTUT",
  badgeText: "Thư Mời Trân Trọng",
  slogan:
    "Một cuốn sách hay là một người bạn kiên nhẫn, luôn chờ đúng lúc ta mở ra để cất tiếng nói.",
  dateText: "Thứ Bảy, 18:00 – 20:30",
  checkInText: "Đón khách từ 17:45",
  venueName: "Không gian Đọc · CTUT",
  venueDetail: "Trường ĐH Kỹ thuật - Công nghệ Cần Thơ",
  dressCode: "Kem · Nâu ấm · Xanh rêu",
  dressCodeDetail: "Nhẹ nhàng, thoải mái khi đọc sách",
  infoCards: [
    {
      label: "Thời gian",
      value: "Thứ Bảy, 18:00 – 20:30",
      detail: "Đón khách từ 17:45",
    },
    {
      label: "Địa điểm",
      value: "Không gian Đọc · CTUT",
      detail: "Trường ĐH Kỹ thuật - Công nghệ Cần Thơ",
    },
    {
      label: "Dress code",
      value: "Kem · Nâu ấm · Xanh rêu",
      detail: "Nhẹ nhàng, thoải mái khi đọc sách",
    },
  ],
  timeline: [
    {
      time: "18:00",
      title: "Đón khách & Tặng Bookmark",
      description:
        "Check-in bằng Thiệp Mời Điện Tử, nhận bookmark thiết kế riêng từ CLB và chọn một thức uống ấm.",
    },
    {
      time: "18:30",
      title: "Trạm Trao Đổi Sách “Sách Cũ – Bạn Mới”",
      description:
        "Gửi gắm lời nhắn ngắn bên trong cuốn sách bạn mang theo để nó tiếp tục hành trình cùng chủ nhân mới.",
    },
    {
      time: "19:15",
      title: "Tọa Đàm & Góc Review Sách Hay",
      description:
        "Lắng nghe những chia sẻ mộc mạc 3 phút về các trang sách truyền cảm hứng học tập và cuộc sống.",
    },
    {
      time: "20:00",
      title: "Minigame & Chụp Ảnh Lưu Niệm",
      description:
        "Thử tài đoán tên tác phẩm qua câu trích dẫn, nhận quà sách nhỏ và lưu lại khoảnh khắc đáng nhớ.",
    },
  ],
} as const;

export function formatPositionLines(position: string | null | undefined): string[] {
  if (!position) return [];
  return position
    .split(/,\s*|;\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
}
