import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Default SEO for every page (individual pages can override title/description)
export const metadata: Metadata = {
  title: {
    default: "ZagrebAuto | New & Used Cars in Zagreb",
    template: "%s | ZagrebAuto",
  },
  description:
    "Buy new and used cars in Zagreb, Croatia. Transparent pricing, verified history, and local service you can trust.",
};

/**
 * Root layout — wraps every page with Header + Footer.
 * children = the page content for the current route.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
