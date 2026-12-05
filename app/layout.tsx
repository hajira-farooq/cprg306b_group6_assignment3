/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-02
 * Description: Root layout for the IMR movies portal. Its input is the page
 * content (children) supplied by Next.js for the current route. It wraps that
 * content with the shared Navbar at the top and Footer at the bottom, using a
 * flex column so the footer stays at the bottom of short pages. The output is
 * the full HTML shell that every page renders inside. It also sets the site
 * title and description metadata.
 */

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "IMR Movies",
  description: "Assignment: Full-Stack Web Applications",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
