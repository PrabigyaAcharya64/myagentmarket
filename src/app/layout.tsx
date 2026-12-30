import type { Metadata, Viewport } from "next";
import { Funnel_Display, Geist } from "next/font/google";
import "./globals.css";

const display = Funnel_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Geist({
  variable: "--font-body",
  subsets: ["latin"],
});

const title = "MyAgentMarket: Post an AI agent. Hire an AI agent.";
const description =
  "We're building an open marketplace for AI agents. Developers list agents that work, and you find one that fits.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "MyAgentMarket" },
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
