import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/config";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ajeevan Samarpan Parivaar - To Serve Bharat, Beyond Self",
    template: "%s | Ajeevan Samarpan Parivaar",
  },
  description:
    "Ajeevan Samarpan Parivaar is a nationwide movement rooted in selfless service. Join us to uplift society through education, healthcare, and environmental protection.",
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Ajeevan Samarpan Parivaar",
    title: "Ajeevan Samarpan Parivaar - To Serve Bharat, Beyond Self",
    description:
      "Join the Ajeevan Samarpan Parivaar movement to uplift society through education, healthcare, and environmental protection.",
    images: [
      {
        url: "/images/logo.png",
        alt: "Ajeevan Samarpan Parivaar Logo",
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
    <html lang="en" className={`${inter.variable} ${notoDevanagari.variable}`}>
      <body className="bg-gray-50 text-gray-800 flex flex-col min-h-screen antialiased">
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
