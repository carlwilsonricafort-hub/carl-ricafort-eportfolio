import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/ui/footer";
import Navbar from "@/components/ui/navbar";

const inter = Inter({ subsets: ["latin"] });

const themeInitScript = `(function(){try{if(localStorage.getItem('globalTheme')==='dark'){document.body.classList.add('dark');}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Carl Wilson U. Ricafort | E-Portfolio",
  description:
    "E-portfolio of Carl Wilson U. Ricafort, a fourth-year BS IT student seeking Web Developer and QA Intern OJT opportunities in Dumaguete City.",
  authors: [{ name: "Carl Wilson U. Ricafort" }],
  keywords: [
    "Carl Wilson U. Ricafort",
    "Web Developer",
    "QA Tester",
    "E-Portfolio",
    "Dumaguete City",
    "Foundation University",
  ],
  icons: { icon: "/profile_32x32.ico" },
  openGraph: {
    type: "website",
    title: "Carl Wilson U. Ricafort | E-Portfolio",
    description:
      "E-portfolio of Carl Wilson U. Ricafort, a fourth-year BS IT student seeking Web Developer and QA Intern OJT opportunities in Dumaguete City.",
    images: [{ url: "/assets/profile.png", alt: "Carl Wilson U. Ricafort" }],
  },
  twitter: {
    card: "summary",
    title: "Carl Wilson U. Ricafort | E-Portfolio",
    description:
      "E-portfolio of Carl Wilson U. Ricafort, a fourth-year BS IT student seeking Web Developer and QA Intern OJT opportunities in Dumaguete City.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} relative isolate`}
        suppressHydrationWarning
      >
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <div
          aria-hidden="true"
          className="ambient-background pointer-events-none fixed inset-0 -z-10"
        />
        <Navbar />
        <div className="h-20"></div>
        {children}
        <Footer />
      </body>
    </html>
  );
}
