
"use client";

import Link from "next/link";
import { useLanguage } from "../components/LanguageProvider";

export default function TeamPage() {
  const { language, setLanguage } = useLanguage();
  const tr = language === "TR";

  const team = [
    {
      name: "Ayşe Yılmaz",
      role: {
        TR: "Bakım Koordinatörü",
        EN: "Care Coordinator",
      },
      image:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=700",
      description: {
        TR: "Bakım süreçlerinin planlanması, ihtiyaçların belirlenmesi ve bakım hizmetlerinin koordinasyonuyla ilgilenen örnek ekip üyesi.",
        EN: "An example team member responsible for planning care processes, identifying needs and coordinating care services.",
      },
    },
    {
      name: "Mehmet Demir",
      role: {
        TR: "Sağlık Teknolojileri Uzmanı",
        EN: "Health Technology Specialist",
      },
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700",
      description: {
        TR: "Akıllı sağlık cihazları, sensör sistemleri ve dijital takip teknolojileri hakkında bilgi sunan örnek ekip üyesi.",
        EN: "An example team member introducing smart health devices, sensor systems and digital monitoring technologies.",
      },
    },
    {
      name: "Elif Kaya",
      role: {
        TR: "Hasta ve Yakınları Destek Sorumlusu",
        EN: "Patient and Family Support Specialist",
      },
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700",
      description: {
        TR: "Yaşlı ve engelli bireyler ile yakınlarının bakım teknolojilerini tanımasına ve kullanmasına yardımcı olan örnek ekip üyesi.",
        EN: "An example team member helping elderly and disabled individuals and their families understand and use care technologies.",
      },
    },
  ];

  return (
    <main className="team-page">
      <header className="header">
        <div className="container nav-container">
          <Link href="/" className="logo">
            <span className="logo-icon">✚</span>
            <span>Akıllı Klinik</span>
          </Link>

          <nav className="nav-menu">
            {(tr
              ? ["Ana Sayfa", "Hakkımızda", "Hizmetler", "Ekibimiz", "Galeri", "Makaleler", "İletişim"]
              : ["Home", "About", "Services", "Our Team", "Gallery", "Articles", "Contact"]
            ).map((item, index) => (
              <Link
                key={item}
                href={["/", "/about", "/services", "/team", "/gallery", "/articles", "/contact"][index]}
                className={index === 3 ? "active" : ""}
              >
                {item}
              </Link>
            ))}
          </nav>

          <button
            className="language-btn"
            onClick={() => setLanguage(tr ? "EN" : "TR")}
          >
            {language} ⇄
          </button>
        </div>
      </header>

      <section className="team-hero">
        <div className="container">
          <span className="section-tag">
            {tr ? "BİZİ TANIYIN" : "GET TO KNOW US"}
          </span>

          <h1>
            {tr ? "Bakım ve Teknoloji Ekibimiz" : "Our Care and Technology Team"}
          </h1>

          <p>
            {tr
              ? "Teknoloji destekli bakım çözümlerini tanıtan örnek proje ekibimizle tanışın."
              : "Meet our sample project team introducing technology-assisted care solutions."}
          </p>
        </div>
      </section>

      <section className="team-section section-padding">
        <div className="container">
          <div className="team-intro">
            <span className="section-tag">
              {tr ? "EKİBİMİZ" : "OUR TEAM"}
            </span>

            <h2>
              {tr
                ? "Birlikte Daha Güçlü Bir Yaşam"
                : "Building a Better Life Together"}
            </h2>

            <p>
              {tr
                ? "Farklı uzmanlık alanlarını bir araya getiren örnek ekibimiz, akıllı bakım teknolojilerini tanıtmayı ve kullanıcıların hayatını kolaylaştırmayı amaçlıyor."
                : "Our sample team brings together different areas of expertise to introduce smart care technologies and make everyday life easier."}
            </p>
          </div>

          <div className="team-grid">
            {team.map((member, index) => (
              <article className="team-card" key={member.name}>
                <div className="team-image-wrapper">
                  <img src={member.image} alt={member.name} />
                  <span className="team-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="team-card-content">
                  <span className="team-role">
                    {member.role[language]}
                  </span>

                  <h2>{member.name}</h2>

                  <p>{member.description[language]}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="team-disclaimer">
            {tr
              ? "Not: Bu sayfadaki ekip üyeleri proje sunumu amacıyla oluşturulmuş örnek profillerdir."
              : "Note: The team members on this page are sample profiles created for project presentation purposes."}
          </p>
        </div>
      </section>

      <section className="team-cta">
        <div className="container">
          <h2>
            {tr
              ? "Akıllı bakım çözümlerimizi keşfedin"
              : "Discover our smart care solutions"}
          </h2>

          <p>
            {tr
              ? "Projemiz ve sunduğumuz teknolojiler hakkında daha fazla bilgi alın."
              : "Learn more about our project and the technologies we introduce."}
          </p>

          <Link href="/contact" className="btn btn-primary">
            {tr ? "Bize Ulaşın" : "Contact Us"} →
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
              {tr
                ? "Sağlıklı Yaşam, Güvenli Gelecek."
                : "Healthy Life, Safe Future."}
            </p>
          </div>

          <div className="footer-bottom">
            © 2026 Akıllı Klinik.{" "}
            {tr ? "Tüm hakları saklıdır." : "All rights reserved."}
          </div>
        </div>
      </footer>
    </main>
  );
}
