import localFont from 'next/font/local';
import "./globals.css";
import type { Metadata } from "next";

// Load the local Starborn font
const starborn = localFont({
  src: './fonts/Starborn.ttf',
  variable: '--font-starborn',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Sudo-Apt",
  description: "A HEART",
  icons: {
    icon: "/Engine/favicon.jpg",
    apple: "/Engine/favicon.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={starborn.variable}>
      <body>{children}</body>
    </html>
  );
}
