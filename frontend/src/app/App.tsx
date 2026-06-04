import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { Dashboard } from "./components/Dashboard";

const API_URL = import.meta.env.VITE_API_URL;


type View = "login" | "register" | "dashboard";

export default function App() {
  const [view, setView] = useState<View>("login");

  const [userId, setUserId] = useState<number | null>(null);
  const [userName, setUserName] = useState("");

  const handleLogin = async (
    email: string,
    password: string
  ) => {
    try {
      const response = await fetch(
        `${API_URL}/api/login`,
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

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("token", data.token);
        setUserId(data.user.id);
        setUserName(data.user.name);

        setView("dashboard");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server");
    }
  };

  const handleRegister = async (
    name: string,
    email: string,
    password: string
  ) => {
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
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Account created successfully");
        setView("login");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to connect to server");
    }
  };

  const handleLogout = () => {
    setUserId(null);
    setUserName("");
    setView("login");
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: "#0a0814",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <AnimatePresence mode="wait">
        {view === "login" && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <LoginPage
              onLogin={handleLogin}
              onGoToRegister={() =>
                setView("register")
              }
            />
          </motion.div>
        )}

        {view === "register" && (
          <motion.div
            key="register"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <RegisterPage
              onRegister={handleRegister}
              onGoToLogin={() =>
                setView("login")
              }
            />
          </motion.div>
        )}

        {view === "dashboard" && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Dashboard
              userId={userId}
              userName={userName}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}