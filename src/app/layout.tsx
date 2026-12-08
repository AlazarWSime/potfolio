import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import { profile } from "@/data/profile";

const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={instrument.variable}>
      <body className="antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="mx-auto max-w-2xl px-6 pb-24 pt-14">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
