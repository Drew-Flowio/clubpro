import type { Metadata, Viewport } from "next";
import { BookingsProvider } from "@/lib/bookings-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClubPro — Book Sports Lessons",
  description: "Premium sports lesson booking. Pickleball, Tennis, Golf & Fitness coaching from top-rated pros.",
  manifest: "/manifest.json",
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0A0F1C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body bg-white dark:bg-club-ink text-slate-900 dark:text-slate-100 antialiased noise-overlay">
        <BookingsProvider>
          <div className="mx-auto max-w-lg min-h-screen relative">
            {children}
          </div>
        </BookingsProvider>
      </body>
    </html>
  );
}
