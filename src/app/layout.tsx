import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "@fontsource/maple-mono/400.css";
import "@fontsource/maple-mono/500.css";
import "@fontsource/maple-mono/600.css";
import "@fontsource/maple-mono/700.css";
import "@fontsource/maple-mono/800.css";
import ConsoleMessage from "@/components/ConsoleMessage";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sahil Bacchus",
  description: "Building AI, software, and systems that solve real problems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ConsoleMessage />
        {children}
      </body>
    </html>
  );
}
