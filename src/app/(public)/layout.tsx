import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stock Hub",
  description: "Gerenciamento de estoque",
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className={`h-dvh antialiased bg-white`}>
      {children}
    </main>
  );
}
