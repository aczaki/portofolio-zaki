import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import MotionProvider from "./components/MotionProvider";
import Intro from "./components/Intro";
import { getIntroInitScript } from "./lib/intro";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Achmad Zaki Ramadani - Full Stack Developer Portfolio",
  description: "Portfolio website of a Full Stack Developer showcasing projects, skills, and experience. Open for freelance projects and collaboration.",
  keywords: ["developer", "portfolio", "full stack", "web developer", "next.js"],
  authors: [{ name: "Achmad Zaki Ramadani" }],
  openGraph: {
    title: "Achmad Zaki Ramadani - Full Stack Developer Portfolio",
    description: "Full Stack Developer portfolio with projects and skills",
    url: "https://achmadzaki.vercel.app",
    siteName: "Achmad Zaki Ramadani",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <meta name="google-site-verification" content="emZqHluxGZgqYkxQKx0yjsEO0feq0GTYSGP2n7BqUrY" />
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: getIntroInitScript() }} />
        <div
          aria-hidden="true"
          className="ambient-backdrop pointer-events-none fixed inset-0 -z-10"
        />
        <Intro />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
