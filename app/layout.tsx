
import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";

import Navbar from "@/components/Navbar/Navbar";
<<<<<<< HEAD

=======
>>>>>>> 7c74c52edd226b02790e3b95d2996060de8b0fd3
import Footer from "@/components/Footer/Footer";
import FloatingContact from "@/components/Common/FloatingContact";
import { clinic } from "@/data/clinic";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BHARAT DENTAL HOSPITAL | Modern Dental Care",
    template: `%s | ${clinic.name}`,
  },
  description:
    "BHARAT DENTAL HOSPITAL offers personalized dental care, Invisalign and clear aligner consultations, and complete smile solutions.",
  applicationName: "BHARAT DENTAL HOSPITAL",
  keywords: [
    "Bharat Dental Hospital",
    "Dentist",
    "Dental Clinic",
    "Invisalign",
    "Clear Aligners",
    "Dental Care",
    "Smile Designing",
  ],
  authors: [{ name: "BHARAT DENTAL HOSPITAL" }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${dmSans.variable}`}>
        <Navbar />

        <main>{children}</main>

        <Footer />

        <FloatingContact />
      </body>
    </html>
  );
}
