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
  title: {
    default: "Leo — подбор проверенных реабилитационных центров в Москве и области",
    template: "%s | Leo",
  },
  description:
    "Бесплатный анонимный подбор проверенных реабилитационных центров в Москве и Московской области. Помощь при алкогольной, наркотической и игровой зависимости, программы для подростков, детокс и реабилитация.",
  keywords: [
    "реабилитационный центр",
    "подбор реабилитационного центра",
    "реабилитация наркозависимых",
    "реабилитация алкозависимых",
    "реабилитационный центр Москва",
    "реабилитационный центр Подмосковье",
    "анонимная реабилитация",
    "реабилитация подростков",
    "лечение игровой зависимости",
    "реабилитация Троицк",
    "реабилитация Химки",
    "центр 12 шагов",
    "вывод из запоя",
    "детокс",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Leo",
    title: "Leo — подбор проверенных реабилитационных центров",
    description:
      "Бесплатный анонимный подбор реабилитационных центров в Москве и области. Алкогольная, наркотическая, игровая зависимость, программы для подростков.",
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "Leo — подбор реабилитационных центров" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leo — подбор проверенных реабилитационных центров",
    description:
      "Бесплатный анонимный подбор реабилитационных центров в Москве и области.",
    images: ["/brand/og-image.png"],
  },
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
                  name: "Leo",
                  url: "https://leohelp.ru",
                  logo: "https://leohelp.ru/brand/leo-apple.png",
                  description:
                    "Бесплатный анонимный подбор проверенных реабилитационных центров в Москве и Московской области",
                  areaServed: "RU",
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
