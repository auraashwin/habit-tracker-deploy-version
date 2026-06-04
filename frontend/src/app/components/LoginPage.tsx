import { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, Flame, Sparkles } from "lucide-react";
const API_URL = import.meta.env.VITE_API_URL;

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
  onGoToRegister: () => void;
}

export function LoginPage({ onLogin, onGoToRegister }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
setLoading(true);

try {

  const response = await fetch(
    "http://127.0.0.1:5000/api/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  const result = await response.json();

  if (result.success) {

    localStorage.setItem(
      "user",
      JSON.stringify(result.user)
    );

    onLogin(email, password);

  } else {

    setError(result.message);

  }

} catch (error) {

  setError("Server connection failed");

} finally {

  setLoading(false);

}
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Mesh gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-30" style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-25" style={{ background: "radial-gradient(circle, #10b981 0%, transparent 70%)" }} />
        <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full opacity-15" style={{ background: "radial-gradient(circle, #ec4899 0%, transparent 70%)" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{ background: "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)" }}>
            <Flame className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-white mb-1" style={{ fontFamily: "'Roboto Slab', serif", fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
            StreakForge
          </h1>
          <p style={{ color: "#8878c0", fontSize: "0.95rem" }}>Build habits that last a lifetime</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-8 border" style={{ background: "rgba(19, 16, 42, 0.85)", backdropFilter: "blur(20px)", borderColor: "rgba(139, 92, 246, 0.25)" }}>
          <h2 className="mb-6" style={{ color: "#f0eeff", fontFamily: "'Roboto Slab', serif", fontSize: "1.4rem", fontWeight: 600 }}>
            Welcome back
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
              <label style={{ color: "#c4b8ff", fontSize: "0.875rem", fontWeight: 500 }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full mt-1.5 px-4 py-3 rounded-xl outline-none transition-all duration-200"
                style={{
                  background: "rgba(26, 22, 48, 0.8)",
                  border: "1px solid rgba(139, 92, 246, 0.25)",
                  color: "#f0eeff",
                  fontSize: "0.95rem",
                }}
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
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 rounded-xl outline-none transition-all duration-200"
                  style={{
                    background: "rgba(26, 22, 48, 0.8)",
                    border: "1px solid rgba(139, 92, 246, 0.25)",
                    color: "#f0eeff",
                    fontSize: "0.95rem",
                  }}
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
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl text-white transition-all duration-200 relative overflow-hidden"
              style={{
                background: loading ? "rgba(139, 92, 246, 0.5)" : "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                boxShadow: loading ? "none" : "0 0 30px rgba(139, 92, 246, 0.4)",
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
                  Signing in…
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Sign In
                </span>
              )}
            </motion.button>
          </form>

          <p className="mt-6 text-center" style={{ color: "#8878c0", fontSize: "0.875rem" }}>
            Don't have an account?{" "}
            <button
              onClick={onGoToRegister}
              className="transition-colors"
              style={{ color: "#a78bfa", fontWeight: 600 }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#c4b8ff")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#a78bfa")}
            >
              Create one
            </button>
          </p>
        </div>

        <p className="text-center mt-6" style={{ color: "#4a4270", fontSize: "0.8rem" }}>
          Made by Ashwin
        </p>
      </motion.div>
    </div>
  );
}
