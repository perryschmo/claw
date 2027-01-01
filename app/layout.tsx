import type { Metadata } from "next";
import { Dancing_Script, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: "600",
});

export const metadata: Metadata = {
  title: "Rev Claw | Host a claw machine, add to your revenue",
  description:
    "Rev Claw places trend driven claw machines in local businesses. Fixed or revenue-share payment, full installation and upkeep, and a free local search consultation.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dancing.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-blue-dark">
        {children}
      </body>
    </html>
  );
}
