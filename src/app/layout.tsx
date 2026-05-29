import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "The Red Letter · How Jesuit Missionaries Entered the Kangxi Emperor's Inner Court, and Why the Qing's Opening to the World Closed";
const TITLE_ZH = "康熙的红票 · 全球化中的清朝";
const DESC =
  "A bilingual reading of Sun Litian's 《康熙的红票：全球化中的清朝》. In 1716 the Kangxi Emperor printed a trilingual public letter on vermilion paper and sent it to Europe in search of the envoys he had dispatched — Jesuit missionaries he treated as his own imperial commissioners. Eighteen copies survive worldwide; not one is in China. Through the Red Letter, this site retells how Catholic priests entered the Qing inner court as trusted bondservants, negotiated the Treaty of Nerchinsk, and lived through the Chinese Rites Controversy — and argues that the enterprise ended not in a clash of civilizations, but in court politics and contingency: Kangxi's death and Yongzheng's ban.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kangxi-red-letter.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "Kangxi", "Red Letter", "Red Manifesto", "Hongpiao", "Qing dynasty", "Jesuits",
    "Chinese Rites Controversy", "Treaty of Nerchinsk", "Imperial Household Department",
    "Sun Litian", "Ferdinand Verbiest", "Adam Schall", "Tomé Pereira", "Jean-François Gerbillon",
    "Maillard de Tournon", "Charles Maigrot", "Giuseppe Castiglione", "Nicolas Trigault",
    "Yongzheng", "prohibition of Christianity", "globalization", "early modern China",
    "Sino-Western exchange", "Matteo Ricci", "Calendar Case", "Yang Guangxian", "Songgotu",
    "bondservant", "booi", "Pope Clement XI", "Leibniz", "Provana", "Fan Shouyi",
    "康熙的红票", "红票", "孙立天", "全球化中的清朝", "传教士", "耶稣会", "内务府",
    "中国礼仪之争", "尼布楚条约", "南怀仁", "汤若望", "徐日升", "张诚", "多罗", "颜珰",
    "郎世宁", "金尼阁", "雍正禁教", "杨光先", "历狱", "索额图", "佟氏家族", "包衣", "钦差",
    "钦天监", "红衣大炮", "薛凤祚", "明安图", "代数", "全球化", "中西交流", "清史",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "The Red Letter · 康熙的红票 — the Qing dynasty in a globalizing world" }],
    title: "The Red Letter · 康熙的红票",
    description:
      "In 1716 the Kangxi Emperor sent a vermilion, trilingual letter to Europe in search of the missionaries he had made his envoys. A bilingual reading of how the Qing opened to the world — and why it closed.",
    url: "https://kangxi-red-letter.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "The Red Letter · 康熙的红票",
    description: "Jesuits in the Kangxi court, the Treaty of Nerchinsk, the Rites Controversy, and Yongzheng's ban — the Qing in a globalizing world. Bilingual EN / 中文.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#120d08" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://kangxi-red-letter.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              about: {
                "@type": "Book",
                name: "康熙的红票：全球化中的清朝",
                author: { "@type": "Person", name: "孙立天 (Sun Litian)" },
                inLanguage: "zh-CN",
              },
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-ink-950 text-paper-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
