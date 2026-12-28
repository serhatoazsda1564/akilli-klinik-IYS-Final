
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../components/LanguageProvider";
import { supabase } from "../lib/supabase";

export default function AboutPage() {
  const { language, setLanguage } = useLanguage();
  const en = language === "EN";

  const [pageContent, setPageContent] = useState(null);

  useEffect(() => {
    async function loadPageContent() {
      const { data, error } = await supabase
        .from("site_pages")
        .select("*")
        .eq("slug", "about")
        .eq("is_published", true)
        .maybeSingle();

      if (!error && data) {
        setPageContent(data);
      }
    }

    loadPageContent();
  }, []);

  const dynamicTitle = en
    ? pageContent?.title_en
    : pageContent?.title_tr;

  const dynamicContent = en
    ? pageContent?.content_en
    : pageContent?.content_tr;

  const paragraphs = dynamicContent
    ? dynamicContent.split(/\n\s*\n/).filter(Boolean)
    : [];

  const values = [
    {
      icon: "♡",
      title: en ? "Patient First" : "Önce İnsan",
      description: en
        ? "We place individual needs, comfort and safety at the heart of our approach."
        : "Bireylerin ihtiyaçlarını, konforunu ve güvenliğini yaklaşımımızın merkezine koyuyoruz.",
    },
    {
      icon: "✚",
      title: en ? "Smart Technology" : "Akıllı Teknoloji",
      description: en
        ? "We explore technology that can make daily care easier and more accessible."
        : "Günlük bakım süreçlerini kolaylaştırabilecek ve erişilebilir kılabilecek teknolojileri kullanmayı hedefliyoruz.",
    },
    {
      icon: "✓",
      title: en ? "Trust and Respect" : "Güven ve Saygı",
      description: en
        ? "We value transparent communication, privacy and respectful care."
        : "Şeffaf iletişime, mahremiyete ve saygılı bakım anlayışına önem veriyoruz.",
    },
  ];

  return (
    <main className="about-page">
      <header className="header">
        <div className="container nav-container">
          <Link href="/" className="logo">
            <span className="logo-icon">✚</span>
            Akıllı<span>Klinik</span>
          </Link>

          <nav className="nav-menu">
            <Link href="/">{en ? "Home" : "Ana Sayfa"}</Link>
            <Link href="/about">{en ? "About Us" : "Hakkımızda"}</Link>
            <Link href="/services">{en ? "Services" : "Hizmetler"}</Link>
            <Link href="/team">{en ? "Our Team" : "Ekibimiz"}</Link>
            <Link href="/gallery">{en ? "Gallery" : "Galeri"}</Link>
            <Link href="/articles">{en ? "Articles" : "Makaleler"}</Link>
            <Link href="/contact">{en ? "Contact" : "İletişim"}</Link>
          </nav>

          <div className="about-nav-actions">
            <button
              className="language-btn"
              onClick={() => setLanguage(en ? "TR" : "EN")}
              type="button"
            >
              {language} ⇄
            </button>

            <Link href="/contact" className="btn btn-primary">
              {en ? "Contact Us" : "Bize Ulaşın"}
            </Link>
          </div>
        </div>
      </header>

      <section className="about-hero">
        <div className="container about-hero-content">
          <span className="about-eyebrow">
            {en ? "GET TO KNOW US" : "BİZİ YAKINDAN TANIYIN"}
          </span>

          <h1>
            {en ? (
              <>
                A Smarter Approach to
                <span> Care and Well-being</span>
              </>
            ) : (
              <>
                Bakımda ve Yaşamda
                <span> Daha Akıllı Bir Yaklaşım</span>
              </>
            )}
          </h1>

          <p>
            {en
              ? "We bring together technology, care and human values to support a safer and more independent life."
              : "Daha güvenli ve bağımsız bir yaşamı desteklemek için teknolojiyi, bakımı ve insani değerleri bir araya getiriyoruz."}
          </p>
        </div>
      </section>

      <section className="about-intro-section">
        <div className="container about-intro-grid">
          <div className="about-intro-image">
            <img
              src={
                pageContent?.image_url ||
                "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200"
              }
              alt={en ? "Healthcare professionals" : "Sağlık ve bakım hizmetleri"}
            />

            <div className="about-image-label">
              <span>✚</span>
              <div>
                <strong>{en ? "Smart Care" : "Akıllı Bakım"}</strong>
                <small>
                  {en ? "Technology and humanity" : "Teknoloji ve insan odaklılık"}
                </small>
              </div>
            </div>
          </div>

          <div className="about-intro-content">
            <span className="about-eyebrow">
              {en ? "ABOUT US" : "HAKKIMIZDA"}
            </span>

            <h2>
              {dynamicTitle ||
                (en
                  ? "Care That Makes Life Easier"
                  : "Hayatı Kolaylaştıran Bakım Anlayışı")}
            </h2>

            {paragraphs.length > 0 ? (
              paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            ) : (
              <>
                <p>
                  {en
                    ? "Akıllı Klinik is a technology-focused care concept designed to support older adults and individuals with disabilities in their daily lives."
                    : "Akıllı Klinik, yaşlı ve engelli bireylerin günlük yaşamlarını desteklemek amacıyla tasarlanmış teknoloji odaklı bir bakım projesidir."}
                </p>

                <p>
                  {en
                    ? "Our approach focuses on making care processes easier to follow through smart solutions, accessible information and a human-centered perspective."
                    : "Yaklaşımımız; akıllı çözümler, erişilebilir bilgilendirme ve insan odaklı bir bakış açısıyla bakım süreçlerini daha kolay takip edilebilir hale getirmeye odaklanır."}
                </p>
              </>
            )}

            <ul className="about-feature-list">
              <li>
                <span>✓</span>
                {en ? "Support for independent living" : "Bağımsız yaşamı destekleyen çözümler"}
              </li>
              <li>
                <span>✓</span>
                {en ? "Technology-assisted care approach" : "Teknoloji destekli bakım yaklaşımı"}
              </li>
              <li>
                <span>✓</span>
                {en ? "Accessible and understandable information" : "Erişilebilir ve anlaşılır bilgilendirme"}
              </li>
            </ul>

            <Link href="/services" className="btn btn-primary">
              {en ? "Explore Our Services" : "Hizmetlerimizi Keşfedin"} →
            </Link>
          </div>
        </div>
      </section>

      <section className="about-mission-section">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-eyebrow">
              {en ? "OUR PURPOSE" : "AMACIMIZ"}
            </span>
            <h2>
              {en ? "Our Mission and Vision" : "Misyonumuz ve Vizyonumuz"}
            </h2>
            <p>
              {en
                ? "We believe technology can contribute to a more accessible and supportive care experience."
                : "Teknolojinin daha erişilebilir ve destekleyici bir bakım deneyimine katkı sağlayabileceğine inanıyoruz."}
            </p>
          </div>

          <div className="about-mission-grid">
            <article className="about-mission-card">
              <div className="about-mission-icon">◎</div>
              <h3>{en ? "Our Mission" : "Misyonumuz"}</h3>
              <p>
                {en
                  ? "To develop practical, understandable and technology-supported solutions that help older adults and individuals with disabilities in their daily lives."
                  : "Yaşlı ve engelli bireylerin günlük yaşamlarını destekleyen pratik, anlaşılır ve teknoloji destekli çözümler geliştirmek."}
              </p>
            </article>

            <article className="about-mission-card">
              <div className="about-mission-icon">⌖</div>
              <h3>{en ? "Our Vision" : "Vizyonumuz"}</h3>
              <p>
                {en
                  ? "To contribute to a future where care technologies make independent living more accessible, safe and comfortable."
                  : "Bakım teknolojilerinin bağımsız yaşamı daha erişilebilir, güvenli ve konforlu hale getirdiği bir geleceğe katkı sağlamak."}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-values-section">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-eyebrow">
              {en ? "OUR VALUES" : "DEĞERLERİMİZ"}
            </span>
            <h2>
              {en ? "What Guides Us?" : "Bize Yol Gösteren Değerler"}
            </h2>
            <p>
              {en
                ? "The principles behind every solution we develop."
                : "Geliştirdiğimiz her çözümün temelinde yer alan ilkeler."}
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((item) => (
              <article className="about-value-card" key={item.title}>
                <div className="about-value-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta-section">
        <div className="container about-cta-content">
          <div>
            <span className="about-eyebrow">
              {en ? "LET'S CONNECT" : "BİZİMLE İLETİŞİME GEÇİN"}
            </span>
            <h2>
              {en
                ? "Discover a Smarter Care Approach"
                : "Daha Akıllı Bir Bakım Yaklaşımını Keşfedin"}
            </h2>
            <p>
              {en
                ? "Explore our project and learn more about the solutions we present."
                : "Projemizi keşfedin ve sunduğumuz çözümler hakkında daha fazla bilgi edinin."}
            </p>
          </div>

          <Link href="/contact" className="btn about-cta-button">
            {en ? "Contact Us" : "İletişime Geçin"} →
          </Link>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-bottom">
            © 2026 Akıllı Klinik.{" "}
            {en ? "All rights reserved." : "Tüm hakları saklıdır."}
          </div>
        </div>
      </footer>
    </main>
  );
}
