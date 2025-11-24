import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Fire India Launch - Informative PPT",
  description: "A concise, interactive slide deck about Free Fire India's relaunch.",
  metadataBase: new URL("https://agentic-9b012480.vercel.app"),
  openGraph: {
    title: "Free Fire India Launch - PPT",
    description: "All you need to know about the Free Fire India relaunch.",
    type: "website",
    url: "https://agentic-9b012480.vercel.app",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
