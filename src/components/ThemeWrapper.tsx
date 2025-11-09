"use client";

import { useTheme } from "@/components/ThemeProvider";

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { darkMode } = useTheme();
  return (
    <div className={darkMode ? "bg-gray-900 text-white transition-all duration-300" : "bg-white text-black transition-all duration-300"}>
      {children}
    </div>
  );
}
