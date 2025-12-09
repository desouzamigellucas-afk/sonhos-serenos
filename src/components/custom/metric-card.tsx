"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  delay?: number;
}

export default function MetricCard({ title, value, subtitle, icon: Icon, trend = "neutral", delay = 0 }: MetricCardProps) {
  const trendColors = {
    up: "text-[#00FF85]",
    down: "text-red-400",
    neutral: "text-white/50"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FF85]/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6 hover:border-[#00FF85]/30 transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-[#00FF85]/10 rounded-xl">
            <Icon className="w-6 h-6 text-[#00FF85]" />
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.3, type: "spring", stiffness: 200 }}
            className={`text-sm font-medium ${trendColors[trend]}`}
          >
            {trend === "up" && "↑"}
            {trend === "down" && "↓"}
            {trend === "neutral" && "→"}
          </motion.div>
        </div>

        <h3 className="text-white/60 text-sm font-medium mb-2">{title}</h3>
        
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: delay + 0.2, type: "spring", stiffness: 100 }}
          className="text-4xl font-bold text-white mb-1"
        >
          {value}
        </motion.div>
        
        <p className="text-white/40 text-sm">{subtitle}</p>
      </div>
    </motion.div>
  );
}
