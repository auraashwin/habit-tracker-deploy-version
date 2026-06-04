import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Plus } from "lucide-react";

const HABIT_ICONS = ["🏃", "📚", "💧", "🧘", "🥗", "💪", "🎨", "🎵", "✍️", "🌿", "😴", "🧹", "💊", "🚴", "🍎"];
const HABIT_COLORS = [
  { label: "Violet", value: "#8b5cf6", glow: "rgba(139, 92, 246, 0.4)" },
  { label: "Emerald", value: "#10b981", glow: "rgba(16, 185, 129, 0.4)" },
  { label: "Rose", value: "#f43f5e", glow: "rgba(244, 63, 94, 0.4)" },
  { label: "Amber", value: "#f59e0b", glow: "rgba(245, 158, 11, 0.4)" },
  { label: "Sky", value: "#0ea5e9", glow: "rgba(14, 165, 233, 0.4)" },
  { label: "Pink", value: "#ec4899", glow: "rgba(236, 72, 153, 0.4)" },
];

interface AddHabitModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (habit: { name: string; icon: string; color: string; glow: string }) => void;
}

export function AddHabitModal({ open, onClose, onAdd }: AddHabitModalProps) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🏃");
  const [color, setColor] = useState(HABIT_COLORS[0]);
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!name.trim()) {
      setError("Please enter a habit name.");
      return;
    }
    onAdd({ name: name.trim(), icon, color: color.value, glow: color.glow });
    setName("");
    setIcon("🏃");
    setColor(HABIT_COLORS[0]);
    setError("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40"
            style={{ background: "rgba(5, 3, 15, 0.75)", backdropFilter: "blur(4px)" }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <div
              className="w-full max-w-md rounded-2xl p-7 border"
              style={{ background: "rgba(19, 16, 42, 0.97)", backdropFilter: "blur(24px)", borderColor: "rgba(139, 92, 246, 0.3)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 style={{ color: "#f0eeff", fontFamily: "'Roboto Slab', serif", fontSize: "1.3rem", fontWeight: 600 }}>
                  New Habit
                </h2>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                  style={{ color: "#8878c0", background: "rgba(139, 92, 246, 0.1)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(139, 92, 246, 0.2)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(139, 92, 246, 0.1)")}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Habit name */}
              <div className="mb-5">
                <label style={{ color: "#c4b8ff", fontSize: "0.875rem", fontWeight: 500 }}>Habit Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setError(""); }}
                  placeholder="e.g. Morning run, Read 20 pages…"
                  className="w-full mt-1.5 px-4 py-3 rounded-xl outline-none transition-all duration-200"
                  style={{ background: "rgba(26, 22, 48, 0.8)", border: `1px solid ${error ? "rgba(239, 68, 68, 0.5)" : "rgba(139, 92, 246, 0.25)"}`, color: "#f0eeff", fontSize: "0.95rem" }}
                  onFocus={(e) => (e.target.style.borderColor = "#8b5cf6")}
                  onBlur={(e) => (e.target.style.borderColor = error ? "rgba(239, 68, 68, 0.5)" : "rgba(139, 92, 246, 0.25)")}
                  onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                />
                {error && <p className="mt-1 text-sm" style={{ color: "#fca5a5" }}>{error}</p>}
              </div>

              {/* Icon picker */}
              <div className="mb-5">
                <label style={{ color: "#c4b8ff", fontSize: "0.875rem", fontWeight: 500 }}>Icon</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {HABIT_ICONS.map((ic) => (
                    <button
                      key={ic}
                      onClick={() => setIcon(ic)}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-150"
                      style={{
                        background: icon === ic ? color.value + "33" : "rgba(26, 22, 48, 0.6)",
                        border: `1.5px solid ${icon === ic ? color.value : "rgba(139, 92, 246, 0.15)"}`,
                        transform: icon === ic ? "scale(1.1)" : "scale(1)",
                      }}
                    >
                      {ic}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color picker */}
              <div className="mb-7">
                <label style={{ color: "#c4b8ff", fontSize: "0.875rem", fontWeight: 500 }}>Color</label>
                <div className="mt-2 flex gap-2.5">
                  {HABIT_COLORS.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => setColor(c)}
                      className="w-8 h-8 rounded-full transition-all duration-150 relative"
                      style={{ background: c.value, boxShadow: color.value === c.value ? `0 0 12px ${c.glow}` : "none", transform: color.value === c.value ? "scale(1.2)" : "scale(1)" }}
                    >
                      {color.value === c.value && (
                        <div className="absolute inset-0 rounded-full border-2 border-white/60" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview */}
              <div className="mb-6 p-4 rounded-xl flex items-center gap-3" style={{ background: color.value + "15", border: `1px solid ${color.value}30` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: color.value + "25" }}>
                  {icon}
                </div>
                <div>
                  <p style={{ color: "#f0eeff", fontWeight: 600, fontSize: "0.95rem" }}>{name || "Your habit name"}</p>
                  <p style={{ color: "#8878c0", fontSize: "0.8rem" }}>0 day streak · Starting today</p>
                </div>
              </div>

              <motion.button
                onClick={handleAdd}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3.5 rounded-xl text-white flex items-center justify-center gap-2 transition-all duration-200"
                style={{
                  background: `linear-gradient(135deg, ${color.value} 0%, ${color.value}cc 100%)`,
                  boxShadow: `0 0 24px ${color.glow}`,
                  fontSize: "0.95rem",
                  fontWeight: 600,
                }}
              >
                <Plus className="w-4 h-4" />
                Add Habit
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
