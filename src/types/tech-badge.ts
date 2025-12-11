import { CATEGORY_COLORS } from "@/constants/category-colors";

export interface TechBadgeProps {
  name: string;
  category: keyof typeof CATEGORY_COLORS;
}