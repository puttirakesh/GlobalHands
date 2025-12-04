// app/layout.tsx
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { AuthProvider } from "@/app/AuthProvider"; 

export const metadata = {
  title: "GlobalHands - Virtual Volunteering",
  description: "Connecting volunteers with NGOs worldwide.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.className} bg-background text-foreground transition-colors duration-300`}>
        {/* This wraps your entire app so auth state works everywhere */}
        <AuthProvider>
          <Header />
          <main className="container-default min-h-screen">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}