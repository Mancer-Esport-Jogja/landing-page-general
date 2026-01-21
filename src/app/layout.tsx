import type { Metadata } from "next";
import { Inter, Silkscreen } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const pixel = Silkscreen({ weight: "400", subsets: ["latin"], variable: "--font-pixel" });

export const metadata: Metadata = {
  title: "Alphabit",
  description: "Propelling your digital presence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${pixel.variable} bg-deep-black text-white font-sans antialiased selection:bg-neon-red selection:text-deep-black`}>
        {children}
      </body>
    </html>
  );
}
