"use client";

import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { SkillTray, SkillTrayProvider } from "@/components/skill-tray";
import { SkillCatalogProvider } from "@/components/skill-catalog";
import { AddFromClipboard } from "@/components/add-from-clipboard";
import type { ClipboardSkillRef } from "@/lib/clipboard-skills";

export function Providers({
  children,
  catalog,
}: {
  children: React.ReactNode;
  catalog: ClipboardSkillRef[];
}) {
  useEffect(() => {
    document.documentElement.style.removeProperty("--font-sans");
    localStorage.removeItem("preferred-font");
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SkillCatalogProvider skills={catalog}>
        <SkillTrayProvider>
          {children}
          <SkillTray extra={<AddFromClipboard appearance="compact" />} />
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
