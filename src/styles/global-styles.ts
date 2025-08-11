"use client";
import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  html, body { height: 100%; margin: 0; }

  body {
    color: ${({ theme }) => theme.colors.text};
    font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
    position: relative;
  }

  body::before {
    content: "";
    position: fixed;
    inset: 0;
    background: url("/background.jpg") center/cover no-repeat;
    filter: blur(2px);
    transform: scale(1);
    z-index: -2;
  }

  body::after {
    content: "";
    position: fixed;
    inset: 0;
    background:
      radial-gradient(80% 60% at 50% 40%, rgba(255,255,255,.06), rgba(0,0,0,0)),
      linear-gradient(
        180deg,
        ${({ theme }) => theme.colors.bgOverlay},
        ${({ theme }) => theme.colors.bgOverlay}
      );
    z-index: -1;
  }
`;
