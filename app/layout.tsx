import type { Metadata } from "next";
import { Baloo_2 } from "next/font/google";
import "./globals.css";

const geistSans = Baloo_2({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Baloo_2({
  variable: "--font-baloo-2",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vegro Developer Festival",
  description: "Meld je nu aan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden w-full h-full scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased  w-full h-full`}
      >
        {children}
      </body>
    </html>
  );
}
