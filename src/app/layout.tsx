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
  title: "Comic Book Store",
  description: "Manage the comic book catalogue, customers, and orders.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <header className="site-header">
          <Link className="site-brand" href="/" aria-label="Comic Book Store - orders">
            Comic Book Store
          </Link>
          <nav className="site-navigation" aria-label="Main navigation">
            <Link href="/?view=orders">Orders</Link>
            <Link href="/catalog">Comics</Link>
            <Link href="/?view=customers">Customers</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
