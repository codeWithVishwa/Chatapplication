import { Navbar } from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import "./index.css";
import { SignUpPage } from "./pages/SignUpPage";
import { LoginPage } from "./pages/LoginPage";
import { SettingsPage } from "./pages/SettingsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { useAuthStore } from "./store/useAuthStore";
import { useEffect } from "react";
import { Loader } from "lucide-react";
import { Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useThemeStore } from "./store/useThemeStore";
import { HomePage } from "./pages/HomePage";

function App() {
  const { authUser, checkAuth, isCheckingAuth,onlineUsers } = useAuthStore();
  const { theme } = useThemeStore();

  console.log({onlineUsers})
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth && !authUser)
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );

  return (
    <div data-theme={theme}>
      <Navbar />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 1000,
          style: {
            background: "hsl(var(--b1))",
            color: "hsl(var(--bc))",
            border: "1px solid hsl(var(--b2))",
            borderRadius: "0.5rem",
            padding: "0.75rem 1.25rem",
            fontSize: "0.875rem",
            maxWidth: "min(90vw, 400px)",
            opacity: "1",
            fontWeight: "500",
          },
          success: {
            icon: (
              <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-500 text-white mr-2">
                ✓
              </div>
            ),
            style: {
              background: "black",
              color: "hsl(var(--bc))",
              borderColor: "hsl(var(--b2))",
            },
          },
          error: {
            icon: (
              <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-500 text-white mr-2">
                ✕
              </div>
            ),
            style: {
              background: "hsl(var(--b1))",
              color: "hsl(var(--bc))",
              borderColor: "hsl(var(--b2))",
            },
          },
          loading: {
            style: {
              background: "hsl(var(--b1))",
              color: "hsl(var(--bc))",
              borderColor: "hsl(var(--b2))",
            },
          },
        }}
      />

      <Routes>
        <Route
          path="/"
          element={authUser ? <HomePage/> : <Navigate to="/login" />}
        />
        <Route
          path="/signup"
          element={!authUser ? <SignUpPage /> : <Navigate to="/" />}
        />
        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to="/" />}
        />
        <Route path="/settings" element={<SettingsPage />} />
        <Route
          path="/profile"
          element={authUser ? <ProfilePage /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
}

export default App;
