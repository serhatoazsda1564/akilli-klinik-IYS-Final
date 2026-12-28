
"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "./components/LanguageProvider";

export default function HomePage() {
  const { language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const content = {
    TR: {
      nav: ["Ana Sayfa", "Hakkımızda", "Hizmetler", "Ekibimiz", "Galeri", "Makaleler", "İletişim"],
      heroTag: "TEKNOLOJİ DESTEKLİ BAKIM SİSTEMİ",
      heroTitle: "Daha Güvenli ve Bağımsız Bir Yaşam",
      heroText: "Yaşlı ve engelli bireylerin yaşam kalitesini artırmak için akıllı teknolojileri, güvenilir bakım çözümleriyle buluşturuyoruz.",
      primary: "Hizmetlerimizi Keşfedin",
      secondary: "Bize Ulaşın",
      aboutTag: "BİZ KİMİZ?",
      aboutTitle: "Bakımda Teknoloji, Yaşamda Güven",
      aboutText: "Akıllı Klinik, yaşlı ve engelli bireylerin günlük yaşamlarını kolaylaştırmayı hedefleyen teknoloji destekli bakım çözümlerini tanıtan bir platformdur. Akıllı sensörler, uzaktan takip sistemleri ve dijital uygulamalarla daha güvenli bir yaşam ortamı oluşturmayı amaçlıyoruz.",
      aboutButton: "Hakkımızda",
      servicesTag: "ÇÖZÜMLERİMİZ",
      servicesTitle: "Akıllı Bakım Hizmetleri",
      servicesText: "Günlük yaşamı kolaylaştıran teknoloji destekli çözümler.",
      services: [
        ["🏠", "Akıllı Ev Sistemleri", "Hareket ve ortam sensörleriyle daha güvenli yaşam alanları."],
        ["❤️", "Sağlık Takip Sistemleri", "Temel sağlık verilerinin dijital cihazlarla takip edilmesi."],
        ["🆘", "Acil Durum Desteği", "Acil durumlarda hızlı bildirim sağlayan destek sistemleri."],
        ["📍", "Konum Takibi", "İhtiyaç hâlinde bireylerin konumunun takip edilmesine yardımcı çözümler."],
        ["💊", "İlaç Hatırlatma", "İlaç saatlerinin düzenli takip edilmesini sağlayan uygulamalar."],
        ["📱", "Uzaktan Takip", "Yakınların bakım sürecini dijital araçlarla takip edebilmesi."]
      ],
      teamTag: "EKİBİMİZ",
      teamTitle: "Bakım ve Teknoloji Ekibimiz",
      teamText: "Bakım süreçlerinde teknoloji kullanımını tanıtan örnek ekip.",
      teamButton: "Ekibimizi Tanıyın",
      galleryTag: "GÖRSEL DÜNYAMIZ",
      galleryTitle: "Bakım Teknolojilerinden Kareler",
      galleryText: "Akıllı yaşam ve destek teknolojilerinden örnekler.",
      galleryButton: "Galeriyi Görüntüle",
      contactTag: "BİZE ULAŞIN",
      contactTitle: "Sorularınız İçin Buradayız",
      contactText: "Projemiz ve akıllı bakım çözümleri hakkında bilgi almak için bizimle iletişime geçebilirsiniz.",
      contactButton: "İletişim Sayfası",
      footer: "Sağlıklı Yaşam, Güvenli Gelecek."
    },
    EN: {
      nav: ["Home", "About", "Services", "Our Team", "Gallery", "Articles", "Contact"],
      heroTag: "TECHNOLOGY-ASSISTED CARE SYSTEM",
      heroTitle: "A Safer and More Independent Life",
      heroText: "We bring smart technologies together with reliable care solutions to improve the quality of life of elderly and disabled individuals.",
      primary: "Explore Our Services",
      secondary: "Contact Us",
      aboutTag: "WHO ARE WE?",
      aboutTitle: "Technology in Care, Safety in Life",
      aboutText: "Smart Clinic is a platform introducing technology-assisted care solutions designed to make daily life easier for elderly and disabled individuals. We aim to create safer living environments through smart sensors, remote monitoring systems and digital applications.",
      aboutButton: "About Us",
      servicesTag: "OUR SOLUTIONS",
      servicesTitle: "Smart Care Services",
      servicesText: "Technology-assisted solutions that make daily life easier.",
      services: [
        ["🏠", "Smart Home Systems", "Safer living spaces with motion and environmental sensors."],
        ["❤️", "Health Monitoring", "Monitoring basic health data with digital devices."],
        ["🆘", "Emergency Support", "Support systems that provide rapid emergency notifications."],
        ["📍", "Location Tracking", "Solutions that help track individuals' locations when needed."],
        ["💊", "Medication Reminders", "Applications that help keep track of medication schedules."],
        ["📱", "Remote Monitoring", "Digital tools that help families follow the care process."]
      ],
      teamTag: "OUR TEAM",
      teamTitle: "Our Care and Technology Team",
      teamText: "An example team introducing technology in care processes.",
      teamButton: "Meet Our Team",
      galleryTag: "OUR GALLERY",
      galleryTitle: "Smart Care Technology",
      galleryText: "Examples of smart living and assistive technologies.",
      galleryButton: "View Gallery",
      contactTag: "CONTACT US",
      contactTitle: "We Are Here for Your Questions",
      contactText: "You can contact us to learn more about our project and smart care solutions.",
      contactButton: "Contact Page",
      footer: "Healthy Life, Safe Future."
    }
  };

  const t = content[language];

  const links = ["/", "/about", "/services", "/team", "/gallery", "/articles", "/contact"];

  return (
    <main>
      <header className="header">
        <div className="container nav-container">
          <Link href="/" className="logo">
            <img
              src="/logo.png"
              alt="Akıllı Klinik Logo"
              width="180"
              height="100"
              style={{ objectFit: "contain" }}
            />
            <span>Akıllı Klinik</span>
          </Link>

          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>

          <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>
            {t.nav.map((item, index) => (
              <Link key={item} href={links[index]} onClick={() => setMenuOpen(false)}>
                {item}
              </Link>
            ))}
          </nav>

          <button className="language-btn" onClick={() => setLanguage(language === "TR" ? "EN" : "TR")}>
            {language === "TR" ? "EN" : "TR"}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="section-tag">{t.heroTag}</span>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroText}</p>
            <div className="hero-buttons">
              <Link href="/services" className="btn btn-primary">{t.primary}</Link>
              <Link href="/contact" className="btn btn-outline">{t.secondary}</Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-placeholder">
              <span>💙</span>
              <h3>Akıllı Bakım Teknolojileri</h3>
              <p>Güvenli ve destekleyici yaşam alanları</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div><strong>7/24</strong><span>{language === "TR" ? "Destek Yaklaşımı" : "Support Approach"}</span></div>
          <div><strong>{language === "TR" ? "Akıllı" : "Smart"}</strong><span>{language === "TR" ? "Bakım Teknolojileri" : "Care Technologies"}</span></div>
          <div><strong>{language === "TR" ? "Güvenli" : "Safe"}</strong><span>{language === "TR" ? "Yaşam Alanları" : "Living Spaces"}</span></div>
          <div><strong>{language === "TR" ? "Kolay" : "Easy"}</strong><span>{language === "TR" ? "Günlük Yaşam" : "Daily Living"}</span></div>
        </div>
      </section>

      <section className="about-section section-padding">
        <div className="container about-grid">
          <div className="about-image">
            <div className="about-image-placeholder">🏡</div>
          </div>
          <div className="about-content">
            <span className="section-tag">{t.aboutTag}</span>
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutText}</p>
            <Link href="/about" className="btn btn-primary">{t.aboutButton}</Link>
          </div>
        </div>
      </section>

      <section className="services-section section-padding" id="services">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">{t.servicesTag}</span>
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesText}</p>
          </div>
          <div className="services-grid">
            {t.services.map((service) => (
              <div className="service-card" key={service[1]}>
                <div className="service-icon">{service[0]}</div>
                <h3>{service[1]}</h3>
                <p>{service[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="doctors-section section-padding">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">{t.teamTag}</span>
            <h2>{t.teamTitle}</h2>
            <p>{t.teamText}</p>
            <Link href="/team" className="btn btn-primary">{t.teamButton}</Link>
          </div>
        </div>
      </section>

      <section className="gallery-preview section-padding">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">{t.galleryTag}</span>
            <h2>{t.galleryTitle}</h2>
            <p>{t.galleryText}</p>
            <Link href="/gallery" className="btn btn-primary">{t.galleryButton}</Link>
          </div>
        </div>
      </section>

      <section className="appointment-section section-padding">
        <div className="container section-heading">
          <span className="section-tag">{t.contactTag}</span>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <Link href="/contact" className="btn btn-primary">{t.contactButton}</Link>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <Link href="/" className="logo footer-logo">
              <img
                src="/logo.png"
                alt="Akıllı Klinik Logo"
                width="46"
                height="46"
                style={{ objectFit: "contain" }}
              />
              <span>Akıllı Klinik</span>
            </Link>
            <p>{t.footer}</p>
          </div>
          <div className="footer-bottom">
            © {new Date().getFullYear()} Akıllı Klinik
          </div>
        </div>
      </footer>
    </main>
  );
}
