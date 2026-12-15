import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { FysenPwaRegistration } from "../components/fysen-pwa-registration";
import "../styles/tokens.css";
import "./globals.css";
import "../styles/theme.css";
import "../styles/design-v2-1.css";
import "../styles/results-v2-1.css";
import "../styles/design-v2-2.css";
import "../styles/design-v2-2-1.css";
import "../styles/dish-learning-dialog.css";
import "../styles/cuisine-explorer-v2-3.css";
import "../styles/matlyst-v2.css";
import "../styles/food-knowledge-v1.css";
import "../styles/dish-knowledge-restaurants.css";
import "../styles/discovery-quality-v1.css";
import "../styles/dish-browse.css";
import "../styles/matlyst-featured.css";
import "../styles/dish-photos.css";
import "../styles/restaurant-claim.css";
import "../styles/fysen-pro.css";
import "../styles/min-mat.css";
import "../styles/home-discovery-refresh.css";
import "../styles/native-shell.css";
import "../styles/pure-black.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fysen",
});

export const metadata: Metadata = {
  title: "Fysen — finn retten du har lyst på",
  description: "Søk etter en rett og finn restauranter som tilbyr den.",
  applicationName: "Fysen",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/fysen-wordmark-icon-320.png",
    apple: "/fysen-wordmark-icon-320.png",
  },
  appleWebApp: {
    capable: true,
    title: "Fysen",
    statusBarStyle: "black",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="nb">
      <body className={dmSans.variable}>{children}<FysenPwaRegistration /></body>
    </html>
  );
}
