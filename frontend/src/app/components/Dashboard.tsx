import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, LogOut, Flame, Target, TrendingUp, Award, Zap } from "lucide-react";
import { HabitCard, type Habit } from "./HabitCard";
import { AddHabitModal } from "./AddHabitModal";
const API_URL = import.meta.env.VITE_API_URL;

const INITIAL_HABITS: Habit[] = [
  {
    id: "1",
    name: "Morning Run",
    icon: "🏃",
    color: "#8b5cf6",
    glow: "rgba(139, 92, 246, 0.4)",
    streak: 12,
    completedToday: true,
    completedDays: [true, true, false, true, true, true, true, true, true, false, true, true, true, true],
  },
  {
    id: "2",
    name: "Read 30 Minutes",
    icon: "📚",
    color: "#10b981",
    glow: "rgba(16, 185, 129, 0.4)",
    streak: 5,
    completedToday: false,
    completedDays: [true, false, true, true, false, false, true, true, true, true, false, true, true, true],
  },
  {
    id: "3",
    name: "Drink 8 Glasses",
    icon: "💧",
    color: "#0ea5e9",
    glow: "rgba(14, 165, 233, 0.4)",
    streak: 21,
    completedToday: true,
    completedDays: [true, true, true, true, true, true, false, true, true, true, true, true, true, true],
  },
  {
    id: "4",
    name: "Meditate",
    icon: "🧘",
    color: "#ec4899",
    glow: "rgba(236, 72, 153, 0.4)",
    streak: 3,
    completedToday: false,
    completedDays: [false, true, false, false, true, false, true, false, false, true, true, true, false, true],
  },
];

interface DashboardProps {
  userId: number | null;
  userName: string;
  onLogout: () => void;
}

export function Dashboard({
  userId,
  userName,
  onLogout,
}: DashboardProps) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());
useEffect(() => {
  if (!userId) return;

   fetch(`${API_URL}/api/habits/${userId}`)
    .then((response) => response.json())
    .then((data) => {
      setHabits(data);
    })
    .catch((error) => {
      console.error(error);
    });
}, [userId]);

  const firstName = userName.split(" ")[0];
  const completedToday = habits.filter((h) => h.completedToday).length;
  const totalHabits = habits.length;
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;
  const longestStreak = Math.max(...habits.map((h) => h.streak), 0);
  const totalStreakDays = habits.reduce((sum, h) => sum + h.streak, 0);

 const toggleHabit = async (id: string) => {

  await fetch(
    `${API_URL}/api/habits/${id}/toggle`,
    {
      method: "PUT",
    }
  );

  const response = await fetch(
    `${API_URL}/api/habits/${userId}`
  );

  const data = await response.json();

  setHabits(data);
};
  const deleteHabit = async (id: string) => {

  await fetch(
    `${API_URL}/api/habits/${id}`,
    {
      method: "DELETE",
    }
  );

 const response = await fetch(
  `${API_URL}/api/habits/${userId}`
);

  const habits = await response.json();

  setHabits(habits);
};

  const startDelete = (id: string) => {
    setDeletingIds((prev) => new Set(prev).add(id));
  };

 const addHabit = async (data: {
  name: string;
  icon: string;
  color: string;
  glow: string;
}) => {

const newHabit = {
  id: crypto.randomUUID(),
  user_id: userId,
  name: data.name,
  icon: data.icon,
  color: data.color,
  glow: data.glow,
};

  await fetch(`${API_URL}/api/habits`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newHabit),
  });

  const response = await fetch(
  `${API_URL}/api/habits/${userId}`
);

  const habits = await response.json();

  setHabits(habits);
};

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="min-h-screen relative" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Mesh background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-20" style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-15" style={{ background: "radial-gradient(circle, #10b981 0%, transparent 70%)" }} />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-8" style={{ background: "radial-gradient(ellipse, #ec4899 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <p style={{ color: "#8878c0", fontSize: "0.875rem" }}>{getGreeting()},</p>
            <h1 style={{ fontFamily: "'Roboto Slab', serif", fontSize: "1.9rem", fontWeight: 700, color: "#f0eeff", letterSpacing: "-0.02em" }}>
              {firstName} 👋
            </h1>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200"
            style={{ color: "#8878c0", background: "rgba(26, 22, 48, 0.6)", border: "1px solid rgba(139, 92, 246, 0.18)", fontSize: "0.875rem" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#f0eeff";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.4)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#8878c0";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.18)";
            }}
          >
            <LogOut className="w-4 h-4" />
            Log out
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 mb-6 sm:grid-cols-4">
          {[
            { icon: <Target className="w-4 h-4" />, label: "Today", value: `${completedToday}/${totalHabits}`, color: "#8b5cf6" },
            { icon: <TrendingUp className="w-4 h-4" />, label: "Completion", value: `${completionRate}%`, color: "#10b981" },
            { icon: <Flame className="w-4 h-4" />, label: "Best Streak", value: `${longestStreak}d`, color: "#f59e0b" },
            { icon: <Award className="w-4 h-4" />, label: "Total Days", value: totalStreakDays, color: "#ec4899" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-4 border"
              style={{ background: "rgba(19, 16, 42, 0.85)", borderColor: "rgba(139, 92, 246, 0.18)", backdropFilter: "blur(10px)" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span style={{ color: stat.color }}>{stat.icon}</span>
                <span style={{ color: "#8878c0", fontSize: "0.75rem" }}>{stat.label}</span>
              </div>
              <p style={{ color: "#f0eeff", fontFamily: "'DM Mono', monospace", fontSize: "1.4rem", fontWeight: 500 }}>
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.45 }}
          className="mb-7 p-5 rounded-2xl border"
          style={{ background: "rgba(19, 16, 42, 0.85)", borderColor: "rgba(139, 92, 246, 0.18)", backdropFilter: "blur(10px)" }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" style={{ color: "#f59e0b" }} />
              <span style={{ color: "#c4b8ff", fontWeight: 600, fontSize: "0.9rem" }}>Today's Progress</span>
            </div>
            <span style={{ color: "#8878c0", fontSize: "0.82rem", fontFamily: "'DM Mono', monospace" }}>
              {completedToday} of {totalHabits} done
            </span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: "rgba(139, 92, 246, 0.12)" }}>
            <motion.div
              className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${completionRate}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              style={{ background: completionRate === 100 ? "linear-gradient(90deg, #10b981, #059669)" : "linear-gradient(90deg, #7c3aed, #a78bfa)", boxShadow: completionRate === 100 ? "0 0 12px rgba(16, 185, 129, 0.5)" : "0 0 12px rgba(139, 92, 246, 0.5)" }}
            />
          </div>
          {completionRate === 100 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 text-center"
              style={{ color: "#10b981", fontSize: "0.82rem", fontWeight: 600 }}
            >
              🎉 All habits done today! You're on fire!
            </motion.p>
          )}
        </motion.div>

        {/* Habits header */}
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ color: "#f0eeff", fontFamily: "'Roboto Slab', serif", fontSize: "1.2rem", fontWeight: 600 }}>
            My Habits
            <span className="ml-2 px-2 py-0.5 rounded-full text-xs" style={{ background: "rgba(139, 92, 246, 0.2)", color: "#a78bfa", fontFamily: "'DM Mono', monospace" }}>
              {totalHabits}
            </span>
          </h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
              boxShadow: "0 0 20px rgba(139, 92, 246, 0.35)",
              fontSize: "0.875rem",
              fontWeight: 600,
            }}
          >
            <Plus className="w-4 h-4" />
            Add Habit
          </motion.button>
        </div>

        {/* Habit cards */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {habits.map((habit) => (
              <motion.div
                key={habit.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{
                  opacity: deletingIds.has(habit.id) ? 0 : 1,
                  y: deletingIds.has(habit.id) ? -10 : 0,
                  scale: deletingIds.has(habit.id) ? 0.9 : 1,
                }}
                exit={{ opacity: 0, scale: 0.88, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <HabitCard
                  habit={habit}
                  onToggle={toggleHabit}
                  onDelete={deleteHabit}
                  onDeleteStart={() => startDelete(habit.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {habits.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center rounded-2xl border"
              style={{ background: "rgba(19, 16, 42, 0.6)", borderColor: "rgba(139, 92, 246, 0.15)", borderStyle: "dashed" }}
            >
              <p className="text-4xl mb-3">🌱</p>
              <p style={{ color: "#c4b8ff", fontWeight: 600 }}>No habits yet</p>
              <p style={{ color: "#4a4270", fontSize: "0.875rem", marginTop: "4px" }}>Add your first habit to get started</p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setModalOpen(true)}
                className="mt-5 px-5 py-2.5 rounded-xl text-white inline-flex items-center gap-2"
                style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)", fontSize: "0.875rem", fontWeight: 600 }}
              >
                <Plus className="w-4 h-4" />
                Add your first habit
              </motion.button>
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center mt-10" style={{ color: "#2d2555", fontSize: "0.75rem" }}>
          StreakForge · Keep showing up
        </p>
      </div>

      <AddHabitModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={addHabit} />
    </div>
  );
}
