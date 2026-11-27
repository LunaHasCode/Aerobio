import type { Metadata } from "next";
import "7.css/dist/7.css";
import "./globals.css";
const siteUrl = process.env.SITE_URL;
export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "Luna’s Crib",
  description: "Welcome to my silly site",
  authors: [{ name: "Luna" }],
  openGraph: { title: "Luna’s Crib", description: "Welcome to my silly site", type: "website" },
  twitter: { card: "summary_large_image", title: "Luna’s Crib", description: "Welcome to my silly site", images: ["/opengraph-image.png"] },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="has-scrollbar"><body className="font-sans antialiased">{children}</body></html>;
}
