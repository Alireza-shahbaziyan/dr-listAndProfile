import { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useIsMobile } from "./utils/useIsMobile";
import { Moon, Sun } from "iconsax-reactjs";
import './styles/globals.css';

// Lazy load pages
const Doctor = lazy(() => import("./Pages/Doctor"));
const MobileDoctor = lazy(() => import("./Pages/MobileDoctor"));
const DoctorsList = lazy(() => import("./Pages/DoctorsList"));

function App() {
  const isMobile = useIsMobile();
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <BrowserRouter>
      <div className={`min-h-screen ${theme} bg-secondary hide-scrollbar overflow-hidden`}>
        {/* Theme toggle button */}
        <button
          onClick={toggleTheme}
          className="fixed top-4 left-4 p-2 rounded-full bg-primary text-text-primary hover:bg-secondary transition-colors duration-200 shadow-lg"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon className="w-6 h-6" />
          ) : (
            <Sun className="w-6 h-6" />
          )}
        </button>

        <Suspense fallback={<div className="p-10 text-center text-xl">در حال بارگذاری...</div>}>
          <Routes>
            <Route path="/" element={<DoctorsList />} />
            <Route
              path="/doctor-profile/:slug"
              element={isMobile ? <MobileDoctor /> : <Doctor />}
            />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

export default App;
