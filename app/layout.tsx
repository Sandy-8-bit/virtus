import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = localFont({ src: "./fonts/Montserrat-Variable.ttf", variable: "--font-montserrat", display: "swap" });
export const metadata: Metadata = {
  title: "Trading Technology ",
  description: "An independent trading technology design .",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}


