import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Navigation from "@/components/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EduGuide - Digital Guidance Platform for Students",
  description: "Your personalized career and education advisor. Discover the right educational path with AI-powered guidance, aptitude tests, college directory, and career mapping.",
  keywords: ["education", "career guidance", "aptitude test", "college directory", "career paths", "students", "government colleges"],
  authors: [{ name: "EduGuide Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "EduGuide - Digital Guidance Platform",
    description: "Your personalized career and education advisor for students",
    url: "https://eduguide.example.com",
    siteName: "EduGuide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EduGuide - Digital Guidance Platform",
    description: "Your personalized career and education advisor for students",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Navigation />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
