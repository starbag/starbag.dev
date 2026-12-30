import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme() === "dark" ? "light" : "dark"} theme`}
    >
      {theme() === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
