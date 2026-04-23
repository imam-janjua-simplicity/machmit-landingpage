import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const brandSans = localFont({
  src: "../public/fonts/font.woff2",
  variable: "--font-brand-sans",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Go for the better | simplicity.ag",
  description:
    "Drei Jobs, drei Wege, ein Match: Finde den Beruf, der zu dir passt — Messe-Aktion von simplicity.ag.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${brandSans.className} ${brandSans.variable} h-full bg-white antialiased scheme-light`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
