import { useEffect, useState } from "react";

export const THEMES = [
  { id: "classic", name: "Catalog" },
  { id: "midnight", name: "Saleroom" },
];

const read = () => {
  try { return localStorage.getItem("theme") || "classic"; } catch { return "classic"; }
};

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch { /* storage unavailable */ }
  }, [theme]);

  const next = THEMES.find((t) => t.id !== theme);
  const isDark = theme === "midnight";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(next.id)}
      aria-label={`Switch to ${next.name} theme`}
      title={`Switch to ${next.name} theme`}
    >
      {isDark ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      )}
    </button>
  );
}
