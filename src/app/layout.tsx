import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const heading = Oswald({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Arkansas Metal Buildings | Squared Steel Innovations",
  description:
    "Squared Steel Innovations helps Arkansas customers with metal buildings, shops, garages, RV covers, barns, storage buildings, and commercial metal structures. Serving Hot Springs, El Dorado, Miller County, Lonoke, Stuttgart, Scott, and surrounding areas.",
  openGraph: {
    title: "Metal Buildings Built Around Your Needs in Arkansas",
    description:
      "From small garages and RV covers to shops, barns, and commercial metal buildings, Squared Steel Innovations helps Arkansas customers find the right structure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}