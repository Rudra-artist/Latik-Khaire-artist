import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Latik Khaire | Original Paintings and Fine Art Prints",
  description:
    "Official order and showcase website for artist Latik Khaire. Browse original paintings, fine art prints, and place verified WhatsApp orders.",
  openGraph: {
    title: "Latik Khaire | Artist",
    description: "Original paintings, canvas prints, framed prints, posters, and limited editions.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
