import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Max Adamsky — Data Playbook Portfolio",
  description: "Composable data systems, AI enablement, and observability — portfolio by Max Adamsky.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="w-full border-b border-black/10 dark:border-white/10">
          <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <Link href="/" className="text-base font-semibold tracking-tight">
              Data Playbook Portfolio
            </Link>
            <div className="flex items-center gap-5 text-sm">
              <Link href="/pipelines" className="hover:underline">Pipelines</Link>
              <Link href="/ai" className="hover:underline">AI</Link>
              <Link href="/quality" className="hover:underline">Data Quality</Link>
              <Link href="/observability" className="hover:underline">Observability</Link>
              <Link href="/delta" className="hover:underline">Delta Sharing</Link>
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-10">
          {children}
          <Analytics />
        </main>
      </body>
    </html>
  );
}
