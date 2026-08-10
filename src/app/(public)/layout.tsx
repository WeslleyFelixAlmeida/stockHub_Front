import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Header from "../../../components/header";
import Footer from "../../../components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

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
    <main className={`${inter.variable} h-dvh antialiased bg-white`}>
      <Header />
      {children}
      <Footer />
    </main>
  );
}
