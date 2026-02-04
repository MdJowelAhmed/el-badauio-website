import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import CustomProvider from "@/provider/Provider";
import { Suspense } from "react";
import TokenHandler from "@/components/TokenHandler";
import GoogleTranslate from "@/components/GoogleTranslate";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ENR SERVICES",
  description:
    "Get a quick estimate for your plumbing work before booking a service. Select the type of job, enter a few details, and receive an accurate cost estimate in minutes.",
  keywords: "",
  authors: [{ name: "Mahmud Hasan Sabbir" }],
  openGraph: {
    title: "ENR SERVICES",
    description:
      "Get a quick estimate for your plumbing work before booking a service. Select the type of job, enter a few details, and receive an accurate cost estimate in minutes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body
        className={`${poppins.variable} font-poppins antialiased`}
        suppressHydrationWarning
      >
        <div className="min-h-screen flex flex-col">
          <main className="flex-1">
            <CustomProvider>
              <Suspense fallback={null}>
                <TokenHandler />
              </Suspense>
              {children}
            </CustomProvider>
          </main>

          {/* Google Translate - loads script imperatively after hydration */}
          <GoogleTranslate />
        </div>
      </body>
    </html>
  );
}
