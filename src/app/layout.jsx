import Navbar from "@/components/organisms/navbar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Montserrat } from "next/font/google";
import "./globals.css";

const font = Montserrat({
  subsets: ["latin"],
});

export const metadata = {
  title: "Cric8Abhi - Cricket Unflitered (Ads free cricket scores & news)",
  description:
    "Cric8Abhi brings you cricket live action with live score, ball by ball commentary, cricket news, cricket stats, rankings, domestic and international series coverage.",
  keywords: [
    "T20 World Cup",
    "Indian Premier League",
    "Virat Kohli",
    "World Cup",
    "Women's T20 World Cup",
    "Cricket",
    "Live updates",
    "Cricket live score",
    "T20 league",
  ],
  generator: "Next.js",
  applicationName: "Cric8Abhi",
  referrer: "origin-when-cross-origin",
  authors: [{ name: "Abhishek", url: "https://abhifullstack.tech" }],
  creator: "Abhishek",
  publisher: "Abhishek",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://cric8abhi.vercel.app"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
    },
  },
  openGraph: {
    title: "Cric8Abhi - Cricket Unflitered (Ads free cricket scores & news)",
    description:
      "Cric8Abhi brings you cricket live action with live score, ball by ball commentary, cricket news, cricket stats, rankings, domestic and international series coverage.",
    type: "article",
    publishedTime: "2026-06-01T00:00:00Z",
    authors: ["Abhishek"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Cric8Abhi - Cricket Unflitered (Ads free cricket scores & news)",
    description:
      "Cric8Abhi brings you cricket live action with live score, ball by ball commentary, cricket news, cricket stats, rankings, domestic and international series coverage.",
  },
  appleWebApp: {
    title: "Cric8Abhi",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={cn("antialiased " + font.className)}>
      <body className="min-h-svh flex flex-col bg-neutral-50">
        <TooltipProvider>
          <Navbar />
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}
