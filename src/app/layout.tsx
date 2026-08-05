import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { GridToggle } from "@/components/controls/GridToggle";
import { BrandName } from "@/components/layout/BrandName";
import { IntroScreen } from "@/components/layout/IntroScreen";
import "./globals.css";

const ppEiko = localFont({
  src: [
    {
      path: "../../public/fonts/PPEiko-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/PPEiko-Medium.woff",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-eiko",
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Darshini Shah",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ppEiko.variable} ${inter.variable} antialiased`}
    >
      <body>
        <IntroScreen />
        <div
          data-page-content
          style={{ opacity: 0, animation: "page-reveal 0.9s ease-in-out 1.5s forwards" }}
        >
          <BrandName />
          <GridToggle />
          {children}
        </div>
      </body>
    </html>
  );
}
