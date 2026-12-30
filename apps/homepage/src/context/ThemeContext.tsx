import {
  createContext,
  createSignal,
  createEffect,
  useContext,
  type ParentProps,
} from "solid-js";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: () => Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue>();

function getInitialTheme(): Theme {
  if (typeof localStorage === "undefined") return "dark";
  const savedTheme = localStorage.getItem("theme");
  return savedTheme === "light" ? "light" : "dark";
}

export function ThemeProvider(props: ParentProps) {
  const [theme, setTheme] = createSignal<Theme>(getInitialTheme());

  const toggleTheme = () => {
    setTheme((current) => current === "dark" ? "light" : "dark");
  };

  createEffect(
    () => theme(),
    (currentTheme) => {
        if (typeof document !== 'undefined') {
            document.documentElement.dataset.theme = currentTheme;
        }

        if (typeof localStorage !== 'undefined') {
            localStorage.setItem("theme", currentTheme);
        }
  });

  return (
    <ThemeContext value={{ theme, toggleTheme, setTheme }}>
      {props.children}
    </ThemeContext>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
