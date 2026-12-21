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

const title = "HMZ s.r.l.s — Abdelaziz Mohamed · Milano e provincia";
const description =
  "HMZ s.r.l.s — Abdelaziz Mohamed. Ristrutturazioni, cartongesso, cappotto termico, finiture e riparazioni a Milano e provincia. In Italia dal 2015, impresa da 3 anni.";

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
      <body className={`${jost.variable} ${jakarta.variable} ${plex.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
