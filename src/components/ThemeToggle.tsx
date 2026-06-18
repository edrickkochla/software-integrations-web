import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

const storageKey = "si-theme";

function preferredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(storageKey);
  } catch {
    stored = null;
  }
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("light", theme === "light");
  root.style.colorScheme = theme;

  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) {
    const bg = getComputedStyle(root).getPropertyValue("--c-bg").trim();
    meta.content = bg ? `rgb(${bg})` : theme === "light" ? "#FAFAF8" : "#06070A";
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => preferredTheme());
  const isLight = theme === "light";

  useEffect(() => {
    applyTheme(theme);
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch {
      // Theme still applies for the current session when storage is unavailable.
    }
  }, [theme]);

  return (
    <button
      type="button"
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      aria-pressed={isLight}
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className="fixed right-4 top-24 z-[35] inline-flex h-12 w-[6.25rem] items-center rounded-full border border-line/12 bg-ink-900/80 p-1 text-cloud shadow-[0_18px_50px_rgb(0_0_0/0.22)] backdrop-blur-xl transition-colors duration-300 hover:border-line/25 md:right-6"
      data-cursor="hover"
    >
      <span
        className={`absolute left-1 top-1 flex h-10 w-10 items-center justify-center rounded-full bg-cloud text-ink shadow-lg transition-transform duration-300 ${
          isLight ? "translate-x-12" : "translate-x-0"
        }`}
      >
        {isLight ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </span>
      <span className="grid w-full grid-cols-2 place-items-center">
        <Moon className="h-4 w-4 text-cloud-dim" />
        <Sun className="h-4 w-4 text-cloud-dim" />
      </span>
    </button>
  );
}
