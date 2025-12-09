"use client";

import { useState } from "react";
import { Moon, Sun, Activity, TrendingUp, Award, Calendar, Lightbulb, BarChart3, User } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                <Moon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">
                Sonhos <span className="text-purple-300">Serenos</span>
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-black/10 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-3">
            {[
              { id: "dashboard", label: "Dashboard", icon: Activity },
              { id: "rotinas", label: "Rotinas", icon: Calendar },
              { id: "dicas", label: "Dicas", icon: Lightbulb },
              { id: "monitoramento", label: "Monitoramento", icon: BarChart3 },
              { id: "perfil", label: "Perfil", icon: User },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-purple-500 text-white"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Bem-vindo de volta! 👋
              </h2>
              <p className="text-white/70 text-lg">
                Veja como está seu sono hoje
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <Moon className="w-8 h-8 text-purple-300" />
                  <span className="text-green-400 text-sm">↑ 12%</span>
                </div>
                <h3 className="text-white/70 text-sm mb-1">Última Noite</h3>
                <p className="text-3xl font-bold text-white">7.5h</p>
                <p className="text-white/50 text-xs mt-1">de sono</p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="w-8 h-8 text-blue-300" />
                  <span className="text-green-400 text-sm">↑ 8%</span>
                </div>
                <h3 className="text-white/70 text-sm mb-1">Qualidade Média</h3>
                <p className="text-3xl font-bold text-white">85%</p>
                <p className="text-white/50 text-xs mt-1">últimos 7 dias</p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <TrendingUp className="w-8 h-8 text-green-300" />
                  <span className="text-white/50 text-sm">—</span>
                </div>
                <h3 className="text-white/70 text-sm mb-1">Sequência Atual</h3>
                <p className="text-3xl font-bold text-white">14</p>
                <p className="text-white/50 text-xs mt-1">dias consecutivos</p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <Award className="w-8 h-8 text-yellow-300" />
                  <span className="text-green-400 text-sm">↑ 2</span>
                </div>
                <h3 className="text-white/70 text-sm mb-1">Conquistas</h3>
                <p className="text-3xl font-bold text-white">8/12</p>
                <p className="text-white/50 text-xs mt-1">badges desbloqueados</p>
              </div>
            </div>

            {/* Sleep Quality Chart */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Qualidade do Sono</h3>
                <span className="text-sm text-white/50">Últimos 7 dias</span>
              </div>

              <div className="flex items-end justify-between gap-2 h-48">
                {[75, 82, 78, 88, 85, 90, 87].map((quality, index) => (
                  <div
                    key={index}
                    className="flex-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded-t-lg hover:from-purple-400 hover:to-pink-400 transition-all cursor-pointer"
                    style={{ height: `${quality}%` }}
                  />
                ))}
              </div>

              <div className="flex justify-between mt-4 text-xs text-white/40">
                {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl p-6 font-bold text-lg flex items-center justify-between hover:from-purple-400 hover:to-pink-400 transition-all">
                <span>Iniciar Rotina Noturna</span>
                <Moon className="w-6 h-6" />
              </button>

              <button className="bg-white/10 backdrop-blur-lg border border-white/20 text-white rounded-2xl p-6 font-bold text-lg flex items-center justify-between hover:bg-white/15 transition-all">
                <span>Ver Dicas do Dia</span>
                <Sun className="w-6 h-6 text-yellow-300" />
              </button>
            </div>
          </div>
        )}

        {activeTab === "rotinas" && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-purple-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Rotinas</h2>
            <p className="text-white/70">Configure suas rotinas de sono aqui</p>
          </div>
        )}

        {activeTab === "dicas" && (
          <div className="text-center py-12">
            <Lightbulb className="w-16 h-16 text-yellow-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Dicas</h2>
            <p className="text-white/70">Descubra dicas para melhorar seu sono</p>
          </div>
        )}

        {activeTab === "monitoramento" && (
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-blue-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Monitoramento</h2>
            <p className="text-white/70">Acompanhe seus dados de sono</p>
          </div>
        )}

        {activeTab === "perfil" && (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-green-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Perfil</h2>
            <p className="text-white/70">Gerencie suas configurações</p>
          </div>
        )}
      </main>
    </div>
  );
}
