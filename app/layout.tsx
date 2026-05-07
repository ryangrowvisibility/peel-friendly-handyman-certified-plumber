import type { Metadata } from "next";
import { Zilla_Slab, DM_Sans } from "next/font/google";
import "./globals.css";

const zillaSlab = Zilla_Slab({
  weight: ["400", "500", "600", "700"],
  variable: "--font-zilla",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Peel Friendly HandyMan — Certified Plumber | Mississauga & GTA",
  description:
    "Tom is a certified plumber with 20+ years of experience serving Mississauga, Peel Region, and the GTA. 4.9 stars across 82 reviews. Same-day service. City permit compliance.",
  openGraph: {
    title: "Peel Friendly HandyMan — Certified Plumber",
    description:
      "Certified plumber Tom serves Mississauga and the GTA. 4.9★ / 82 reviews. Same-day. City permits. Fair pricing.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEBs36CeqhE7ygdYsjOQMnPU-vdndMYS4phnhWH5tMhszqzda9Kpx0NCKK5POdZz450WpSdSvOKfsuPBI0_yDo2PbyLXJZESe9qQmM0wnNwLMJvaxy34ZFfaohou2ar7Q6Ummg9=w800-h600-k-no",
        width: 800,
        height: 600,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${zillaSlab.variable} ${dmSans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
