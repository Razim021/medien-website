import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { HeroIntroProvider } from "@/components/HeroIntroProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "medien — Media Agency | Baku, Azerbaijan",
  description: "Azerbaijan's premier media agency. Professional photography, videography, social media management, and creative design solutions.",
  keywords: "media agency, photography, videography, SMM, design, Baku, Azerbaijan, medien",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <LanguageProvider>
          <HeroIntroProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </HeroIntroProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
