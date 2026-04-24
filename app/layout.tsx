import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Due Date — Aviation Currency Tracker",
  description: "Never miss a deadline. Track your medical, BFR, IPC, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-aviation-dark text-white min-h-screen">{children}</body>
    </html>
  );
}
