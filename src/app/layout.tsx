import type { Metadata } from "next";
import { Syne } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SICAKRA — Internet Modern untuk Rumah Anda",
  description:
    "Internet unlimited cepat dan stabil dengan instalasi mudah, support responsif, dan harga transparan. Infrastruktur internet modern untuk Kalimantan.",
  keywords: ["internet", "ISP", "Kalimantan", "fiber optik", "unlimited", "SICAKRA"],
  openGraph: {
    title: "SICAKRA — Internet Modern untuk Rumah Anda",
    description: "Internet unlimited cepat dan stabil dengan instalasi mudah, support responsif, dan harga transparan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className={`${syne.variable} font-sans antialiased bg-[#050816]`}>
        {children}
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: "rgba(11,17,32,0.95)",
              border: "1px solid rgba(245,166,35,0.3)",
              color: "white",
              backdropFilter: "blur(20px)",
            },
          }}
        />
      </body>
    </html>
  );
}
