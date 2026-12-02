import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin", "latin-ext"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Prodaja automobila u Zagrebu`,
    template: `%s | ${site.name}`,
  },
  description:
    "Prodaja rabljenih automobila u Zagrebu. Cijene u eurima, kupnja u vlasništvo, bez najma.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hr"
      className={`${dmSans.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-paper text-ink">
        <Header />
        <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 sm:px-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
