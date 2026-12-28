
"use client";

import Link from "next/link";
import { useLanguage } from "../components/LanguageProvider";

export default function ServicesPage() {
  const { language, setLanguage } = useLanguage();
  const en = language === "EN";

  const services = [
    {
      icon: "🏠",
      title: { TR: "Akıllı Ev Sistemleri", EN: "Smart Home Systems" },
      description: {
        TR: "Hareket sensörleri, kapı ve pencere algılayıcıları ve akıllı aydınlatma sistemleriyle daha güvenli yaşam alanları oluşturulmasına yardımcı olur.",
        EN: "Motion sensors, door and window detectors, and smart lighting help create safer living spaces.",
      },
    },
    {
      icon: "❤️",
      title: { TR: "Sağlık Takip Sistemleri", EN: "Health Monitoring Systems" },
      description: {
        TR: "Akıllı bileklikler ve dijital ölçüm cihazlarıyla nabız, aktivite ve temel sağlık verilerinin takip edilmesine yardımcı olur.",
        EN: "Smart wristbands and digital monitoring devices help track heart rate, activity, and basic health data.",
      },
    },
    {
      icon: "🆘",
      title: { TR: "Acil Durum Destek Sistemi", EN: "Emergency Support System" },
      description: {
        TR: "Acil çağrı butonları ve otomatik bildirim sistemleri sayesinde ihtiyaç duyulduğunda yakınlara veya bakım sorumlularına haber verilmesini sağlar.",
        EN: "Emergency buttons and automatic notifications help alert relatives or caregivers when assistance is needed.",
      },
    },
    {
      icon: "📍",
      title: { TR: "Konum Takip Teknolojileri", EN: "Location Tracking Technologies" },
      description: {
        TR: "GPS destekli cihazlarla gerekli durumlarda konum bilgilerine erişilmesine ve kişisel güvenliğin desteklenmesine yardımcı olur.",
        EN: "GPS-enabled devices help authorized caregivers access location information and support personal safety.",
      },
    },
    {
      icon: "💊",
      title: { TR: "Akıllı İlaç Hatırlatma", EN: "Smart Medication Reminders" },
      description: {
        TR: "Dijital uygulamalar ve akıllı ilaç kutuları, belirlenen ilaç saatlerinin hatırlatılmasına ve ilaç takibinin kolaylaştırılmasına yardımcı olur.",
        EN: "Digital applications and smart pill boxes help remind users of scheduled medication times.",
      },
    },
    {
      icon: "📱",
      title: { TR: "Uzaktan Bakım Takibi", EN: "Remote Care Monitoring" },
      description: {
        TR: "Yetkili yakınlar ve bakım sorumluları, dijital platformlar aracılığıyla bakım sürecine ilişkin bilgileri uzaktan takip edebilir.",
        EN: "Authorized relatives and caregivers can remotely follow care-related information through digital platforms.",
      },
    },
  ];

  return (
    <main className="services-page">
      <header className="header">
        <div className="container nav-container">
          <Link href="/" className="logo">
            <span className="logo-icon">✚</span>
            <span>Akıllı Klinik</span>
          </Link>

          <nav className="nav-menu">
            {(en
              ? ["Home", "About", "Services", "Our Team", "Gallery", "Articles", "Contact"]
              : ["Ana Sayfa", "Hakkımızda", "Hizmetler", "Ekibimiz", "Galeri", "Makaleler", "İletişim"]
            ).map((item, index) => (
              <Link
                key={item}
                href={["/", "/about", "/services", "/team", "/gallery", "/articles", "/contact"][index]}
                className={index === 2 ? "active" : ""}
              >
                {item}
              </Link>
            ))}
          </nav>

          <button
            className="language-btn"
            onClick={() => setLanguage(en ? "TR" : "EN")}
          >
            {language} ⇄
          </button>
        </div>
      </header>

      <section className="services-hero">
        <div className="container">
          <span className="section-tag">
            {en ? "TECHNOLOGY-ASSISTED SOLUTIONS" : "TEKNOLOJİ DESTEKLİ ÇÖZÜMLER"}
          </span>

          <h1>
            {en ? "Our Smart Care Services" : "Akıllı Bakım Hizmetlerimiz"}
          </h1>

          <p>
            {en
              ? "Discover technologies designed to make everyday life safer, easier and more comfortable."
              : "Yaşlı ve engelli bireylerin yaşamını daha güvenli, kolay ve konforlu hale getirmek için tasarlanan teknolojileri keşfedin."}
          </p>
        </div>
      </section>

      <section className="services-section section-padding">
        <div className="container">
          <div className="services-intro">
            <span className="section-tag">
              {en ? "WHAT WE OFFER" : "NELER SUNUYORUZ?"}
            </span>
            <h2>
              {en ? "Technology for Everyday Life" : "Günlük Yaşam İçin Teknoloji"}
            </h2>
            <p>
              {en
                ? "Explore our smart solutions that aim to support independent living and provide peace of mind for families."
                : "Bağımsız yaşamı desteklemeyi ve ailelere güven vermeyi amaçlayan akıllı çözümlerimizi inceleyin."}
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title.TR}>
                <div className="service-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="service-icon">{service.icon}</div>

                <h2>{service.title[language]}</h2>

                <p>{service.description[language]}</p>

                <Link href="/contact" className="service-link">
                  {en ? "Get Information" : "Bilgi Alın"} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta">
        <div className="container">
          <h2>
            {en
              ? "Want to learn more about smart care solutions?"
              : "Akıllı bakım çözümleri hakkında daha fazla bilgi mi istiyorsunuz?"}
          </h2>

          <p>
            {en
              ? "Contact us to learn more about the project."
              : "Proje hakkında daha fazla bilgi almak için bizimle iletişime geçin."}
          </p>

          <Link href="/contact" className="btn btn-primary">
            {en ? "Contact Us" : "Bize Ulaşın"} →
          </Link>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <Link href="/" className="logo footer-logo">
              <span className="logo-icon">✚</span>
              <span>Akıllı Klinik</span>
            </Link>
            <p>
              {en
                ? "Healthy Life, Safe Future."
                : "Sağlıklı Yaşam, Güvenli Gelecek."}
            </p>
          </div>

          <div className="footer-bottom">
            © 2026 Akıllı Klinik.{" "}
            {en ? "All rights reserved." : "Tüm hakları saklıdır."}
          </div>
        </div>
      </footer>
    </main>
  );
}
