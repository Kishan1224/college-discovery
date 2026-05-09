import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import { AppSessionProvider } from "@/components/providers/SessionProvider";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["600", "700", "800"] });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", weight: ["400", "500"] });

export const metadata: Metadata = { 
  title: "EduFind", 
  description: "College discovery platform"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${dm.variable}`}>
      <body className="bg-bg text-text-primary">
        <AppSessionProvider>
          <Navbar />
          {children}
          <Footer />
          <Toaster position="top-right" />
        </AppSessionProvider>
      </body>
    </html>
  );
}
