import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sebengkel - Sistem Manajemen Bengkel Motor Modern",
  description:
    "Kelola bengkel motor Anda dengan lebih mudah. Sistem manajemen all-in-one untuk servis, stok sparepart, keuangan, dan pembukuan. Tingkatkan efisiensi bengkel Anda sekarang!",
  keywords: [
    "manajemen bengkel motor",
    "sistem bengkel",
    "aplikasi bengkel",
    "software bengkel motor",
    "manajemen servis motor",
    "stok sparepart",
    "pembukuan bengkel",
    "sebengkel",
  ],
  authors: [{ name: "Sebengkel" }],
  openGraph: {
    title: "Sebengkel - Sistem Manajemen Bengkel Motor Modern",
    description:
      "Kelola bengkel motor Anda dengan lebih mudah. Sistem manajemen all-in-one untuk servis, stok sparepart, keuangan, dan pembukuan.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sebengkel - Sistem Manajemen Bengkel Motor Modern",
    description:
      "Kelola bengkel motor Anda dengan lebih mudah. Sistem manajemen all-in-one untuk servis, stok sparepart, keuangan, dan pembukuan.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
