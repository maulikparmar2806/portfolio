import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";
import ClientLoaderWrapper from "@/components/ClientLoaderWrapper";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MP",
  description: "Professional portfolio of a production-level Software Engineer specializing in backend development, full-stack applications, and DevOps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} antialiased`}>
        <ClientLoaderWrapper>
          <Navbar />
          {children}
          <Toaster position="top-right" />
        </ClientLoaderWrapper>
      </body>
    </html>
  );
}
