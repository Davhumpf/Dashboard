import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quixotic Dashboard",
  description: "Dashboard UI replica with cards and D3 charts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="overflow-hidden bg-[#e7e7e7] text-[#181818] antialiased">
        {children}
      </body>
    </html>
  );
}
