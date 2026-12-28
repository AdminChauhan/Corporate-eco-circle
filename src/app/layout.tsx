import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CecChatbot from "@/components/CecChatbot";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Corporate Eco Circle | Connecting People Next Together",
  description:
    "Corporate Eco Circle builds high-performance digital platforms optimized for secure messaging, viral media, and global communities.",
  keywords: [
    "Corporate Eco Circle",
    "CEC",
    "REVU",
    "VIRO",
    "NOVRA",
    "Messaging App",
    "Social Media",
    "Tech Ecosystem",
  ],
  authors: [{ name: "Corporate Eco Circle Team" }],
  openGraph: {
    title: "Corporate Eco Circle | Connecting People Next Together",
    description:
      "Building the next generation of high-performance, privacy-focused digital platforms.",
    url: "https://corporateecocircle.in",
    siteName: "Corporate Eco Circle",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png" }, { url: "/cec-logo.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.className} antialiased selection:bg-[#FAC106] selection:text-[#61210F]`}
      >
        {children}
        <CecChatbot />
      </body>
    </html>
  );
}