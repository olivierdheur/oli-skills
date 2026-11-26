"use client";

import { useState, useEffect } from "react";

const fonts = [
  { id: "geist", name: "Geist", variable: "var(--font-geist-sans)" },
  { id: "jakarta", name: "Plus Jakarta", variable: "var(--font-plus-jakarta)" },
  { id: "dm", name: "DM Sans", variable: "var(--font-dm-sans)" },
  { id: "space", name: "Space Grotesk", variable: "var(--font-space-grotesk)" },
  { id: "outfit", name: "Outfit", variable: "var(--font-outfit)" },
];

export function FontSwitcher() {
  const [currentFont, setCurrentFont] = useState("geist");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("preferred-font");
    if (saved) {
      setCurrentFont(saved);
      applyFont(saved);
    }
  }, []);

  const applyFont = (fontId: string) => {
    const font = fonts.find((f) => f.id === fontId);
    if (font) {
      document.documentElement.style.setProperty("--font-sans", font.variable);
    }
  };

  const handleFontChange = (fontId: string) => {
    setCurrentFont(fontId);
    applyFont(fontId);
    localStorage.setItem("preferred-font", fontId);
    setIsOpen(false);
  };

  const currentFontName = fonts.find((f) => f.id === currentFont)?.name || "Geist";

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
        <span className="hidden sm:inline">{currentFontName}</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-2 z-50 w-48 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 shadow-xl py-1">
            <div className="px-3 py-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Font
            </div>
            {fonts.map((font) => (
              <button
                key={font.id}
                onClick={() => handleFontChange(font.id)}
                className={`w-full px-3 py-2 text-left text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors flex items-center justify-between ${
                  currentFont === font.id
                    ? "text-violet-600 dark:text-violet-400 font-medium"
                    : "text-zinc-700 dark:text-zinc-300"
                }`}
                style={{ fontFamily: font.variable }}
              >
                {font.name}
                {currentFont === font.id && (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
