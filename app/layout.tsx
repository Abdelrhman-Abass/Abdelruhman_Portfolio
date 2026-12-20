import type { Metadata } from "next";
import Header from "@/components/header";
import "./globals.css";
import { Inter } from "next/font/google";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import MotionProvider from "@/components/motion-provider";
import SceneBackground from "@/components/three/background";
import ScrollProgress from "@/components/scroll-progress";
import StructuredData from "@/components/structured-data";
import SectionAnchors from "@/components/section-anchors";
import { siteName, siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "arial"],
});

const title = "Abdelrahman Abass | Full-Stack Engineer";
const description =
  "Abdelrahman Abass is a Full-Stack Engineer with 3 years of experience building multi-tenant SaaS, async data pipelines, real-time features and AI integrations. Based in Alexandria, Egypt, open to remote work and relocation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Abdelrahman Abass",
  },
  description,
  authors: [{ name: "Abdelrahman Abass" }],
  creator: "Abdelrahman Abass",
  icons: {
    icon: "/Abdelruhman.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName,
    title,
    description,
    images: [
      {
        url: "/og/site.png",
        width: 1200,
        height: 630,
        alt: "Abdelrahman Abass – Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og/site.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body
        className={`${inter.className} relative bg-gray-50 pt-28 text-gray-950 dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90 sm:pt-36`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gray-900"
        >
          Skip to content
        </a>

        <StructuredData />
        <SectionAnchors />

        <div className="absolute right-[11rem] top-[-6rem] -z-10 h-[31.25rem] w-[31.25rem] rounded-full bg-[#fbe2e3] blur-[10rem] dark:bg-[#946263] sm:w-[68.75rem]"></div>
        <div className="absolute left-[-35rem] top-[-1rem] -z-10 h-[31.25rem] w-[50rem] rounded-full bg-[#dbd7fb] blur-[10rem] dark:bg-[#676394] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] sm:w-[68.75rem]"></div>

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <MotionProvider>
              <ScrollProgress />
              <SceneBackground />
              <Header />
              {children}
              <Footer />

              <Toaster position="top-right" />
              <ThemeSwitch />
            </MotionProvider>
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
