import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "کلینیک دندان‌پزشکی  | لبخندی سالم و ماندگار",
  description:
    "کلینیک دندان‌پزشکی دکتر بحرینی ارائه‌دهنده خدمات تخصصی ایمپلنت، زیبایی، ارتودنسی، درمان ریشه و دندان‌پزشکی کودکان در محیطی آرام و مدرن.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
