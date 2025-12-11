import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Large Clock",
  description: "A huge, full-screen clock with time zone support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
