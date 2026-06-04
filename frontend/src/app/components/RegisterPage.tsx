import { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, Flame, CheckCircle2 } from "lucide-react";

interface RegisterPageProps {
  onRegister: (name: string, email: string, password: string) => void;
  onGoToLogin: () => void;
}

export function RegisterPage({ onRegister, onGoToLogin }: RegisterPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const API_URL = import.meta.env.VITE_API_URL;

  const passwordStrength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthLabels = ["", "Weak", "Good", "Strong"];
  const strengthColors = ["", "#ef4444", "#f59e0b", "#10b981"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
   setError("");
setLoading(true);

try {
  const response = await fetch(
    `${API_URL}/api/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: name,
        email: email,
        password: password,
      }),
    }
  );

  const result = await response.json();

  if (result.success) {
    onGoToLogin();
  } else {
    setError(result.message);
  }

} catch (error) {
  setError("Could not connect to server");
} finally {
  setLoading(false);
}
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Mesh gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-15%] right-[-5%] w-[550px] h-[550px] rounded-full opacity-25" style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-15%] left-[-5%] w-[450px] h-[450px] rounded-full opacity-20" style={{ background: "radial-gradient(circle, #10b981 0%, transparent 70%)" }} />
        <div className="absolute top-[50%] left-[30%] w-[280px] h-[280px] rounded-full opacity-12" style={{ background: "radial-gradient(circle, #f59e0b 0%, transparent 70%)" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{ background: "linear-gradient(135deg, #10b981 0%, #059669 100%)" }}>
            <Flame className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-white mb-1" style={{ fontFamily: "'Roboto Slab', serif", fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
            StreakForge
          </h1>
          <p style={{ color: "#8878c0", fontSize: "0.95rem" }}>Your journey to better habits starts here</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-8 border" style={{ background: "rgba(19, 16, 42, 0.85)", backdropFilter: "blur(20px)", borderColor: "rgba(139, 92, 246, 0.25)" }}>
          <h2 className="mb-6" style={{ color: "#f0eeff", fontFamily: "'Roboto Slab', serif", fontSize: "1.4rem", fontWeight: 600 }}>
            Create your account
          </h2>

          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-4 px-4 py-3 rounded-xl text-sm"
              style={{ background: "rgba(239, 68, 68, 0.15)", color: "#fca5a5", border: "1px solid rgba(239, 68, 68, 0.3)" }}
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label style={{ color: "#c4b8ff", fontSize: "0.875rem", fontWeight: 500 }}>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Johnson"
                className="w-full mt-1.5 px-4 py-3 rounded-xl outline-none transition-all duration-200"
                style={{ background: "rgba(26, 22, 48, 0.8)", border: "1px solid rgba(139, 92, 246, 0.25)", color: "#f0eeff", fontSize: "0.95rem" }}
                onFocus={(e) => (e.target.style.borderColor = "#8b5cf6")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(139, 92, 246, 0.25)")}
              />
            </div>

            <div>
              <label style={{ color: "#c4b8ff", fontSize: "0.875rem", fontWeight: 500 }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full mt-1.5 px-4 py-3 rounded-xl outline-none transition-all duration-200"
                style={{ background: "rgba(26, 22, 48, 0.8)", border: "1px solid rgba(139, 92, 246, 0.25)", color: "#f0eeff", fontSize: "0.95rem" }}
                onFocus={(e) => (e.target.style.borderColor = "#8b5cf6")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(139, 92, 246, 0.25)")}
              />
            </div>

            <div>
              <label style={{ color: "#c4b8ff", fontSize: "0.875rem", fontWeight: 500 }}>Password</label>
              <div className="relative mt-1.5">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full px-4 py-3 pr-12 rounded-xl outline-none transition-all duration-200"
                  style={{ background: "rgba(26, 22, 48, 0.8)", border: "1px solid rgba(139, 92, 246, 0.25)", color: "#f0eeff", fontSize: "0.95rem" }}
                  onFocus={(e) => (e.target.style.borderColor = "#8b5cf6")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(139, 92, 246, 0.25)")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg transition-colors"
                  style={{ color: "#8878c0" }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {/* Password strength bar */}
              {password.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2">
                  <div className="flex gap-1.5 mb-1">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex-1 h-1 rounded-full transition-all duration-300"
                        style={{ background: i <= passwordStrength ? strengthColors[passwordStrength] : "rgba(139, 92, 246, 0.2)" }}
                      />
                    ))}
                  </div>
                  <p className="text-xs" style={{ color: strengthColors[passwordStrength] }}>
                    {strengthLabels[passwordStrength]}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Perks */}
            <div className="flex flex-col gap-2 py-3 px-4 rounded-xl" style={{ background: "rgba(16, 185, 129, 0.08)", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
              {["Track daily habits & build streaks", "Get insights on your consistency", "Free forever, no credit card needed"].map((perk) => (
                <div key={perk} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#10b981" }} />
                  <span style={{ color: "#6ee7b7", fontSize: "0.82rem" }}>{perk}</span>
                </div>
              ))}
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl text-white transition-all duration-200"
              style={{
                background: loading ? "rgba(16, 185, 129, 0.4)" : "linear-gradient(135deg, #059669 0%, #10b981 100%)",
                boxShadow: loading ? "none" : "0 0 30px rgba(16, 185, 129, 0.35)",
                fontSize: "0.95rem",
                fontWeight: 600,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating account…
                </span>
              ) : (
                "Start Building Habits"
              )}
            </motion.button>
          </form>

          <p className="mt-6 text-center" style={{ color: "#8878c0", fontSize: "0.875rem" }}>
            Already have an account?{" "}
            <button
              onClick={onGoToLogin}
              className="transition-colors"
              style={{ color: "#a78bfa", fontWeight: 600 }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#c4b8ff")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#a78bfa")}
            >
              Sign in
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}export const API_URL = import.meta.env.VITE_API_URL;

