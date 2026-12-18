import "./globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const syne = Syne({
  subsets: ["latin"],
  display: "block",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Dhruv Khanna — Technology Analyst & Software Developer",
  description:
    "Dhruv Khanna is a Technology Analyst at Morgan Stanley with interests in backend engineering, data systems, and applied AI. Explore Investrix, RAFTA, and more projects.",
  generator: "Next.js",
  applicationName: "Dhruv Khanna",
  keywords: [
    "software developer",
    "backend developer",
    "Python developer",
    "Django",
    "FastAPI",
    "workflow automation",
    "AI tooling",
    "PostgreSQL",
    "React",
    "India",
    "portfolio",
    "ABV-IIITM",
  ],
  colorScheme: "dark",
  openGraph: {
    title: "Dhruv Khanna — Technology Analyst & Software Developer",
    description:
      "Dhruv Khanna is a Technology Analyst at Morgan Stanley with interests in backend engineering, data systems, and applied AI. Explore Investrix, RAFTA, and more projects.",
    url: "https://dhruvkhanna930.vercel.app/",
    images: [
      {
        url: "https://dhruvkhanna930.vercel.app/dhruv.webp",
        alt: "Dhruv Khanna — Technology Analyst and Software Developer",
      },
    ],
    locale: "en-IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`${syne.className} scroll-smooth scrollbar-thin scrollbar-track-[#0E1016] scrollbar-thumb-[#212531]`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
