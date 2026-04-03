import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TransConnect — Minibus Slovakia ↔ Ukraine",
  description: "Reliable minibus transport between Slovakia and Ukraine. Regular routes Bratislava → Uzhhorod, Košice → Uzhhorod, Bratislava → Lviv.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
