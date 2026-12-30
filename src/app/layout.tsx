import type { Metadata } from "next";

import { Nunito } from "next/font/google";

import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Huellas",
  description: "Web interna de la protectora Huellas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${nunito.className} min-h-screen bg-background`}>{children}</body>
    </html>
  );
}
