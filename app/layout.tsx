
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import { BookingProvider } from "@/components/booking-provider";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: {
    default: "Twins Store | عبايات خليجية في مصر",
    template: "%s | Twins Store",
  },
  description:
    "Twins Store — متجر سوداني يوفر عبايات خليجية في مصر. اكتشفي تشكيلتنا وتواصلي معنا لطلب عبايتك.",
  applicationName: "Twins Store",
  metadataBase: new URL("https://www.instagram.com/twins__store_0/"),
  openGraph: {
    title: "Twins Store | عبايات خليجية",
    description:
      "اكتشفي مجموعة Twins Store من العبايات الخليجية في مصر.",
    siteName: "Twins Store",
    locale: "ar_EG",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#8D9B83",
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} antialiased`}>
        <BookingProvider>{children}</BookingProvider>

        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
