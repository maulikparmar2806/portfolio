import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BackToTop from "@/components/BackToTop";
import { Toaster } from "react-hot-toast";
import { SITE_URL } from "@/lib/site";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Maulik Parmar — Software Engineer",
  description:
    "Portfolio of Maulik Parmar, Software Engineer specializing in backend development, cloud infrastructure, and AI/LLM systems.",
  openGraph: {
    title: "Maulik Parmar — Software Engineer",
    description:
      "Building scalable backend systems, resilient cloud infrastructure, and production AI/LLM workflows.",
    type: "website",
    locale: "en_IN",
    siteName: "Maulik Parmar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maulik Parmar — Software Engineer",
    description:
      "Building scalable backend systems, resilient cloud infrastructure, and production AI/LLM workflows.",
  },
  icons: {
    icon: "/mp-logo-light.png?v=6",
    apple: "/mp-logo-light.png?v=6",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('portfolio-theme')==='light'){document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <div className="relative">{children}</div>
        <BackToTop />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: "12px",
              background: "var(--color-surface)",
              color: "var(--color-text-primary)",
              border: "1px solid var(--color-border)",
              fontSize: "14px",
            },
            success: { iconTheme: { primary: "#10b981", secondary: "#ffffff" } },
          }}
        />
      </body>
    </html>
  );
}
