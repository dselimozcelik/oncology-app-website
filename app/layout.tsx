import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OncoFollow | Oncology Follow-Up Platform",
  description:
    "A graduation project presenting a patient mobile app, doctor dashboard, ML-based risk analysis, and RAG-powered assistant for oncology follow-up.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
