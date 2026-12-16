import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vaibhav — AI & ML Engineer",
  description: "AI & Machine Learning Engineer building intelligent systems that solve real-world problems.",
  keywords: ["AI Engineer", "Machine Learning", "GenAI", "LLM", "Portfolio"],
  openGraph: {
    title: "Vaibhav — AI & ML Engineer",
    description: "Building intelligent systems that solve real-world problems.",
    type: "website",
  },
};

// Blocking script — runs before React hydrates, prevents theme flash
const themeScript = `
  (function() {
    try {
      var t = localStorage.getItem('theme') || 'light';
      document.documentElement.setAttribute('data-theme', t);
    } catch(e) {}
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#f6f4ef" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
