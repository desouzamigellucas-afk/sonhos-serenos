"use client";

import { motion } from "framer-motion";
import { Calendar, TrendingUp, Moon, Sun, Activity } from "lucide-react";
import { useState } from "react";

interface SleepRecord {
  date: string;
  hours: number;
  quality: number;
  bedTime: string;
  wakeTime: string;
  notes: string;
}

const mockData: SleepRecord[] = [
  { date: "2024-01-08", hours: 7.5, quality: 85, bedTime: "23:00", wakeTime: "06:30", notes: "Ótima noite" },
  { date: "2024-01-07", hours: 6.8, quality: 72, bedTime: "23:30", wakeTime: "06:18", notes: "Acordei cansado" },
  { date: "2024-01-06", hours: 8.2, quality: 92, bedTime: "22:30", wakeTime: "06:42", notes: "Perfeito!" },
  { date: "2024-01-05", hours: 7.0, quality: 78, bedTime: "23:15", wakeTime: "06:15", notes: "Bom descanso" },
  { date: "2024-01-04", hours: 6.5, quality: 68, bedTime: "00:00", wakeTime: "06:30", notes: "Dormi tarde" },
  { date: "2024-01-03", hours: 7.8, quality: 88, bedTime: "22:45", wakeTime: "06:33", notes: "Excelente" },
  { date: "2024-01-02", hours: 7.2, quality: 80, bedTime: "23:00", wakeTime: "06:12", notes: "Muito bom" },
];

export default function Monitoramento() {
  const [selectedPeriod, setSelectedPeriod] = useState<"7d" | "30d" | "90d">("7d");
  const [selectedRecord, setSelectedRecord] = useState<SleepRecord | null>(null);

  const avgHours = (mockData.reduce((acc, curr) => acc + curr.hours, 0) / mockData.length).toFixed(1);
  const avgQuality = Math.round(mockData.reduce((acc, curr) => acc + curr.quality, 0) / mockData.length);
  const bestNight = mockData.reduce((max, curr) => (curr.quality > max.quality ? curr : max));
  const worstNight = mockData.reduce((min, curr) => (curr.quality < min.quality ? curr : min));

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 max-w-7xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-2">
          Monitoramento de Sono 📊
        </h2>
        <p className="text-white/60 text-lg">
          Acompanhe seu histórico e evolução
        </p>
      </motion.div>

      {/* Period Selector */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex gap-3 mb-8"
      >
        {[
          { id: "7d", label: "7 dias" },
          { id: "30d", label: "30 dias" },
          { id: "90d", label: "90 dias" },
        ].map((period) => (
          <button
            key={period.id}
            onClick={() => setSelectedPeriod(period.id as any)}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              selectedPeriod === period.id
                ? "bg-[#00FF85] text-[#0D0D0D]"
                : "bg-[#1A1A1A] text-white/70 hover:text-white hover:bg-[#1A1A1A]/80"
            }`}
          >
            {period.label}
          </button>
        ))}
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6 hover:border-[#00FF85]/30 transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#00FF85]/10 rounded-xl flex items-center justify-center">
              <Moon className="w-5 h-5 text-[#00FF85]" />
            </div>
            <span className="text-white/60 text-sm">Média de Sono</span>
          </div>
          <p className="text-3xl font-bold">{avgHours}h</p>
          <p className="text-xs text-white/40 mt-1">por noite</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6 hover:border-[#00FF85]/30 transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#00FF85]/10 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-[#00FF85]" />
            </div>
            <span className="text-white/60 text-sm">Qualidade Média</span>
          </div>
          <p className="text-3xl font-bold">{avgQuality}%</p>
          <p className="text-xs text-white/40 mt-1">últimos 7 dias</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6 hover:border-[#00FF85]/30 transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <span className="text-white/60 text-sm">Melhor Noite</span>
          </div>
          <p className="text-3xl font-bold">{bestNight.quality}%</p>
          <p className="text-xs text-white/40 mt-1">{new Date(bestNight.date).toLocaleDateString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6 hover:border-[#00FF85]/30 transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
              <Sun className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-white/60 text-sm">Pior Noite</span>
          </div>
          <p className="text-3xl font-bold">{worstNight.quality}%</p>
          <p className="text-xs text-white/40 mt-1">{new Date(worstNight.date).toLocaleDateString()}</p>
        </motion.div>
      </div>

      {/* Sleep Quality Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6 mb-8"
      >
        <h3 className="text-xl font-bold mb-6">Evolução da Qualidade</h3>
        
        <div className="flex items-end justify-between gap-2 h-64 mb-4">
          {mockData.map((record, index) => (
            <motion.div
              key={record.date}
              initial={{ height: 0 }}
              animate={{ height: `${record.quality}%` }}
              transition={{ duration: 0.8, delay: 0.8 + index * 0.1, type: "spring" }}
              onClick={() => setSelectedRecord(record)}
              className={`flex-1 rounded-t-lg relative group cursor-pointer transition-all duration-300 ${
                record.quality >= 80
                  ? "bg-gradient-to-t from-[#00FF85] to-[#00FF85]/40 hover:from-[#00FF85] hover:to-[#00FF85]/60"
                  : record.quality >= 70
                  ? "bg-gradient-to-t from-amber-500 to-amber-500/40 hover:from-amber-500 hover:to-amber-500/60"
                  : "bg-gradient-to-t from-red-500 to-red-500/40 hover:from-red-500 hover:to-red-500/60"
              }`}
            >
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#0D0D0D] border border-[#00FF85]/20 rounded-lg px-3 py-2 text-xs whitespace-nowrap z-10">
                <p className="font-bold">{record.quality}%</p>
                <p className="text-white/60">{record.hours}h de sono</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-between text-xs text-white/40">
          {mockData.map((record) => (
            <span key={record.date}>{new Date(record.date).getDate()}</span>
          ))}
        </div>
      </motion.div>

      {/* Sleep Records */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
      >
        <h3 className="text-xl font-bold mb-6">Histórico Detalhado</h3>
        
        <div className="space-y-3">
          {mockData.map((record, index) => (
            <motion.div
              key={record.date}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 1.0 + index * 0.05 }}
              onClick={() => setSelectedRecord(record)}
              className={`p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                selectedRecord?.date === record.date
                  ? "bg-[#00FF85]/10 border border-[#00FF85]/30"
                  : "bg-[#0D0D0D]/50 hover:bg-[#0D0D0D]/80"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-white/40" />
                    <span className="font-medium">{new Date(record.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 text-sm text-white/60">
                    <span>{record.bedTime} - {record.wakeTime}</span>
                    <span>•</span>
                    <span>{record.hours}h de sono</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    record.quality >= 80
                      ? "bg-[#00FF85]/20 text-[#00FF85]"
                      : record.quality >= 70
                      ? "bg-amber-500/20 text-amber-400"
                      : "bg-red-500/20 text-red-400"
                  }`}>
                    {record.quality}%
                  </div>
                </div>
              </div>
              
              {selectedRecord?.date === record.date && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3 pt-3 border-t border-[#00FF85]/10"
                >
                  <p className="text-sm text-white/60">{record.notes}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
