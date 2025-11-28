import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SoftSace - Professional Software Development Company",
  description: "Professional software development company specializing in web development, mobile apps, AI chatbots, and custom software solutions. Transform your business with cutting-edge technology.",
  keywords: "software development, web development, mobile apps, AI chatbots, custom software, app development, software company, technology solutions, Colombo, Sri Lanka",
  authors: [{ name: "SoftSace" }],
  creator: "SoftSace",
  publisher: "SoftSace",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://softsace.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "SoftSace - Professional Software Development Company",
    description: "Professional software development company specializing in web development, mobile apps, AI chatbots, and custom software solutions. Transform your business with cutting-edge technology.",
    url: "https://softsace.com",
    siteName: "SoftSace",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "SoftSace - Professional Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SoftSace - Professional Software Development Company",
    description: "Professional software development company specializing in web development, mobile apps, AI chatbots, and custom software solutions.",
    images: ["/logo.png"],
    creator: "@softsace",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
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
        className={`${inter.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
