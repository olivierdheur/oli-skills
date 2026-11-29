"use client";

import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { SkillTray, SkillTrayProvider } from "@/components/skill-tray";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.style.removeProperty("--font-sans");
    localStorage.removeItem("preferred-font");
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SkillTrayProvider>
        {children}
        <SkillTray />
        <Toaster
          position="top-center"
          offset={88}
          toastOptions={{
            style: {
              background: "var(--toast-bg)",
              border: "1px solid var(--toast-border)",
              color: "var(--toast-text)",
            },
            className: "sonner-toast",
          }}
          theme="system"
        />
      </SkillTrayProvider>
    </ThemeProvider>
  );
}
