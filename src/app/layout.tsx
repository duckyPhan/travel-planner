import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Vietnam Travel Planner",
  description: "Plan your Vietnam trip with AI-powered recommendations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <SiteHeader />
        <main className="max-w-7xl mx-auto px-4 pb-8">
          {children}
        </main>
      </body>
    </html>
  );
}