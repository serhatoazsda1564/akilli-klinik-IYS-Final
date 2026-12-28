
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "../../components/LanguageProvider";
import { supabase } from "../../lib/supabase";

export default function ArticleDetailPage() {
  const { id } = useParams();
  const { language, setLanguage } = useLanguage();
  const tr = language === "TR";

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadArticle() {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("id", id)
        .eq("is_published", true)
        .single();

      if (error) {
        console.error("Makale yükleme hatası:", error);
        setError(true);
      } else {
        setArticle(data);
      }

      setLoading(false);
    }

    if (id) {
      loadArticle();
    }
  }, [id]);

  const title = tr ? article?.title_tr : article?.title_en;
  const content = tr
    ? article?.content_tr || article?.excerpt_tr
    : article?.content_en || article?.excerpt_en;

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
                href={[
                  "/",
                  "/about",
                  "/services",
                  "/team",
                  "/gallery",
                  "/articles",
                  "/contact",
                ][index]}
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
            {tr ? "MAKALE DETAYI" : "ARTICLE DETAILS"}
          </span>

          <h1>
            {loading
              ? tr
                ? "Makale yükleniyor..."
                : "Loading article..."
              : error || !article
                ? tr
                  ? "Makale bulunamadı"
                  : "Article not found"
                : title}
          </h1>

          <p>
            {tr
              ? "Akıllı Klinik bilgi ve içerik platformu."
              : "Smart Clinic information and content platform."}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          {loading ? (
            <p className="articles-status">
              {tr ? "İçerik yükleniyor..." : "Loading content..."}
            </p>
          ) : error || !article ? (
            <div className="articles-status">
              <p>
                {tr
                  ? "Bu makale bulunamadı veya yayından kaldırılmış."
                  : "This article could not be found or is no longer published."}
              </p>

              <Link href="/articles" className="articles-cta-button">
                {tr ? "Makalelere Dön" : "Back to Articles"}
              </Link>
            </div>
          ) : (
            <article
              style={{
                maxWidth: "900px",
                margin: "0 auto",
                background: "#ffffff",
                padding: "30px",
                borderRadius: "18px",
                boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
              }}
            >
              {article.image_url && (
                <img
                  src={article.image_url}
                  alt={title || "Akıllı Klinik makalesi"}
                  style={{
                    width: "100%",
                    maxHeight: "430px",
                    objectFit: "cover",
                    borderRadius: "14px",
                    marginBottom: "25px",
                  }}
                />
              )}

              <span className="article-category">
                {(tr ? article.category_tr : article.category_en) || ""}
              </span>

              <h2 style={{ margin: "15px 0", fontSize: "30px" }}>
                {title}
              </h2>

              <p
                style={{
                  fontSize: "17px",
                  lineHeight: "1.9",
                  color: "#52616b",
                  whiteSpace: "pre-line",
                }}
              >
                {content}
              </p>

              {article.tags?.length > 0 && (
                <div className="article-tags" style={{ marginTop: "25px" }}>
                  {article.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
              )}

              <div style={{ marginTop: "35px" }}>
                <Link href="/articles" className="articles-cta-button">
                  ← {tr ? "Tüm Makalelere Dön" : "Back to All Articles"}
                </Link>
              </div>
            </article>
          )}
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
