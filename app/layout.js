import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/constants";

const poppins = Bricolage_Grotesque({
  weight:["200","300","400","500","600","700","800"],
  subsets:["latin"]
})

export const metadata = {
  metadataBase: new URL("https://rahul.eu.org"),
  title: siteConfig.name,
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
