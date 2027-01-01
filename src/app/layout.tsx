import type { Metadata, Viewport } from "next";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: "Abdulrahman Al-Qasmi | Operations · Data · Digital Projects",
  description:
    "The bilingual portfolio of Abdulrahman Mohammed Al-Qasmi, an Omani professional with experience in operational data, administrative records, digital project coordination and wellsite reporting, featuring two interactive digital projects.",
  metadataBase: new URL("https://abdulrahmanalqasmi.github.io/abdulrahman-portfolio/"),
  openGraph: { title: "AQ — Abdulrahman Al-Qasmi", description: "Operations · Data · Digital Projects | Oman", images: ["/abdulrahman-portfolio/images/portrait-main.webp"], type: "website" },
  applicationName: "AQ Motion",
  keywords: [
    "Abdulrahman Al-Qasmi",
    "Administration",
    "Project Coordination",
    "Geology",
    "Mud Logging",
    "GIS",
    "Data Analysis",
    "Graphic Design",
    "Oman",
    "عبدالرحمن القاسمي",
  ],
  authors: [{ name: "Abdulrahman Mohammed Al-Qasmi" }],
  robots: { index: true, follow: true },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1019",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
