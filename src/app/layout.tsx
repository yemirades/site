import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { GeistSerifRegular } from "geist/font/serif/regular";
import "@fontsource-variable/stack-sans-headline";
import "lenis/dist/lenis.css";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import { FluidRoot } from "@/components/fluid-root";

const inter = localFont({
  src: [
    { path: "./fonts/InterDisplay-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/InterDisplay-SemiBold.ttf", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-inter",
});

const qfontsPitagon = localFont({
  src: "./fonts/PitagonSansMono-Medium.ttf",
  display: "swap",
  weight: "500",
  variable: "--font-qfonts-pitagon",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yemirades.com"),
  title: "Mirat Yerbolatov — Multidisciplinary Designer",
  description:
    "Portfolio of Mirat Yerbolatov — multidisciplinary designer focused on websites and brand identities.",
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${GeistSerifRegular.variable} ${qfontsPitagon.variable} h-full antialiased`}
    >
      <head>
        <Script id="qarip-theme" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem("qarip-theme");var d=t==="dark"||t==="light"?t:${process.env.NEXT_PUBLIC_QFONTS_STANDALONE === "1" ? '"dark"' : 'matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"'};document.documentElement.dataset.theme=d;document.documentElement.style.colorScheme=d}catch(e){}`}
        </Script>
      </head>
      <body className="min-h-full font-sans">
        <SmoothScroll />
        <ThemeProvider>
          <FluidRoot>
            <LanguageProvider>{children}</LanguageProvider>
          </FluidRoot>
        </ThemeProvider>
      </body>
    </html>
  );
}
