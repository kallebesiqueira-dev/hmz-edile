import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const title = "HMZ s.r.l.s — Abdelaziz Mohamed · Milano e provincia";
const description =
  "HMZ s.r.l.s — Abdelaziz Mohamed. Ristrutturazioni, cartongesso, finiture e riparazioni a Milano e provincia. In Italia dal 2015, impresa da 3 anni.";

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
      <body className={`${jakarta.variable} antialiased`}>{children}</body>
    </html>
  );
}
