import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeployApp Storefront",
  description: "A sleek Next.js + Postgres shopping experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-50`}
      >
        <div className="relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_18%,#22d3ee24,transparent_30%),radial-gradient(circle_at_82%_12%,#818cf81f,transparent_30%),radial-gradient(circle_at_50%_85%,#f472b61a,transparent_28%)]" />
          <div className="mx-auto max-w-6xl px-6 py-10">
            <header className="glass-panel flex flex-wrap items-center justify-between gap-4 px-6 py-4">
              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 shadow-xl shadow-cyan-500/20" />
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-cyan-100/80">
                    Next Cart
                  </p>
                  <p className="text-lg font-semibold text-white">
                    DeployApp Storefront
                  </p>
                </div>
              </div>
              <nav className="flex items-center gap-2">
                <Link className="nav-link" href="/">
                  Home
                </Link>
                <Link className="nav-link" href="/products">
                  Products
                </Link>
                <Link className="nav-link" href="/cart">
                  Cart
                </Link>
              </nav>
            </header>

            <main className="py-10">{children}</main>

            <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
              <span>Built with Next.js 16, server actions, and Postgres.</span>
              <span className="text-slate-500">Ready to deploy on Vercel.</span>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
