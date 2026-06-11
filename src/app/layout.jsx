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
    "Cric8Abhi is your go-to source for unfiltered cricket scores and news. Stay updated with real-time scores, match highlights, and in-depth analysis without any ads. Experience cricket like never before with Cric8Abhi.",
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
