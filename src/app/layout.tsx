import "./globals.css";
import type { Metadata } from "next";
import { GlobalToaster } from "@/components/GlobalToaster"

export const metadata: Metadata = {
  title: "Tukang Listrik Bandung",
  description: "Cepat, Rapi, & Terpercaya 24 Jam",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {children}
        <GlobalToaster /> {/* harus ada supaya toast muncul di semua halaman */}
      </body>
    </html>
  );
}
