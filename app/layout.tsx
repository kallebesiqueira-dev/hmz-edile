import type { Metadata } from "next";
import { IBM_Plex_Mono, Jost, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-jost",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  title: "HMZ S.R.L. · Impresa Edile & Ingegneria Civile",
  description:
    "HMZ S.R.L. — edilizia civile, ristrutturazioni e ingegneria strutturale. Preventivo indicativo e sequenza costruttiva dal cantiere alla consegna.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${jost.variable} ${jakarta.variable} ${plex.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
