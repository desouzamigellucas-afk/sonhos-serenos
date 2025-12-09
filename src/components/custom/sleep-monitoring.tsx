"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Moon,
  Activity,
  Volume2,
  AlertCircle,
  Droplets,
  Camera,
  Bell,
  TrendingUp,
  Clock,
  Zap,
  Heart,
  Wind,
  Eye,
  ChevronDown,
  ChevronUp,
  Sparkles,
  BedDouble,
  Coffee,
} from "lucide-react";
import { useState, useEffect } from "react";

interface SleepEvent {
  id: string;
  type: "movement" | "talking" | "snoring" | "wakeup" | "atypical";
  time: string;
  intensity: "low" | "medium" | "high";
  duration: number;
  description: string;
}

interface HydrationReminder {
  id: string;
  time: string;
  completed: boolean;
}

interface DiabeticAlert {
  id: string;
  type: "insulin" | "glucose" | "food";
  time: string;
  completed: boolean;
  description: string;
}

interface FacialAnalysis {
  date: string;
  darkCircles: number;
  puffiness: number;
  tiredness: number;
  skinTone: number;
}

export default function SleepMonitoring() {
  const [mounted, setMounted] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [isDiabetic, setIsDiabetic] = useState(false);
  const [showDiabeticSettings, setShowDiabeticSettings] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Mock data - dados de exemplo
  const [sleepEvents] = useState<SleepEvent[]>([
    {
      id: "1",
      type: "movement",
      time: "02:15",
      intensity: "high",
      duration: 8,
      description: "Movimentação intensa detectada",
    },
    {
      id: "2",
      type: "snoring",
      time: "03:42",
      intensity: "medium",
      duration: 15,
      description: "Ronco irregular",
    },
    {
      id: "3",
      type: "wakeup",
      time: "04:30",
      intensity: "low",
      duration: 5,
      description: "Acordou para ir ao banheiro",
    },
    {
      id: "4",
      type: "talking",
      time: "05:10",
      intensity: "low",
      duration: 2,
      description: "Fala durante o sono",
    },
  ]);

  const [hydrationReminders, setHydrationReminders] = useState<HydrationReminder[]>([
    { id: "1", time: "08:00", completed: false },
    { id: "2", time: "10:00", completed: false },
    { id: "3", time: "12:00", completed: false },
    { id: "4", time: "14:00", completed: false },
    { id: "5", time: "16:00", completed: false },
    { id: "6", time: "18:00", completed: false },
  ]);

  const [diabeticAlerts, setDiabeticAlerts] = useState<DiabeticAlert[]>([
    {
      id: "1",
      type: "glucose",
      time: "02:00",
      completed: false,
      description: "Checagem de glicemia",
    },
    {
      id: "2",
      type: "insulin",
      time: "03:00",
      completed: false,
      description: "Aplicação de insulina",
    },
  ]);

  const [facialAnalysis] = useState<FacialAnalysis[]>([
    { date: "2024-01-08", darkCircles: 35, puffiness: 20, tiredness: 40, skinTone: 75 },
    { date: "2024-01-07", darkCircles: 45, puffiness: 30, tiredness: 50, skinTone: 70 },
    { date: "2024-01-06", darkCircles: 50, puffiness: 35, tiredness: 55, skinTone: 68 },
    { date: "2024-01-05", darkCircles: 40, puffiness: 25, tiredness: 45, skinTone: 72 },
    { date: "2024-01-04", darkCircles: 55, puffiness: 40, tiredness: 60, skinTone: 65 },
  ]);

  const sleepQuality = 78;
  const sleepDuration = "7h 32min";
  const deepSleepPercentage = 65;

  const toggleHydration = (id: string) => {
    setHydrationReminders(
      hydrationReminders.map((h) =>
        h.id === id ? { ...h, completed: !h.completed } : h
      )
    );
  };

  const toggleDiabeticAlert = (id: string) => {
    setDiabeticAlerts(
      diabeticAlerts.map((a) =>
        a.id === id ? { ...a, completed: !a.completed } : a
      )
    );
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case "movement":
        return Activity;
      case "talking":
        return Volume2;
      case "snoring":
        return Wind;
      case "wakeup":
        return Coffee;
      case "atypical":
        return AlertCircle;
      default:
        return Activity;
    }
  };

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case "high":
        return "text-red-400 bg-red-400/10";
      case "medium":
        return "text-yellow-400 bg-yellow-400/10";
      case "low":
        return "text-green-400 bg-green-400/10";
      default:
        return "text-white/40 bg-white/5";
    }
  };

  const latestAnalysis = facialAnalysis[0];
  const previousAnalysis = facialAnalysis[1];

  return (
    <div className="space-y-6 mt-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-gradient-to-br from-[#00FF85] to-[#00CC6A] rounded-xl">
            <Moon className="w-6 h-6 text-[#0D0D0D]" />
          </div>
          <h3 className="text-2xl font-bold">Monitoramento Inteligente do Sono</h3>
        </div>
        <p className="text-white/60">
          Acompanhamento completo da sua noite de sono
        </p>
      </motion.div>

      {/* Sleep Report Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] border border-[#00FF85]/20 rounded-2xl p-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FF85]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#00FF85]" />
              Relatório da Última Noite
            </h4>
            <span className="text-sm text-white/50">
              {mounted ? new Date().toLocaleDateString("pt-BR") : "Hoje"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#0D0D0D]/50 rounded-xl p-4 border border-[#00FF85]/10"
            >
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-[#00FF85]" />
                <span className="text-sm text-white/60">Qualidade</span>
              </div>
              <p className="text-3xl font-bold text-[#00FF85]">{sleepQuality}%</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#0D0D0D]/50 rounded-xl p-4 border border-[#00FF85]/10"
            >
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-[#00FF85]" />
                <span className="text-sm text-white/60">Duração</span>
              </div>
              <p className="text-3xl font-bold">{sleepDuration}</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[#0D0D0D]/50 rounded-xl p-4 border border-[#00FF85]/10"
            >
              <div className="flex items-center gap-2 mb-2">
                <BedDouble className="w-4 h-4 text-[#00FF85]" />
                <span className="text-sm text-white/60">Sono Profundo</span>
              </div>
              <p className="text-3xl font-bold">{deepSleepPercentage}%</p>
            </motion.div>
          </div>

          <div className="bg-[#00FF85]/5 border border-[#00FF85]/20 rounded-xl p-4">
            <p className="text-sm text-white/80 mb-2">
              <strong className="text-[#00FF85]">Insight:</strong> Sua qualidade de sono está ótima! Continue mantendo suas rotinas noturnas.
            </p>
            <p className="text-sm text-white/60">
              <strong>Recomendação:</strong> Tente reduzir a exposição a telas 1 hora antes de dormir para melhorar ainda mais.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Sleep Events */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
      >
        <button
          onClick={() =>
            setExpandedSection(expandedSection === "events" ? null : "events")
          }
          className="w-full flex items-center justify-between mb-4"
        >
          <h4 className="text-xl font-bold flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#00FF85]" />
            Eventos da Noite ({sleepEvents.length})
          </h4>
          {expandedSection === "events" ? (
            <ChevronUp className="w-5 h-5 text-white/60" />
          ) : (
            <ChevronDown className="w-5 h-5 text-white/60" />
          )}
        </button>

        <AnimatePresence>
          {expandedSection === "events" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3"
            >
              {sleepEvents.map((event, index) => {
                const Icon = getEventIcon(event.type);
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#0D0D0D]/50 rounded-xl p-4 border border-white/5 hover:border-[#00FF85]/20 transition-all duration-300"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${getIntensityColor(event.intensity)}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium">{event.description}</p>
                          <span className="text-sm text-white/50">{event.time}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-white/40">
                          <span>Intensidade: {event.intensity}</span>
                          <span>Duração: {event.duration}min</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Hydration Reminders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
      >
        <button
          onClick={() =>
            setExpandedSection(expandedSection === "hydration" ? null : "hydration")
          }
          className="w-full flex items-center justify-between mb-4"
        >
          <h4 className="text-xl font-bold flex items-center gap-2">
            <Droplets className="w-5 h-5 text-blue-400" />
            Lembretes de Hidratação
          </h4>
          {expandedSection === "hydration" ? (
            <ChevronUp className="w-5 h-5 text-white/60" />
          ) : (
            <ChevronDown className="w-5 h-5 text-white/60" />
          )}
        </button>

        <AnimatePresence>
          {expandedSection === "hydration" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {hydrationReminders.map((reminder, index) => (
                <motion.button
                  key={reminder.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleHydration(reminder.id)}
                  className={`p-4 rounded-xl border transition-all duration-300 ${
                    reminder.completed
                      ? "bg-blue-400/10 border-blue-400/30"
                      : "bg-[#0D0D0D]/50 border-white/5 hover:border-blue-400/20"
                  }`}
                >
                  <Droplets
                    className={`w-6 h-6 mx-auto mb-2 ${
                      reminder.completed ? "text-blue-400" : "text-white/40"
                    }`}
                  />
                  <p className="text-sm font-medium">{reminder.time}</p>
                  {reminder.completed && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="mt-1 text-xs text-blue-400"
                    >
                      ✓ Concluído
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Diabetic Settings Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-red-400" />
            <div>
              <h4 className="font-bold">Modo Diabético</h4>
              <p className="text-sm text-white/60">Alertas personalizados para cuidados</p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsDiabetic(!isDiabetic);
              if (!isDiabetic) setShowDiabeticSettings(true);
            }}
            className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
              isDiabetic ? "bg-[#00FF85]" : "bg-white/10"
            }`}
          >
            <motion.div
              animate={{ x: isDiabetic ? 24 : 2 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
            />
          </button>
        </div>

        <AnimatePresence>
          {isDiabetic && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 space-y-3"
            >
              {diabeticAlerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-xl border transition-all duration-300 ${
                    alert.completed
                      ? "bg-[#00FF85]/10 border-[#00FF85]/30"
                      : "bg-red-400/5 border-red-400/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        alert.completed ? "bg-[#00FF85]/20" : "bg-red-400/20"
                      }`}>
                        <Bell className={`w-5 h-5 ${
                          alert.completed ? "text-[#00FF85]" : "text-red-400"
                        }`} />
                      </div>
                      <div>
                        <p className="font-medium">{alert.description}</p>
                        <p className="text-sm text-white/50">{alert.time}</p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleDiabeticAlert(alert.id)}
                      className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                        alert.completed
                          ? "bg-white/5 text-white/60"
                          : "bg-red-400/20 text-red-400 hover:bg-red-400/30"
                      }`}
                    >
                      {alert.completed ? "✓ Feito" : "Confirmar"}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Facial Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
      >
        <button
          onClick={() =>
            setExpandedSection(expandedSection === "facial" ? null : "facial")
          }
          className="w-full flex items-center justify-between mb-4"
        >
          <h4 className="text-xl font-bold flex items-center gap-2">
            <Camera className="w-5 h-5 text-purple-400" />
            Análise Facial Diária
          </h4>
          {expandedSection === "facial" ? (
            <ChevronUp className="w-5 h-5 text-white/60" />
          ) : (
            <ChevronDown className="w-5 h-5 text-white/60" />
          )}
        </button>

        <AnimatePresence>
          {expandedSection === "facial" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="mb-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-4 font-bold flex items-center justify-center gap-2"
                >
                  <Camera className="w-5 h-5" />
                  Tirar Foto de Hoje
                </motion.button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-[#0D0D0D]/50 rounded-xl p-4 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-white/60">Olheiras</span>
                    <span className="text-sm font-bold">
                      {latestAnalysis.darkCircles}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${latestAnalysis.darkCircles}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-purple-500 to-purple-400"
                    />
                  </div>
                  <p className="text-xs text-white/40 mt-2">
                    {latestAnalysis.darkCircles < previousAnalysis.darkCircles
                      ? "↓ Melhorou"
                      : "↑ Piorou"}
                  </p>
                </div>

                <div className="bg-[#0D0D0D]/50 rounded-xl p-4 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-white/60">Inchaço</span>
                    <span className="text-sm font-bold">
                      {latestAnalysis.puffiness}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${latestAnalysis.puffiness}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
                    />
                  </div>
                  <p className="text-xs text-white/40 mt-2">
                    {latestAnalysis.puffiness < previousAnalysis.puffiness
                      ? "↓ Melhorou"
                      : "↑ Piorou"}
                  </p>
                </div>

                <div className="bg-[#0D0D0D]/50 rounded-xl p-4 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-white/60">Cansaço</span>
                    <span className="text-sm font-bold">
                      {latestAnalysis.tiredness}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${latestAnalysis.tiredness}%` }}
                      transition={{ duration: 1, delay: 0.4 }}
                      className="h-full bg-gradient-to-r from-orange-500 to-orange-400"
                    />
                  </div>
                  <p className="text-xs text-white/40 mt-2">
                    {latestAnalysis.tiredness < previousAnalysis.tiredness
                      ? "↓ Melhorou"
                      : "↑ Piorou"}
                  </p>
                </div>

                <div className="bg-[#0D0D0D]/50 rounded-xl p-4 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-white/60">Tom de Pele</span>
                    <span className="text-sm font-bold">
                      {latestAnalysis.skinTone}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${latestAnalysis.skinTone}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-[#00FF85] to-[#00CC6A]"
                    />
                  </div>
                  <p className="text-xs text-white/40 mt-2">
                    {latestAnalysis.skinTone > previousAnalysis.skinTone
                      ? "↑ Melhorou"
                      : "↓ Piorou"}
                  </p>
                </div>
              </div>

              <div className="bg-purple-400/5 border border-purple-400/20 rounded-xl p-4">
                <div className="flex items-start gap-2">
                  <Eye className="w-5 h-5 text-purple-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-purple-400 mb-1">
                      Análise de Hoje
                    </p>
                    <p className="text-sm text-white/70">
                      Suas olheiras diminuíram 10% em relação a ontem! Continue mantendo uma boa rotina de sono.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h5 className="text-sm font-bold mb-3 text-white/80">Evolução (5 dias)</h5>
                <div className="flex items-end justify-between gap-2 h-32">
                  {facialAnalysis.slice(0, 5).reverse().map((day, index) => (
                    <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${100 - day.tiredness}%` }}
                        transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                        className="w-full bg-gradient-to-t from-purple-500 to-purple-400 rounded-t-lg relative group"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#0D0D0D] border border-purple-400/20 rounded-lg px-2 py-1 text-xs whitespace-nowrap">
                          {100 - day.tiredness}%
                        </div>
                      </motion.div>
                      <span className="text-xs text-white/40">
                        {mounted ? new Date(day.date).getDate() : index + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-xl p-4 text-center"
        >
          <Zap className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
          <p className="text-2xl font-bold">{sleepEvents.length}</p>
          <p className="text-xs text-white/50">Eventos</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-xl p-4 text-center"
        >
          <Droplets className="w-6 h-6 text-blue-400 mx-auto mb-2" />
          <p className="text-2xl font-bold">
            {hydrationReminders.filter((h) => h.completed).length}/{hydrationReminders.length}
          </p>
          <p className="text-xs text-white/50">Hidratação</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-xl p-4 text-center"
        >
          <Heart className="w-6 h-6 text-red-400 mx-auto mb-2" />
          <p className="text-2xl font-bold">
            {isDiabetic ? diabeticAlerts.filter((a) => a.completed).length : 0}/{isDiabetic ? diabeticAlerts.length : 0}
          </p>
          <p className="text-xs text-white/50">Alertas</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-xl p-4 text-center"
        >
          <Camera className="w-6 h-6 text-purple-400 mx-auto mb-2" />
          <p className="text-2xl font-bold">{facialAnalysis.length}</p>
          <p className="text-xs text-white/50">Análises</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
