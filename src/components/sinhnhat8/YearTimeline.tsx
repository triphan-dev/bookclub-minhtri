"use client";

import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Flame,
  Lightbulb,
  Rocket,
  Sparkles,
  Star,
  Target,
  Trophy
} from "lucide-react";
import { Suspense, useState } from "react";
import ImageLightbox from "./ImageLightbox";
import {
  CelebrationSection,
  Year2018,
  Year2019,
  Year2020,
  Year2021,
  Year2022,
  Year2023,
  Year2024,
  Year2025,
  Year2026,
  YearData,
  YearSkeleton
} from "./Years";

const IMAGES_2026 = Array.from(
  { length: 29 },
  (_, i) => `2026-${String(i + 1).padStart(2, "0")}.jpg`
);

// 9 milestones of CLB history data (2018-2026)
const yearData: YearData[] = [
  {
    year: 2018,
    title: "Khởi đầu",
    subtitle: "Năm thành lập CLB",
    description: "CLB Sinh viên yêu thích sách chính thức được thành lập tại trường ĐH Kỹ thuật - Công nghệ Cần Thơ. Những bước chân đầu tiên của hành trình lan tỏa văn hóa đọc.",
    icon: Sparkles,
    images: ["2018-1.png"],
  },
  {
    year: 2019,
    title: "Chập chững",
    subtitle: "Mở rộng hoạt động",
    description: "Năm đầu tiên tổ chức các buổi giao lưu và đọc sách định kỳ. Thu hút thêm nhiều thành viên mới đam mê đọc sách.",
    icon: BookOpen,
    images: ["2019-1.png", "2019-2.png"],
  },
  {
    year: 2020,
    title: "Phát triển",
    subtitle: "Sự kiện lớn đầu tiên",
    description: "Tổ chức hội diễn đầu tiên với sự tham gia của hàng trăm sinh viên.",
    icon: Lightbulb,
    images: ["2020-1.jpg", "2020-2.jpg", "2020-3.jpg", "2020-4.jpg", "2020-5.jpg", "2020-6.jpg", "2020-7.jpg"],
  },
  {
    year: 2021,
    title: "Thích ứng",
    subtitle: "Vượt qua thử thách",
    description: "Chuyển đổi hoạt động online trong đại dịch COVID-19, duy trì kết nối cộng đồng yêu sách qua các buổi đọc trực tuyến và review sách online.",
    icon: Target,
    images: ["2021-1.jpg", "2021-2.jpg", "2021-3.jpg", "2021-4.jpg", "2021-5.jpg", "2021-6.jpg", "2021-7.jpg", "2021-8.jpg"],
  },
  {
    year: 2022,
    title: "Hồi phục",
    subtitle: "Trở lại mạnh mẽ",
    description: "Kết hợp hoạt động online và offline. Tổ chức thành công nhiều sự kiện hybrid thu hút đông đảo sinh viên.",
    icon: Trophy,
    images: ["2022-1.jpg", "2022-2.jpg", "2022-3.jpg", "2022-4.jpg", "2022-5.jpg", "2022-6.jpg", "2022-7.jpg", "2022-8.jpg", "2022-9.jpg", "2022-10.jpg"],
  },
  {
    year: 2023,
    title: "Trưởng thành",
    subtitle: "Khẳng định vị thế",
    description: "Đạt được nhiều thành tích tập thể cấp trường, thành phố, trung ương...",
    icon: Award,
    images: ["2023-1.jpg", "2023-2.jpg", "2023-3.jpg", "2023-4.jpg", "2023-5.jpg", "2023-6.jpg", "2023-7.jpg", "2023-8.jpg", "2023-9.jpg", "2023-10.jpg"],
  },
  {
    year: 2024,
    title: "Đổi mới",
    subtitle: "Phát triển không ngừng",
    description: "Triển khai nhiều hoạt động mới, tham dự các cuộc thi cấp Thành phố và đạt giải cao",
    icon: Flame,
    images: ["2024-1.jpg", "2024-2.jpg", "2024-3.jpg", "2024-4.jpg", "2024-5.jpg", "2024-6.jpg", "2024-7.jpg", "2024-8.jpg", "2024-9.jpg", "2024-10.jpg"],
  },
  {
    year: 2025,
    title: "Tiếp nối",
    subtitle: "Hướng tới tương lai",
    description: "Tiếp tục phát triển với nhiều dự án mới, chuẩn bị cho lễ kỷ niệm 8 năm thành lập. Một hành trình đáng tự hào với hơn 400 thành viên.",
    icon: Rocket,
    images: ["2025-1.jpg", "2025-2.jpg", "2025-3.jpg", "2025-4.jpg", "2025-5.jpg", "2025-6.jpg", "2025-7.jpg", "2025-8.jpg", "2025-9.jpg", "2025-10.jpg"],
  },
  {
    year: 2026,
    title: "Rực rỡ",
    subtitle: "Dấu ấn hành trình 2026",
    description: "Một năm bứt phá với Ngày Sách & Văn hóa đọc Việt Nam lần thứ 5, Hành trình Về Nguồn 02/09, Bằng khen Hội Sinh viên TP. Cần Thơ, tuyển thành viên mới, họp mặt Tân thành viên & 20/10 cùng Cuộc thi Rung Chuông Vàng.",
    icon: Star,
    images: IMAGES_2026,
  },
];

// Build flat array of all images with year info for lightbox navigation
const allTimelineImages = yearData.flatMap((year) =>
  year.images.map((src, index) => ({
    src,
    year: year.year,
    index,
  }))
);

// Main Timeline Component
export default function YearTimeline() {
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    initialIndex: number;
  }>({
    isOpen: false,
    initialIndex: 0,
  });

  const handleOpenLightbox = (year: number, imageIndexInYear: number) => {
    // Find global index in allTimelineImages
    let globalIndex = 0;
    for (const yearInfo of yearData) {
      if (yearInfo.year === year) {
        globalIndex += imageIndexInYear;
        break;
      }
      globalIndex += yearInfo.images.length;
    }

    setLightboxState({
      isOpen: true,
      initialIndex: globalIndex,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Suspense fallback={<YearSkeleton variant="hero" />}>
        <Year2018 data={yearData[0]} onOpenLightbox={handleOpenLightbox} />
      </Suspense>

      <Suspense fallback={<YearSkeleton />}>
        <Year2019 data={yearData[1]} onOpenLightbox={handleOpenLightbox} />
      </Suspense>

      <Suspense fallback={<YearSkeleton />}>
        <Year2020 data={yearData[2]} onOpenLightbox={handleOpenLightbox} />
      </Suspense>

      <Suspense fallback={<YearSkeleton />}>
        <Year2021 data={yearData[3]} onOpenLightbox={handleOpenLightbox} />
      </Suspense>

      <Suspense fallback={<YearSkeleton variant="dark" />}>
        <Year2022 data={yearData[4]} onOpenLightbox={handleOpenLightbox} />
      </Suspense>

      <Suspense fallback={<YearSkeleton />}>
        <Year2023 data={yearData[5]} onOpenLightbox={handleOpenLightbox} />
      </Suspense>

      <Suspense fallback={<YearSkeleton variant="dark" />}>
        <Year2024 data={yearData[6]} onOpenLightbox={handleOpenLightbox} />
      </Suspense>

      <Suspense fallback={<YearSkeleton variant="hero" />}>
        <Year2025 data={yearData[7]} onOpenLightbox={handleOpenLightbox} />
      </Suspense>

      <Suspense fallback={<YearSkeleton variant="hero" />}>
        <Year2026 data={yearData[8]} onOpenLightbox={handleOpenLightbox} />
      </Suspense>

      <CelebrationSection />

      {/* Lightbox - seamless navigation through all years */}
      {lightboxState.isOpen && (
        <ImageLightbox
          key={lightboxState.initialIndex}
          allImages={allTimelineImages}
          initialIndex={lightboxState.initialIndex}
          isOpen={lightboxState.isOpen}
          onClose={handleCloseLightbox}
        />
      )}
    </motion.div>
  );
}
