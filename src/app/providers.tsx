"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "styled-components";
import { theme } from "@/theme";
import { GlobalStyles } from "@/styles/global-styles";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      {children}
    </ThemeProvider>
  );
}
