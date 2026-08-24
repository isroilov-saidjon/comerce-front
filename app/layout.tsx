import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

import { AppProviders } from "./_providers/AppProviders";

/** Matn shrifti. */
const fontManrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

/** Sarlavha va raqamlar uchun — dizaynda barcha `h*` va statistika Sora'da. */
const fontSora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Comerce",
  description: "E-Commerce platform for generating and selling products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // `suppressHydrationWarning` — next-themes `class`ni klientda qo'yadi,
    // shuning uchun server markup'i bilan farq kutilgan holat.
    <html
      lang="uz"
      suppressHydrationWarning
      className={`${fontManrope.variable} ${fontSora.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

/* hot-reload sinovi */
