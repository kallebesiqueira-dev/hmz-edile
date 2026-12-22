import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-montserrat",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const title = "HMZ Edilizia · Finiture · Milano e provincia";
const description =
  "HMZ s.r.l.s — Abdelaziz Mohamed. Case, bagni e interni fatti bene. Ristrutturazioni, cartongesso, cappotto termico, finiture e riparazioni a Milano e provincia.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "it_IT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${montserrat.variable} ${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
