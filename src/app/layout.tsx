import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robotik Egitmen Platform",
  description: "Next.js 14 starter with TypeScript and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
