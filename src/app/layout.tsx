import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ameen Basha — Software & Quantitative Development",
  description: "Portfolio of Ameen Basha, focusing on full-stack systems, ML pipelines, and trading algorithms.",
  openGraph: {
    title: "Ameen Basha — Software & Quantitative Development",
    description: "Portfolio of Ameen Basha, focusing on full-stack systems, ML pipelines, and trading algorithms.",
    url: "https://yourdomain.com", // Adjust as necessary
    siteName: "Ameen Basha Portfolio",
    images: [
      {
        url: "/og-image.jpg", // Create this file in /public if you want
        width: 1200,
        height: 630,
        alt: "Ameen Basha Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ameen Basha — Software & Quantitative Development",
    description: "Portfolio of Ameen Basha, focusing on full-stack systems, ML pipelines, and trading algorithms.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <div className="noise"></div>
        {children}
      </body>
    </html>
  );
}
