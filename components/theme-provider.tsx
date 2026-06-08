"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  
  // Set up a clean global key listener inside a standard React useEffect hook
  React.useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      // 1. Completely ignore inputs if the user is typing inside a form (input, textarea)
      const target = event.target as HTMLElement;
      if (
        target && 
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }

      // 2. Add a safe check to ensure event.key exists before evaluating it
      if (!event || !event.key || event.key.toLowerCase() !== "d") {
        return;
      }

      // Optional: Put any custom theme shortcut toggle actions here if needed!
    };

    // Attach listener to window context safely
    window.addEventListener("keydown", handleGlobalKeyDown);
    
    // Clean up listener when component unmounts to prevent leaks
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}