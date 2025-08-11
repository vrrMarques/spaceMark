import type { ReactNode } from "react";
import { Providers } from "./providers";

export const metadata = {
  title: "Astro Login",
  description: "Glassmorphism login",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
