import { motion } from "motion/react";
import { Flame, Trash2, Check } from "lucide-react";
import { useState } from "react";

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  glow: string;
  streak: number;
  completedToday: boolean;
  completedDays: boolean[];
}

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onDeleteStart: () => void;
}

export function HabitCard({ habit, onToggle, onDelete, onDeleteStart }: HabitCardProps) {
  const [hovered, setHovered] = useState(false);

  const handleDelete = () => {
    onDeleteStart();
    setTimeout(() => onDelete(habit.id), 320);
  };
  console.log(habit.name, habit.completedDays);
  const last7 = habit.completedDays.slice(-7);
  const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl p-5 border relative overflow-hidden"
      style={{
        background: hovered
          ? `linear-gradient(135deg, rgba(19, 16, 42, 0.95) 0%, ${habit.color}12 100%)`
          : "rgba(19, 16, 42, 0.85)",
        borderColor: hovered ? habit.color + "50" : "rgba(139, 92, 246, 0.18)",
        transition: "background 0.25s ease, border-color 0.25s ease",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Subtle glow blob */}
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle, ${habit.color} 0%, transparent 70%)`,
          opacity: hovered ? 0.3 : 0.12,
        }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1, rotate: [0, -8, 8, 0] }}
            transition={{ duration: 0.4 }}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: habit.color + "22", border: `1.5px solid ${habit.color}40` }}
          >
            {habit.icon}
          </motion.div>
          <div>
            <p style={{ color: "#f0eeff", fontWeight: 600, fontSize: "1rem" }}>{habit.name}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Flame className="w-3.5 h-3.5" style={{ color: habit.streak > 0 ? "#f59e0b" : "#4a4270" }} />
              <span style={{ color: habit.streak > 0 ? "#fbbf24" : "#4a4270", fontSize: "0.82rem", fontFamily: "'DM Mono', monospace" }}>
                {habit.streak} day streak
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Delete */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDelete}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{
              color: "#6b7280",
              background: "rgba(239, 68, 68, 0.1)",
              opacity: hovered ? 1 : 0,
              pointerEvents: hovered ? "auto" : "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#ef4444";
              (e.currentTarget as HTMLElement).style.background = "rgba(239, 68, 68, 0.2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#6b7280";
              (e.currentTarget as HTMLElement).style.background = "rgba(239, 68, 68, 0.1)";
            }}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </motion.button>

          {/* Toggle check */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => onToggle(habit.id)}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
            style={{
              background: habit.completedToday ? habit.color : "rgba(26, 22, 48, 0.8)",
              border: `2px solid ${habit.completedToday ? habit.color : "rgba(139, 92, 246, 0.3)"}`,
              boxShadow: habit.completedToday ? `0 0 16px ${habit.glow}` : "none",
            }}
          >
            {habit.completedToday && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
              >
                <Check className="w-4 h-4 text-white" />
              </motion.div>
            )}
          </motion.button>
        </div>
      </div>

      {/* Last 7 days */}
      <div>
        <p style={{ color: "#4a4270", fontSize: "0.75rem", fontWeight: 500, marginBottom: "6px" }}>Last 7 days</p>
        <div className="flex gap-1.5">
          {last7.map((done, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full h-2 rounded-full transition-all duration-300"
                style={{
                  background: done ? habit.color : "rgba(139, 92, 246, 0.12)",
                  boxShadow: done ? `0 0 6px ${habit.glow}` : "none",
                }}
              />
              <span style={{ color: "#4a4270", fontSize: "0.65rem", fontFamily: "'DM Mono', monospace" }}>
                {dayLabels[i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
