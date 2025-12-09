"use client";

import { motion } from "framer-motion";
import { User, Moon, Bell, Palette, Clock, Save } from "lucide-react";
import { useState } from "react";

interface UserPreferences {
  name: string;
  sleepGoal: number;
  bedTimeReminder: string;
  theme: "dark" | "light";
  notifications: boolean;
}

export default function Perfil() {
  const [preferences, setPreferences] = useState<UserPreferences>({
    name: "Usuário",
    sleepGoal: 8,
    bedTimeReminder: "22:00",
    theme: "dark",
    notifications: true,
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 max-w-4xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-2">
          Perfil e Preferências ⚙️
        </h2>
        <p className="text-white/60 text-lg">
          Personalize sua experiência de sono
        </p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-gradient-to-br from-[#00FF85] to-[#00CC6A] rounded-3xl p-8 mb-8 relative overflow-hidden"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"
        />
        
        <div className="relative z-10 flex items-center gap-6">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-24 h-24 bg-[#0D0D0D]/20 rounded-2xl flex items-center justify-center"
          >
            <User className="w-12 h-12 text-[#0D0D0D]" />
          </motion.div>
          
          <div>
            <h3 className="text-3xl font-bold text-[#0D0D0D] mb-2">
              {preferences.name}
            </h3>
            <p className="text-[#0D0D0D]/70 text-lg">
              Dormindo melhor a cada dia 🌙
            </p>
          </div>
        </div>
      </motion.div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Personal Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#00FF85]/10 rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-[#00FF85]" />
            </div>
            <h3 className="text-xl font-bold">Informações Pessoais</h3>
          </div>

          <div>
            <label className="block text-sm text-white/60 mb-2">Nome</label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              type="text"
              value={preferences.name}
              onChange={(e) => setPreferences({ ...preferences, name: e.target.value })}
              className="w-full bg-[#0D0D0D] border border-[#00FF85]/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF85] transition-all duration-300"
            />
          </div>
        </motion.div>

        {/* Sleep Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#00FF85]/10 rounded-xl flex items-center justify-center">
              <Moon className="w-5 h-5 text-[#00FF85]" />
            </div>
            <h3 className="text-xl font-bold">Meta de Sono</h3>
          </div>

          <div>
            <label className="block text-sm text-white/60 mb-3">
              Horas de sono desejadas por noite: <span className="text-[#00FF85] font-bold">{preferences.sleepGoal}h</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              type="range"
              min="6"
              max="10"
              step="0.5"
              value={preferences.sleepGoal}
              onChange={(e) => setPreferences({ ...preferences, sleepGoal: parseFloat(e.target.value) })}
              className="w-full h-2 bg-[#0D0D0D] rounded-lg appearance-none cursor-pointer accent-[#00FF85]"
            />
            <div className="flex justify-between text-xs text-white/40 mt-2">
              <span>6h</span>
              <span>10h</span>
            </div>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#00FF85]/10 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-[#00FF85]" />
            </div>
            <h3 className="text-xl font-bold">Lembretes</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Notificações</p>
                <p className="text-sm text-white/60">Receber lembretes para dormir</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setPreferences({ ...preferences, notifications: !preferences.notifications })}
                className={`w-14 h-8 rounded-full transition-all duration-300 ${
                  preferences.notifications ? "bg-[#00FF85]" : "bg-white/20"
                }`}
              >
                <motion.div
                  animate={{ x: preferences.notifications ? 24 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="w-6 h-6 bg-white rounded-full"
                />
              </motion.button>
            </div>

            {preferences.notifications && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label className="block text-sm text-white/60 mb-2">Horário do lembrete</label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="time"
                  value={preferences.bedTimeReminder}
                  onChange={(e) => setPreferences({ ...preferences, bedTimeReminder: e.target.value })}
                  className="w-full bg-[#0D0D0D] border border-[#00FF85]/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF85] transition-all duration-300"
                />
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Theme */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#00FF85]/10 rounded-xl flex items-center justify-center">
              <Palette className="w-5 h-5 text-[#00FF85]" />
            </div>
            <h3 className="text-xl font-bold">Aparência</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPreferences({ ...preferences, theme: "dark" })}
              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                preferences.theme === "dark"
                  ? "border-[#00FF85] bg-[#00FF85]/10"
                  : "border-[#00FF85]/20 bg-[#0D0D0D]/50"
              }`}
            >
              <Moon className="w-8 h-8 mx-auto mb-2 text-[#00FF85]" />
              <p className="font-medium">Escuro</p>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPreferences({ ...preferences, theme: "light" })}
              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                preferences.theme === "light"
                  ? "border-[#00FF85] bg-[#00FF85]/10"
                  : "border-[#00FF85]/20 bg-[#0D0D0D]/50"
              }`}
            >
              <Clock className="w-8 h-8 mx-auto mb-2 text-amber-400" />
              <p className="font-medium">Claro</p>
            </motion.button>
          </div>
        </motion.div>

        {/* Save Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          disabled={isSaving}
          className="w-full bg-gradient-to-br from-[#00FF85] to-[#00CC6A] text-[#0D0D0D] rounded-2xl p-6 font-bold text-lg flex items-center justify-center gap-3 group disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Save className="w-6 h-6" />
              </motion.div>
              Salvando...
            </>
          ) : (
            <>
              <Save className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              Salvar Preferências
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
