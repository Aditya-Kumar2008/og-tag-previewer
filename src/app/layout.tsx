import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenGraph Tag Previewer",
  description: "Preview how your links will look on social media",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
