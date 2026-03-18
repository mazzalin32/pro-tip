import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agasaro.vercel.app"),
  title: "Agasaro | A Birthday Masterpiece",
  description: "An emotionally immersive, luxury birthday experience crafted with love.",
  openGraph: {
    title: "Agasaro | A Birthday Masterpiece",
    description: "An emotionally immersive, luxury birthday experience crafted with love.",
    url: "https://agasaro.vercel.app",
    siteName: "Agasaro",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agasaro | A Birthday Masterpiece",
    description: "An emotionally immersive, luxury birthday experience crafted with love.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://agasaro.vercel.app",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Agasaro",
  url: "https://agasaro.vercel.app",
  description: "An emotionally immersive, luxury birthday experience crafted with love.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${poppins.variable} font-sans antialiased transition-colors duration-500 relative`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
