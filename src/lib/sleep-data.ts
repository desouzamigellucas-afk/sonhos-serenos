// Dados mock para o app Sonhos Serenos

export interface SleepMetric {
  date: string;
  hours: number;
  quality: number; // 0-100
  deepSleep: number; // minutos
  remSleep: number; // minutos
}

export interface Routine {
  id: string;
  title: string;
  icon: string;
  time: string;
  completed: boolean;
  streak: number;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
}

export interface Tip {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  content: string;
  likes: number;
  comments: number;
  timestamp: string;
}

// Dados mock
export const sleepHistory: SleepMetric[] = [
  { date: "2024-01-15", hours: 7.5, quality: 85, deepSleep: 120, remSleep: 90 },
  { date: "2024-01-16", hours: 6.8, quality: 72, deepSleep: 95, remSleep: 85 },
  { date: "2024-01-17", hours: 8.2, quality: 92, deepSleep: 145, remSleep: 110 },
  { date: "2024-01-18", hours: 7.0, quality: 78, deepSleep: 105, remSleep: 88 },
  { date: "2024-01-19", hours: 7.8, quality: 88, deepSleep: 130, remSleep: 95 },
  { date: "2024-01-20", hours: 6.5, quality: 68, deepSleep: 85, remSleep: 75 },
  { date: "2024-01-21", hours: 8.5, quality: 95, deepSleep: 155, remSleep: 115 },
];

export const routines: Routine[] = [
  { id: "1", title: "Meditação", icon: "Brain", time: "22:00", completed: true, streak: 7 },
  { id: "2", title: "Leitura", icon: "BookOpen", time: "22:30", completed: true, streak: 5 },
  { id: "3", title: "Chá relaxante", icon: "Coffee", time: "21:30", completed: false, streak: 3 },
  { id: "4", title: "Alongamento", icon: "Activity", time: "21:00", completed: true, streak: 12 },
];

export const badges: Badge[] = [
  { id: "1", title: "Dorminhoco", description: "7 dias seguidos com 8h de sono", icon: "Award", unlocked: true, progress: 100 },
  { id: "2", title: "Madrugador", description: "Acordar antes das 6h por 5 dias", icon: "Sunrise", unlocked: false, progress: 60 },
  { id: "3", title: "Zen Master", description: "30 dias de meditação noturna", icon: "Sparkles", unlocked: false, progress: 40 },
  { id: "4", title: "Qualidade Premium", description: "Atingir 90% de qualidade de sono", icon: "Star", unlocked: true, progress: 100 },
];

export const tips: Tip[] = [
  { id: "1", title: "Temperatura ideal", description: "Mantenha o quarto entre 18-22°C para melhor qualidade de sono", category: "Ambiente", icon: "Thermometer" },
  { id: "2", title: "Luz azul", description: "Evite telas 1h antes de dormir. A luz azul inibe a melatonina", category: "Tecnologia", icon: "Smartphone" },
  { id: "3", title: "Rotina consistente", description: "Durma e acorde no mesmo horário, mesmo nos fins de semana", category: "Hábitos", icon: "Clock" },
  { id: "4", title: "Exercícios", description: "Pratique atividades físicas, mas evite 3h antes de dormir", category: "Saúde", icon: "Dumbbell" },
];

export const communityPosts: CommunityPost[] = [
  { id: "1", author: "Maria Silva", avatar: "MS", content: "Consegui 7 dias seguidos de 8h de sono! A meditação antes de dormir fez toda diferença 🧘‍♀️", likes: 24, comments: 5, timestamp: "2h atrás" },
  { id: "2", author: "João Santos", avatar: "JS", content: "Dica: trocar o colchão foi a melhor decisão. Qualidade do sono subiu de 70% para 90%!", likes: 18, comments: 8, timestamp: "5h atrás" },
  { id: "3", author: "Ana Costa", avatar: "AC", content: "Alguém mais tem dificuldade em manter a rotina nos fins de semana? 😅", likes: 32, comments: 12, timestamp: "1d atrás" },
];
