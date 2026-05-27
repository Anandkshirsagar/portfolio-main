"use client";

import { useEffect, useState } from "react";
import * as Icons from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    setDark(isDark);
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className="relative w-10 h-10 flex items-center justify-center rounded-full border border-border 
                 bg-card text-text transition-all duration-300 
                 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-text"
    >
      {/* Icon */}
      <span className="transition-transform duration-500 rotate-0 dark:rotate-180">
        {dark ? <Icons.Sun size={18} /> : <Icons.Moon size={18} />}
      </span>
    </button>
  );
}