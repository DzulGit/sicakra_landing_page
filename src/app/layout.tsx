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
  description: "Internet unlimited cepat dan stabil dengan instalasi mudah, support responsif, dan harga transparan.",
  keywords: ["internet", "ISP", "Kalimantan", "fiber optik", "unlimited", "SICAKRA"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="dark">
      <body className={`${syne.variable} font-[family-name:var(--font-syne)] antialiased bg-[#06070F]`}>
        {children}
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: "rgba(13,15,30,0.95)",
              border: "1px solid rgba(124,111,237,0.25)",
              color: "white",
              backdropFilter: "blur(20px)",
            },
          }}
        />
      </body>
    </html>
  );
}
