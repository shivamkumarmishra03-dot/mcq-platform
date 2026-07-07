import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StudentNavbar } from "@/apps/student/components/StudentNavbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = { title: "BPSC Test Platform", description: "A focused computer-based test experience for BPSC aspirants." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={inter.variable}><StudentNavbar />{children}</body></html>;
}

