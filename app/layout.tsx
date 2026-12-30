import type { Metadata } from "next";
import { Fraunces, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/theme-provider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Ahmed Salah Anter Mohamed | Mobile Application Developer | Flutter Developer (iOS & Android)",
  description:
    "Ahmed Salah Anter Mohamed, a Flutter Developer with 2+ years of experience building scalable cross-platform mobile applications for Android and iOS.",
  openGraph: {
    title:
      "Ahmed Salah Anter Mohamed | Mobile Application Developer | Flutter Developer (iOS & Android)",
    description:
      "Flutter Developer specializing in Clean Architecture, Bloc/Cubit state management, RESTful APIs, Firebase, payment gateways, and performance optimization.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Ahmed Salah Anter Mohamed | Mobile Application Developer | Flutter Developer (iOS & Android)",
    description:
      "Flutter Developer specializing in Clean Architecture, Bloc/Cubit state management, RESTful APIs, Firebase, payment gateways, and performance optimization.",
  },
};

const themeScript = `
(() => {
  try {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme =
      stored === "light" || stored === "dark" || stored === "system"
        ? stored
        : "system";
    const resolved = theme === "system" ? (prefersDark ? "dark" : "light") : theme;
    const root = document.documentElement;
    root.classList.toggle("dark", resolved === "dark");
    root.classList.toggle("light", resolved === "light");
    root.dataset.theme = resolved;
  } catch (err) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${fraunces.variable} min-h-screen antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
