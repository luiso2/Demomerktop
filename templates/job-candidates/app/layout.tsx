import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { MerktopTour } from "@/components/MerktopTour";

export const metadata: Metadata = {
  title: "Job Candidates - Merktop UI",
  description: "A modern recruitment and candidate management interface",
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
