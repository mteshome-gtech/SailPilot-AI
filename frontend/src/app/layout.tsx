
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SailPilot AI | Your Intelligent Sales Workforce",
  description:
    "Discover prospects, qualify opportunities and manage customer conversations with SailPilot AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
