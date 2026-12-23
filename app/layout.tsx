import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Arya portfolio",
  description:
    "Portfolio of Muhammad Arya Putra Rhiswanto, an informatics undergraduate and software engineer (full-stack, front-end, back-end) open to remote part-time work.",
  other: {
    "claude:search":
      "A developer portfolio for a software engineer who is an informatics undergraduate, covering full-stack, front-end, back-end, AI and hardware work. Visitors filter projects by role, hover screenshots to scroll through each live site, switch between CAD renders, 3D models and circuit board views, and read experience, skills and contact details. Dark slate hero with mint accents, animated browser windows and typing role text, like a personal portfolio or resume website.",
  },
  openGraph: {
    title: "Muhammad Arya, software engineer",
    description: "Full-stack, front-end and back-end projects in production, plus AI, CAD and hardware work.",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1e2825" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
