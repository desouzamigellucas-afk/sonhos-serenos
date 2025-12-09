"use client";

import { motion } from "framer-motion";
import { Moon, Sun, Activity, TrendingUp, Award, Zap } from "lucide-react";
import MetricCard from "./metric-card";
import SleepMonitoring from "./sleep-monitoring";
import { sleepHistory, routines, badges } from "@/lib/sleep-data";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const latestSleep = sleepHistory[sleepHistory.length - 1];
  const avgQuality = Math.round(sleepHistory.reduce((acc, curr) => acc + curr.quality, 0) / sleepHistory.length);
  const totalBadges = badges.filter(b => b.unlocked).length;
  const currentStreak = routines.reduce((max, r) => Math.max(max, r.streak), 0);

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
          Bem-vindo de volta! 👋
        </h2>
        <p className="text-white/60 text-lg">
          Veja como está seu sono hoje
        </p>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <MetricCard
          title="Última Noite"
          value={`${latestSleep.hours}h`}
          subtitle="de sono"
          icon={Moon}
          trend="up"
          delay={0}
        />
        <MetricCard
          title="Qualidade Média"
          value={`${avgQuality}%`}
          subtitle="últimos 7 dias"
          icon={Activity}
          trend="up"
          delay={0.1}
        />
        <MetricCard
          title="Sequência Atual"
          value={`${currentStreak}`}
          subtitle="dias consecutivos"
          icon={TrendingUp}
          trend="neutral"
          delay={0.2}
        />
        <MetricCard
          title="Conquistas"
          value={`${totalBadges}/${badges.length}`}
          subtitle="badges desbloqueados"
          icon={Award}
          trend="up"
          delay={0.3}
        />
      </div>

      {/* Sleep Quality Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6 mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Qualidade do Sono</h3>
          <span className="text-sm text-white/50">Últimos 7 dias</span>
        </div>

        <div className="flex items-end justify-between gap-2 h-48">
          {sleepHistory.map((day, index) => (
            <motion.div
              key={day.date}
              initial={{ height: 0 }}
              animate={{ height: `${day.quality}%` }}
              transition={{ duration: 0.8, delay: 0.5 + index * 0.1, type: "spring" }}
              className="flex-1 bg-gradient-to-t from-[#00FF85] to-[#00FF85]/40 rounded-t-lg relative group cursor-pointer hover:from-[#00FF85] hover:to-[#00FF85]/60 transition-all duration-300"
            >
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#0D0D0D] border border-[#00FF85]/20 rounded-lg px-2 py-1 text-xs whitespace-nowrap">
                {day.quality}%
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-between mt-4 text-xs text-white/40">
          {mounted ? (
            sleepHistory.map((day) => (
              <span key={day.date}>{new Date(day.date).getDate()}</span>
            ))
          ) : (
            sleepHistory.map((day, index) => (
              <span key={day.date}>{index + 1}</span>
            ))
          )}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
      >
        <motion.button
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          className="bg-gradient-to-br from-[#00FF85] to-[#00CC6A] text-[#0D0D0D] rounded-2xl p-6 font-bold text-lg flex items-center justify-between group"
        >
          <span>Iniciar Rotina Noturna</span>
          <Moon className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/20 text-white rounded-2xl p-6 font-bold text-lg flex items-center justify-between hover:border-[#00FF85]/40 transition-all duration-300 group"
        >
          <span>Ver Dicas do Dia</span>
          <Zap className="w-6 h-6 text-[#00FF85] group-hover:scale-110 transition-transform duration-300" />
        </motion.button>
      </motion.div>

      {/* Today's Routines Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="mt-8 bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
      >
        <h3 className="text-xl font-bold mb-4">Rotinas de Hoje</h3>
        <div className="space-y-3">
          {routines.slice(0, 3).map((routine, index) => (
            <motion.div
              key={routine.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
              className="flex items-center justify-between p-4 bg-[#0D0D0D]/50 rounded-xl hover:bg-[#0D0D0D]/80 transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  routine.completed ? "bg-[#00FF85]/20" : "bg-white/5"
                }`}>
                  <span className="text-xl">{routine.completed ? "✓" : "○"}</span>
                </div>
                <div>
                  <p className="font-medium">{routine.title}</p>
                  <p className="text-sm text-white/50">{routine.time}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-[#00FF85] font-medium">{routine.streak} dias</p>
                <p className="text-xs text-white/40">sequência</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Sleep Monitoring Module - Added below "Rotinas de HOJE" */}
      <SleepMonitoring />
    </div>
  );
}
