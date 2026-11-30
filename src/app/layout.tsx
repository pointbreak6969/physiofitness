import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import PromoBar from "@/components/layout/PromoBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import { headers } from "next/headers";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "PhysioFitness | Physiotherapy, Rehabilitation & Fitness in Pokhara",
  description:
    "Assessment-led physiotherapy, pain rehabilitation and supervised gym training in Birauta-17, Pokhara. Manual therapy, therapeutic exercise and personalised recovery plans.",
  icons: {
    icon: "/asdf.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") ?? "";
  const isAdmin = pathname.startsWith("/admin");

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-surface-page text-ink-secondary overflow-x-clip">
        {!isAdmin && <PromoBar />}
        {!isAdmin && <Navbar />}
        <main className="flex-1">{children}</main>
        <Toaster />
        {!isAdmin && <Footer />}
      </body>
    </html>
  );
}
