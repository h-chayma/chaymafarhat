"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TechBadgeProps {
  name: string;
  category: "frontend" | "backend" | "programming" | "data" | "tools" | "deployment";
}

export function TechBadge({ name, category }: TechBadgeProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "frontend":
        return "from-primary/20 to-primary/5 border-primary/20 text-accent";
      case "backend":
        return "from-secondary/20 to-secondary/5 border-secondary/20 text-secondary-foreground";
      case "programming":
        return "from-blue-500/20 to-blue-500/5 border-blue-500/20 text-blue-400";
      case "data":
        return "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 text-emerald-400";
      case "tools":
        return "from-amber-500/20 to-amber-500/5 border-amber-500/20 text-amber-400";
      case "deployment":
        return "from-indigo-500/20 to-indigo-500/5 border-indigo-500/20 text-indigo-400";
      default:
        return "from-gray-500/20 to-gray-500/5 border-gray-500/20 text-gray-400";
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={cn(
        "relative p-4 rounded-lg border bg-gradient-to-b overflow-hidden",
        getCategoryColor(category)
      )}
    >
      <div className="relative z-10">
        <p className="font-medium">{name}</p>
        <p className="text-xs opacity-80 capitalize">{category}</p>
      </div>
    </motion.div>
  );
}