import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// Both icons are rendered and CSS shows one, so the prerendered markup is
// identical whichever theme the visitor ends up with.
export default function ThemeToggle() {
  const { toggle } = useTheme();
  return (
    <button type="button" className="icon-btn theme-toggle" onClick={toggle} aria-label="Toggle theme">
      <Sun size={20} className="when-dark" aria-hidden="true" />
      <Moon size={20} className="when-light" aria-hidden="true" />
    </button>
  );
}
