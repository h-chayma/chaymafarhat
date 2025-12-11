"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TechBadgeProps } from "@/types/tech-badge";
import { CATEGORY_COLORS } from "@/constants/category-colors";

export function TechBadge({ name, category }: TechBadgeProps) {
  const categoryColor = CATEGORY_COLORS[category] || CATEGORY_COLORS.default;

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={cn(
        "relative p-4 rounded-lg border bg-gradient-to-b overflow-hidden",
        categoryColor
      )}
    >
      <div className="relative z-10">
        <p className="font-medium">{name}</p>
        <p className="text-xs opacity-80 capitalize">{category}</p>
      </div>
    </motion.div>
  );
}