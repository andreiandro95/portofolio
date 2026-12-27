import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin", "latin-ext"] });

const title = "Andrei Andronachi, web developer";
const description =
  "Portfolio of Andrei Andronachi, a full stack web developer with a frontend focus, based in Bucharest. Next.js, React, TypeScript, Magento and WordPress.";

// The share image comes from opengraph-image.png in this folder.
export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-sandy-five.vercel.app"),
  title,
  description,
  openGraph: {
    type: "website",
    siteName: "Andrei Andronachi",
    locale: "en_US",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch{}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${inter.className} flex h-dvh items-center justify-center bg-background-light bg-cover bg-no-repeat dark:bg-background-dark`}
      >
        <ThemeProvider>
          <div className="flex h-[96dvh] w-[95%] overflow-hidden rounded-2xl bg-background-container-light shadow-2xl shadow-blue-900/20 dark:bg-background-container-dark dark:shadow-black/60 md:h-[84dvh] md:w-[88%] md:max-w-7xl">
            <Navigation />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
