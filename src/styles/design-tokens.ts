/**
 * Design tokens for transportation-trencin
 * Use these in Tailwind arbitrary values or as reference.
 * In Tailwind v4, extend theme via globals.css @theme inline.
 */

export const colors = {
  primary: "#1e40af",      // blue-800 — main brand blue
  primaryDark: "#1e3a5f",  // dark navy
  primaryLight: "#3b82f6", // blue-500
  accent: "#f59e0b",       // amber-400 — CTA / highlight
  accentDark: "#d97706",   // amber-600
  dark: "#1e3a5f",
  bg: "#f8fafc",           // slate-50
  bgDark: "#0f172a",       // slate-900
  green: "#10b981",        // emerald-500 — available seats / status
  greenDark: "#059669",
  text: "#1e293b",         // slate-800
  textMuted: "#64748b",    // slate-500
  border: "#e2e8f0",       // slate-200
  white: "#ffffff",
} as const;

export const spacing = {
  xs: "0.5rem",
  sm: "1rem",
  md: "2rem",
  lg: "4rem",
  xl: "8rem",
} as const;

export const borderRadius = {
  sm: "0.25rem",
  md: "0.5rem",
  lg: "1rem",
  full: "9999px",
} as const;

export const transition = "0.2s ease-in-out";
