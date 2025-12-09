"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Clock, CheckCircle2, Circle, Flame } from "lucide-react";
import { useState } from "react";

interface Routine {
  id: string;
  title: string;
  time: string;
  completed: boolean;
  streak: number;
  isExample?: boolean;
}

export default function Rotinas() {
  const [routines, setRoutines] = useState<Routine[]>([
    {
      id: "example-1",
      title: "Meditar por 10 minutos",
      time: "21:30",
      completed: false,
      streak: 0,
      isExample: true,
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newRoutine, setNewRoutine] = useState({ title: "", time: "21:00" });

  const addRoutine = () => {
    if (newRoutine.title.trim()) {
      setRoutines([
        ...routines,
        {
          id: Date.now().toString(),
          title: newRoutine.title,
          time: newRoutine.time,
          completed: false,
          streak: 0,
        },
      ]);
      setNewRoutine({ title: "", time: "21:00" });
      setShowAddForm(false);
    }
  };

  const deleteRoutine = (id: string) => {
    setRoutines(routines.filter((r) => r.id !== id));
  };

  const toggleComplete = (id: string) => {
    setRoutines(
      routines.map((r) =>
        r.id === id
          ? { ...r, completed: !r.completed, streak: !r.completed ? r.streak + 1 : r.streak }
          : r
      )
    );
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 max-w-5xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-2">
          Rotinas Noturnas 🌙
        </h2>
        <p className="text-white/60 text-lg">
          Crie hábitos saudáveis antes de dormir
        </p>
      </motion.div>

      {/* Add Routine Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-6"
      >
        {!showAddForm ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowAddForm(true)}
            className="w-full bg-gradient-to-br from-[#00FF85] to-[#00CC6A] text-[#0D0D0D] rounded-2xl p-6 font-bold text-lg flex items-center justify-center gap-3 group"
          >
            <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            Adicionar Nova Rotina
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-[#1A1A1A] border border-[#00FF85]/20 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold mb-4">Nova Rotina</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-white/60 mb-2">Título</label>
                <input
                  type="text"
                  value={newRoutine.title}
                  onChange={(e) => setNewRoutine({ ...newRoutine, title: e.target.value })}
                  placeholder="Ex: Ler por 20 minutos"
                  className="w-full bg-[#0D0D0D] border border-[#00FF85]/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#00FF85] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">Horário</label>
                <input
                  type="time"
                  value={newRoutine.time}
                  onChange={(e) => setNewRoutine({ ...newRoutine, time: e.target.value })}
                  className="w-full bg-[#0D0D0D] border border-[#00FF85]/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00FF85] transition-colors"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={addRoutine}
                  className="flex-1 bg-[#00FF85] text-[#0D0D0D] rounded-xl py-3 font-bold hover:bg-[#00CC6A] transition-colors"
                >
                  Adicionar
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-white/5 text-white rounded-xl py-3 font-medium hover:bg-white/10 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Routines List */}
      <div className="space-y-4">
        <AnimatePresence>
          {routines.map((routine, index) => (
            <motion.div
              key={routine.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-[#1A1A1A] border border-[#00FF85]/10 rounded-2xl p-6 hover:border-[#00FF85]/30 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleComplete(routine.id)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      routine.completed
                        ? "bg-[#00FF85] text-[#0D0D0D]"
                        : "bg-white/5 text-white/40 hover:bg-white/10"
                    }`}
                  >
                    {routine.completed ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </motion.button>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3
                        className={`text-lg font-bold transition-all duration-300 ${
                          routine.completed ? "line-through text-white/40" : ""
                        }`}
                      >
                        {routine.title}
                      </h3>
                      {routine.isExample && (
                        <span className="text-xs bg-[#00FF85]/20 text-[#00FF85] px-2 py-1 rounded-full">
                          Exemplo
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-white/50">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {routine.time}
                      </span>
                      {routine.streak > 0 && (
                        <span className="flex items-center gap-1 text-[#00FF85]">
                          <Flame className="w-4 h-4" />
                          {routine.streak} dias
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deleteRoutine(routine.id)}
                  className="p-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all duration-300 opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {routines.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-white/40"
          >
            <p className="text-lg">Nenhuma rotina criada ainda.</p>
            <p className="text-sm mt-2">Clique no botão acima para começar!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
