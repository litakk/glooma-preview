import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glooma — медицинские AI-решения",
  description:
    "Glooma — команда, создающая медицинские AI-решения для цифровизации медицины и улучшения качества жизни людей."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-glooma-bg text-glooma-dark">
        {children}
      </body>
    </html>
  );
}


