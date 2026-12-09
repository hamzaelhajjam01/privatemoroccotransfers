import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./admin.css";

/** Staff-only pages. Password lock: proxy.ts. Never indexed. */
const inter = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter-tight" });

export const metadata: Metadata = {
  title: "Quote maker · Private Morocco Transfers",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="admin">{children}</body>
    </html>
  );
}
