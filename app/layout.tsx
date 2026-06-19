import type { Metadata, Viewport } from "next";
import { Aref_Ruqaa, Tajawal } from "next/font/google";
import "./globals.css";

const heading = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-heading",
  display: "swap",
});

const body = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "دعوة كتب كتاب محمود وندي",
  description: "دعوة كتب كتاب محمود وندي يوم الأحد 28 يونيو 2026 في 100 Photo Location.",
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FCFAF7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
