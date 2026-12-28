
import "./globals.css";
import { LanguageProvider } from "./components/LanguageProvider";

export const metadata = {
  title: {
    default: "Akıllı Klinik | Yaşlı ve Engelli Bakımı",
    template: "%s | Akıllı Klinik",
  },
  description:
    "Yaşlı ve engelli bireylerin yaşam kalitesini artırmaya yönelik akıllı bakım çözümleri, teknolojiler ve destek hizmetleri.",
  keywords: [
    "Akıllı Klinik",
    "yaşlı bakımı",
    "engelli bakımı",
    "akıllı sağlık sistemleri",
    "bakım teknolojileri",
    "sağlık teknolojileri",
  ],
  authors: [{ name: "Akıllı Klinik" }],
  creator: "Akıllı Klinik",

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
  },

  openGraph: {
    title: "Akıllı Klinik | Sağlıklı Yaşam, Güvenli Gelecek",
    description:
      "Yaşlı ve engelli bireyler için teknoloji destekli bakım çözümleri.",
    type: "website",
    locale: "tr_TR",
    siteName: "Akıllı Klinik",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#176b87",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Akıllı Klinik",
  description:
    "Yaşlı ve engelli bakımı konusunda teknoloji destekli çözümleri tanıtan web projesi.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Antalya",
    addressCountry: "TR",
  },
  slogan: "Sağlıklı Yaşam, Güvenli Gelecek",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
