import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "prelegal — draft common legal documents",
  description:
    "Fill in a guided form and generate a ready-to-review legal draft from a curated, open-licensed template.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <header className="border-b border-black/10 dark:border-white/10">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              prelegal
            </Link>
            <span className="text-xs text-black/50 dark:text-white/50">
              legal drafting, guided
            </span>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-black/10 dark:border-white/10">
          <div className="mx-auto w-full max-w-6xl px-6 py-6 text-xs text-black/50 dark:text-white/50">
            Templates are curated from open-licensed sources and carry their own
            attribution. Generated drafts are not legal advice.
          </div>
        </footer>
      </body>
    </html>
  );
}
