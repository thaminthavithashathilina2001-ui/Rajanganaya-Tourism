import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  metadataBase: new URL("https://rajanganaya-tourism-psi.vercel.app"),

  title: "Rajanganaya Tourism, Sri Lanka | Agro & Village Experiences",
  description:
  "Discover Rajanganaya, Sri Lanka — a destination for future agro-tourism, authentic village culture, traditional farming, nature and rural experiences.",

  verification: {
    google: "pl5mza5Cc9rLjnYkCq4zRw9scs3t6CAbd0Hyhv13mi8",
  },

  openGraph: {
    title: "RAJANGANAYA TOURISM",
    description:
      "Discover Nature & Village Life in Rajanganaya, Sri Lanka.",
    url: "https://rajanganaya-tourism-psi.vercel.app/",
    siteName: "RAJANGANAYA TOURISM",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rajanganaya Tourism",
      },
    ],
    type: "website",
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
