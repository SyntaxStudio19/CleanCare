import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "CleanCare - Premium Dry-Cleaning & Laundry Services in Abuja",
  description: "Experience white glove service for your garments. Professional dry-cleaning, laundry, stain removal, and pickup & delivery services across Abuja. Same-day express service available.",
  keywords: ["dry cleaning Abuja", "laundry service", "stain removal", "pickup delivery", "CleanCare", "professional cleaning"],
  authors: [{ name: "CleanCare" }],
  openGraph: {
    title: "CleanCare - Premium Dry-Cleaning & Laundry Services",
    description: "White glove service for your garments. Professional cleaning with pickup & delivery in Abuja.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
