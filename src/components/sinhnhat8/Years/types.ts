import { LucideIcon } from "lucide-react";

export interface YearData {
  year: number;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  images: string[];
}

export interface YearComponentProps {
  data: YearData;
  onOpenLightbox: (year: number, index: number) => void;
}
