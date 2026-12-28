
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "../components/LanguageProvider";
import { supabase } from "../lib/supabase";

export default function ArticlesPage() {
  const { language, setLanguage } = useLanguage();
  const tr = language === "TR";

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const links = [
    "/",
    "/about",
    "/services",
    "/team",
    "/gallery",
    "/articles",
    "/contact",
  ];

  useEffect(() => {
    async function loadArticles() {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (error) {
        setError("Makaleler yüklenirken bir sorun oluştu.");
      } else {
        setArticles(data || []);
      }

      setLoading(false);
    }

    loadArticles();
  }, []);

  return (
    <main className="articles-page">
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
                href={links[index]}
                className={index === 5 ? "active" : ""}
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

      <section className="articles-hero">
        <div className="container">
          <span className="section-tag">
            {tr ? "BİLGİ VE YAZILAR" : "KNOWLEDGE AND ARTICLES"}
          </span>

          <h1>
            {tr ? "Akıllı Bakım Makaleleri" : "Smart Care Articles"}
          </h1>

          <p>
            {tr
              ? "Yaşlı ve engelli bakımında teknoloji kullanımına ilişkin bilgilendirici yazıları keşfedin."
              : "Discover informative articles about the use of technology in elderly and disabled care."}
          </p>
        </div>
      </section>

      <section className="articles-section section-padding">
        <div className="container">
          <div className="articles-heading">
            <span className="section-tag">
              {tr ? "MAKALELERİMİZ" : "OUR ARTICLES"}
            </span>

            <h2>
              {tr ? "Teknolojiyle Daha İyi Bir Yaşam" : "A Better Life with Technology"}
            </h2>

            <p>
              {tr
                ? "Bakım, erişilebilirlik ve sağlık teknolojileri hakkında faydalı bilgiler."
                : "Useful information about care, accessibility and health technologies."}
            </p>
          </div>

          {loading ? (
            <p className="articles-status">
              {tr ? "Makaleler yükleniyor..." : "Loading articles..."}
            </p>
          ) : error ? (
            <p className="articles-status">{error}</p>
          ) : articles.length === 0 ? (
            <p className="articles-status">
              {tr
                ? "Henüz yayımlanmış makale bulunmuyor."
                : "There are no published articles yet."}
            </p>
          ) : (
            <div className="articles-grid">
              {articles.map((article, index) => (
                <article className="article-card" key={article.id}>
                    {article.image_url && (
  <div
    style={{
      width: "100%",
      height: "220px",
      marginBottom: "20px",
      overflow: "hidden",
      borderRadius: "14px",
      backgroundColor: "#edf4f5",
    }}
  >
    <img
      src={article.image_url}
      alt={tr ? article.title_tr : article.title_en}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
      }}
      onError={(e) => {
        e.currentTarget.parentElement.innerHTML =
          "Görsel yüklenemedi. Bağlantı kontrol edilmeli.";
      }}
    />
  </div>
)}
                  <div className="article-card-top">
                    <div className="article-icon">✚</div>
                    <span className="article-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="article-category">
                    {(tr ? article.category_tr : article.category_en) ||
                      (tr ? "Genel" : "General")}
                  </span>

                  <h2>
                    {(tr ? article.title_tr : article.title_en) ||
                      article.title_tr}
                  </h2>

                  <p className="article-description">
                    {(tr ? article.excerpt_tr : article.excerpt_en) ||
                      article.excerpt_tr ||
                      ""}
                  </p>

                  <div className="article-tags">
                    {(article.tags || []).map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>

                  <div className="article-card-footer">
                    <Link
  href={`/articles/${article.id}`}
  className="articles-cta-button"
>
  {tr ? "Makaleyi Oku →" : "Read Article →"}
</Link>
                    <span>
                      <span>◷</span>{" "}
                      4 {tr ? "dk okuma" : "min read"}
                    </span>

                    <span className="article-footer-label">
                      {tr ? "Bilgilendirici içerik" : "Informative content"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="articles-cta">
        <div className="container">
          <div>
            <span className="section-tag">
              {tr ? "BİZİMLE İLETİŞİME GEÇİN" : "GET IN TOUCH"}
            </span>

            <h2>
              {tr
                ? "Akıllı bakım çözümleri hakkında daha fazla bilgi alın."
                : "Learn more about smart care solutions."}
            </h2>

            <p>
              {tr
                ? "Projemiz ve sunduğumuz çözümler hakkında bizimle iletişime geçebilirsiniz."
                : "You can contact us to learn more about our project and solutions."}
            </p>
          </div>

          <Link href="/contact" className="articles-cta-button">
            {tr ? "İletişime Geç" : "Contact Us"} →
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
