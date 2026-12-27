import type { Metadata, Viewport } from "next";
import { Google_Sans, Inter } from "next/font/google";
import Script from "next/script";
import { asset } from "@/lib/base-path";
import "./globals.css";

const googleSans = Google_Sans({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-google-sans",
});

const inter = Inter({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leohelp.ru"),
  icons: {
    icon: [
      { url: asset("/favicon-v11.svg"), type: "image/svg+xml", sizes: "any" },
      { url: asset("/favicon-v11.ico"), type: "image/x-icon", sizes: "32x32" },
      { url: asset("/brand/tab-v11.png"), type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: asset("/brand/tab-v11-180.png"), sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#d2def3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${googleSans.variable} ${inter.variable} h-full bg-[#d2def3] antialiased`}
    >
      <body className="min-h-full bg-[#fdfdfd] text-[#111]">
        <Script id="keep-top-on-reload" strategy="beforeInteractive">
          {`try{history.scrollRestoration="manual"}catch(e){}var nav=performance.getEntriesByType("navigation")[0];if(nav&&nav.type==="reload"){if(location.hash)history.replaceState(null,"",location.pathname+location.search);scrollTo(0,0)}`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://leohelp.ru/#org",
                  name: "Leo", alternateName: "LeoHelp",
                  url: "https://leohelp.ru",
                  logo: "https://leohelp.ru/brand/tab-v11-180.png",
                  description:
                    "Бесплатный подбор реабилитационных центров в Москве и Московской области",
                  areaServed: ["Москва", "Московская область"],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://leohelp.ru/#site",
                  url: "https://leohelp.ru",
                  name: "Leo — подбор реабилитационных центров",
                  publisher: { "@id": "https://leohelp.ru/#org" },
                  inLanguage: "ru",
                },
              ],
            }),
          }}
        />
        <div className="overflow-x-clip">{children}</div>
      </body>
    </html>
  );
}
