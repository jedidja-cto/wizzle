import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wizzle",
  description: "Unified education platform scaffold for NSSCO learning and teaching."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

