import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Nav } from "@/shared/ui/Nav";
import { BottomNav } from "@/shared/ui/BottomNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Finanzas",
  description: "Control de finanzas personales",
};

// Todas las páginas leen datos propios del usuario desde SQLite: siempre
// deben reflejar el estado actual, nunca servir una instantánea cacheada.
export const dynamic = "force-dynamic";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50">
        <Nav />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-20">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
