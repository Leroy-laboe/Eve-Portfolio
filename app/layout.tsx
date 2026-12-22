import type { Metadata } from "next";
import { Antonio, Source_Code_Pro, Noto_Sans, Courier_Prime, Caveat } from "next/font/google";
import { siteConfig } from "@/lib/siteConfig";
import "./globals.css";

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-mono",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto",
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier-prime",
});

const caveat = Caveat({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-handwriting",
});

const antonio = Antonio({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-ticket",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://usaiwevhuevelyn.vercel.app",
  ),
  title: `${siteConfig.name} — ${siteConfig.shareTitleSuffix}`,
  description: siteConfig.metaDescription,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.shareTitleSuffix}`,
    description: siteConfig.metaDescription,
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.shareTitleSuffix}`,
    description: siteConfig.metaDescription,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sourceCodePro.variable} ${notoSans.variable} ${courierPrime.variable} ${caveat.variable} ${antonio.variable}`}>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=psychiatry,sunny" />
        <link rel="preload" href="/mac-folder-back-opt.svg" as="image" />
        <link rel="preload" href="/mac-folder-front-opt.svg" as="image" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
