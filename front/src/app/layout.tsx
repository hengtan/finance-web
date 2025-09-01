// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Backdrop from "@/components/background/Backdrop";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
    title: "Finance Web",
    description: "Modern personal finance dashboard (front-first).",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
        <body className={cn("min-h-screen font-sans", inter.variable)}>
        <Backdrop />
        {children}
        </body>
        </html>
    );
}