import { useState } from "react";

import { GlobalStyles } from "./configs/global/GlobalStyles";
import { LightTheme } from "./configs/theme/LightTheme";
import { DarkTheme } from "./configs/theme/DarkTheme";
import { AppRoutes } from "./routes/AppRoutes";

export function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  function toggleTheme() {
    const newTheme = !darkMode;

    setDarkMode(newTheme);

    localStorage.setItem(
      "theme",
      newTheme ? "dark" : "light"
    );
  }

  const Content = (
    <>
      <GlobalStyles />

      <button
        onClick={toggleTheme}
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          zIndex: 9999,
          padding: "10px 16px",
          borderRadius: 10,
          border: "none",
          background: "#1D9BF0",
          color: "#fff",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>

      <AppRoutes />
    </>
  );

  return darkMode ? (
    <DarkTheme>{Content}</DarkTheme>
  ) : (
    <LightTheme>{Content}</LightTheme>
  );
}