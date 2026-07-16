import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Madestays Owner Dashboard",
  description: "Track portfolio onboarding progress for Madestays properties.",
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
