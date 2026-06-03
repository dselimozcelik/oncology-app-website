import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Mobile App For Oncology Patients",
  description:
    "A graduation project about an oncology patient mobile app with an LLM chatbot, RAG architecture, and machine-learning-supported risk context.",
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
