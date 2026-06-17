import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative flex h-8 w-16 items-center rounded-full border transition-all duration-300 hover:scale-105",
        isDark
          ? "border-violet-500/30 bg-gradient-to-r from-cyan-500/20 to-violet-500/20"
          : "border-sky-300 bg-gradient-to-r from-sky-100 to-violet-100",
        className
      )}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      data-testid="button-theme-toggle"
    >
      <div
        className={cn(
          "absolute flex h-6 w-6 transform items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 cubic-bezier(0.4, 0, 0.2, 1)",
          isDark ? "translate-x-9 text-slate-800" : "translate-x-1 text-sky-500"
        )}
      >
        {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </div>
    </button>
  );
}
