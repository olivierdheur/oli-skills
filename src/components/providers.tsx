"use client";

import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { BackToTop } from "@/components/back-to-top";
import { SkillTray, SkillTrayProvider } from "@/components/skill-tray";
import { SkillCatalogProvider } from "@/components/skill-catalog";
import { AddFromClipboard } from "@/components/add-from-clipboard";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.style.removeProperty("--font-sans");
    localStorage.removeItem("preferred-font");
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SkillCatalogProvider>
        <SkillTrayProvider>
          {children}
          <SkillTray extra={<AddFromClipboard appearance="compact" />} />
          <BackToTop />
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
      </SkillCatalogProvider>
    </ThemeProvider>
  );
}
