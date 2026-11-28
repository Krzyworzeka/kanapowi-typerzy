import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kanapowi Typerzy",
  description: "Wspólna liga typowania meczów piłkarskich"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
