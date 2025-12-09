"use client";

import { motion } from "framer-motion";
import { Lightbulb, Moon, Coffee, Brain, Heart, Sparkles } from "lucide-react";
import { useState } from "react";

interface Tip {
  id: string;
  title: string;
  description: string;
  icon: any;
  category: string;
  color: string;
}

const tips: Tip[] = [
  {
    id: "1",
    title: "Evite cafeína após 15h",
    description: "A cafeína pode permanecer no seu sistema por até 6 horas, prejudicando a qualidade do sono.",
    icon: Coffee,
    category: "Alimentação",
    color: "from-amber-500 to-orange-500",
  },
  {
    id: "2",
    title: "Mantenha o quarto escuro",
    description: "A escuridão estimula a produção de melatonina, hormônio essencial para o sono.",
    icon: Moon,
    category: "Ambiente",
    color: "from-blue-500 to-indigo-500",
  },
  {
    id: "3",
    title: "Pratique respiração profunda",
    description: "Técnicas de respiração ajudam a reduzir o estresse e preparar o corpo para dormir.",
    icon: Brain,
    category: "Relaxamento",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "4",
    title: "Exercite-se regularmente",
    description: "Atividade física melhora a qualidade do sono, mas evite exercícios intensos antes de dormir.",
    icon: Heart,
    category: "Saúde",
    color: "from-red-500 to-rose-500",
  },
  {
    id: "5",
    title: "Crie uma rotina consistente",
    description: "Dormir e acordar no mesmo horário todos os dias regula seu relógio biológico.",
    icon: Sparkles,
    category: "Hábitos",
    color: "from-cyan-500 to-teal-500",
  },
];

export default function Dicas() {
  const [selectedTip, setSelectedTip] = useState<string | null>(null);

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 max-w-6xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-2">
          Dicas para Melhor Sono 💡
        </h2>
        <p className="text-white/60 text-lg">
          Sugestões diárias para melhorar sua qualidade de sono
        </p>
      </motion.div>

      {/* Daily Highlight */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-8 bg-gradient-to-br from-[#00FF85] to-[#00CC6A] rounded-3xl p-8 relative overflow-hidden"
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
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#0D0D0D]/20 rounded-xl flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-[#0D0D0D]" />
            </div>
            <span className="text-[#0D0D0D]/70 font-medium">Dica do Dia</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0D0D0D] mb-3">
            {tips[0].title}
          </h3>
          <p className="text-[#0D0D0D]/80 text-lg">
            {tips[0].description}
          </p>
        </div>
      </motion.div>

      {/* Tips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tips.map((tip, index) => {
          const Icon = tip.icon;
          const isSelected = selectedTip === tip.id;

          return (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              onClick={() => setSelectedTip(isSelected ? null : tip.id)}
              className={`bg-[#1A1A1A] border rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                isSelected
                  ? "border-[#00FF85] shadow-lg shadow-[#00FF85]/20"
                  : "border-[#00FF85]/10 hover:border-[#00FF85]/30"
              }`}
            >
              <div className="flex items-start gap-4">
                <motion.div
                  animate={isSelected ? { rotate: 360 } : {}}
                  transition={{ duration: 0.5 }}
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tip.color} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </motion.div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[#00FF85] font-medium">
                      {tip.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{tip.title}</h3>
                  <motion.p
                    initial={false}
                    animate={{
                      height: isSelected ? "auto" : "3rem",
                      opacity: isSelected ? 1 : 0.7,
                    }}
                    className="text-white/60 text-sm overflow-hidden"
                  >
                    {tip.description}
                  </motion.p>
                </div>
              </div>

              {isSelected && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-[#00FF85]/20"
                >
                  <button className="w-full bg-[#00FF85]/10 hover:bg-[#00FF85]/20 text-[#00FF85] rounded-xl py-3 font-medium transition-colors">
                    Adicionar à Rotina
                  </button>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Fun Fact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#00FF85]/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-[#00FF85]" />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2">Você sabia?</h3>
            <p className="text-white/60">
              Adultos precisam de 7-9 horas de sono por noite para manter a saúde física e mental ideal. 
              A privação crônica de sono está ligada a problemas como obesidade, diabetes e doenças cardíacas.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
