import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { MerktopTour } from "@/components/MerktopTour";

export const metadata: Metadata = {
  title: "Business Analytics - Merktop UI",
  description: "A modern business analytics and reporting dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
          <MerktopTour />
        </ThemeProvider>
      </body>
    </html>
  );
}
