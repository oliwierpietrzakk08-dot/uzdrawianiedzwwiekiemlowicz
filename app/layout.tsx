import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sound Healing Łowicz | Krystyna Perkowska",
  description:
    "Sesje sound healingu i taki razec duchowy w Łowiczu. Zarezerwuj sesję z misami tybetańskimi i gongami. Ul. Kozia, Łowicz.",
  keywords: [
    "sound healing",
    "Łowicz",
    "misy tybetańskie",
    "taki razec",
    "relaks",
    "Krystyna Perkowska",
  ],
  openGraph: {
    title: "Sound Healing Łowicz | Krystyna Perkowska",
    description: "Sesje sound healingu w Łowiczu.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
