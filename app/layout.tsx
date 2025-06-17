import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/constants";
import "./globals.css";
import { HamburgerMenuProvider } from "@/providers/hamburger-menu";

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const notosansjp = Noto_Sans_JP({
  variable: "--font-notosansjp",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.variable} ${notosansjp.variable}`}>
        <HamburgerMenuProvider>
          <Header />
          {children}
          <Footer />
        </HamburgerMenuProvider>
      </body>
    </html>
  );
}
