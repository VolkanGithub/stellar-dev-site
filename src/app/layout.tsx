import type { Metadata } from "next";
import { Inter } from "next/font/google"; 
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fullstack Developer Portfolio",
  description: "Modern & Unique Design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      {/* Siyah arka plan ve beyaz yazı ayarı burada: */}
      <body className={`${inter.className} antialiased bg-[#0a0a0a] text-white overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}