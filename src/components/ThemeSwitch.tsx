import { useState, useEffect } from "react";
import "../styles/themeSwitch.css";
import { Sun, Moon } from "lucide-react";

const ThemeSwitch = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });

  useEffect(() => {
    const theme = isDarkMode ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("theme", theme);
  }, [isDarkMode]);

  function toggleTheme() {
    setIsDarkMode((prev) => !prev);
  }

  return (
    <header className="theme-switch-container">
      <h1>devfinder</h1>
      <button
        onClick={toggleTheme}
        aria-label="Alternar tema"
        className="button-theme-switch"
      >
        {isDarkMode ? <Sun /> : <Moon />}
      </button>
    </header>
  );
};

export default ThemeSwitch;
