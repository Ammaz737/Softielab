import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8faff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://softilab.com"),
  title: "SoftiLab | Smart Software. Real Impact.",
  description:
    "SoftiLab delivers end-to-end digital solutions — web apps, mobile apps, AI agents, and digital transformation for businesses that want to lead.",
  keywords: [
    "SoftiLab",
    "software agency",
    "AI employees",
    "web development",
    "mobile apps",
    "digital transformation",
  ],
  openGraph: {
    title: "SoftiLab | Smart Software. Real Impact.",
    description:
      "End-to-end digital solutions — from web apps to AI employees. Built by 20+ engineers who deliver real impact.",
    type: "website",
    locale: "en_US",
    siteName: "SoftiLab",
    url: "https://softilab.com",
    images: [
      {
        url: "/softielab-logo.jpeg",
        width: 1200,
        height: 630,
        alt: "SoftiLab — Smart Software. Real Impact.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SoftiLab | Smart Software. Real Impact.",
    description:
      "End-to-end digital solutions — from web apps to AI employees.",
    images: ["/softielab-logo.jpeg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/logo1.png", type: "image/png" }],
    shortcut: "/logo1.png",
    apple: "/logo1.png",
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
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} scroll-smooth antialiased bg-background`}
    >
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
