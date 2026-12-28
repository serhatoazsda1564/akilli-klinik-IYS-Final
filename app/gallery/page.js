
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "../components/LanguageProvider";
import { supabase } from "../lib/supabase";

export default function GalleryPage() {
  const { language, setLanguage } = useLanguage();
  const tr = language === "TR";

  const [photos, setPhotos] = useState([]);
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
    async function loadPhotos() {
      const { data, error } = await supabase
        .from("gallery_items")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Galeri yükleme hatası:", error);
        setError(
          tr
            ? "Galeri görselleri yüklenirken bir sorun oluştu."
            : "There was a problem loading gallery images."
        );
      } else {
        setPhotos(data || []);
      }

      setLoading(false);
    }

    loadPhotos();
  }, [tr]);

  return (
    <main className="gallery-page">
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
                className={index === 4 ? "active" : ""}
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

      <section className="gallery-hero">
        <div className="container">
          <span className="section-tag">
            {tr ? "GÖRSEL GALERİ" : "PHOTO GALLERY"}
          </span>

          <h1>
            {tr ? "Akıllı Bakım Galerisi" : "Smart Care Gallery"}
          </h1>

          <p>
            {tr
              ? "Yaşlı ve engelli bireylerin yaşamını kolaylaştıran teknolojilerden örnekleri keşfedin."
              : "Explore examples of technologies that make life easier for elderly and disabled individuals."}
          </p>
        </div>
      </section>

      <section className="gallery-section section-padding">
        <div className="container">
          <div className="gallery-intro">
            <span className="section-tag">
              {tr ? "GALERİMİZ" : "OUR GALLERY"}
            </span>

            <h2>
              {tr ? "Teknoloji ve Bakım Bir Arada" : "Technology and Care Together"}
            </h2>

            <p>
              {tr
                ? "Akıllı bakım sistemleri ve dijital sağlık teknolojilerine yakından bakın."
                : "Take a closer look at smart care systems and digital health technologies."}
            </p>
          </div>

          {loading ? (
            <p className="articles-status">
              {tr ? "Görseller yükleniyor..." : "Loading images..."}
            </p>
          ) : error ? (
            <p className="articles-status">{error}</p>
          ) : photos.length === 0 ? (
            <p className="articles-status">
              {tr
                ? "Henüz yayımlanmış galeri görseli bulunmuyor."
                : "There are no published gallery images yet."}
            </p>
          ) : (
            <div className="gallery-grid">
              {photos.map((photo, index) => (
                <article className="gallery-card" key={photo.id}>
                  <div className="gallery-image-wrapper">
                    <img
                      src={photo.image_url}
                      alt={
                        (tr ? photo.title_tr : photo.title_en) ||
                        photo.title_tr ||
                        "Akıllı Klinik galeri görseli"
                      }
                      loading={index > 2 ? "lazy" : "eager"}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    <span className="gallery-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="gallery-card-content">
                    <h2>
                      {(tr ? photo.title_tr : photo.title_en) ||
                        photo.title_tr}
                    </h2>

                    <p>
                      {(tr
                        ? photo.description_tr
                        : photo.description_en) ||
                        photo.description_tr ||
                        ""}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="gallery-video-section">
        <div className="container">
          <div className="gallery-intro">
            <span className="section-tag">
              {tr ? "TANITIM VİDEOSU" : "INTRODUCTION VIDEO"}
            </span>

            <h2>
              {tr
                ? "Akıllı Bakım Sistemlerini Tanıyın"
                : "Discover Smart Care Systems"}
            </h2>

            <p>
              {tr
                ? "Akıllı Klinik projesinin tanıtım videosunu izleyin."
                : "Watch the introduction video of the Smart Clinic project."}
            </p>
          </div>

          <div className="gallery-video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/ScMzIvxBSi4"
              title="Akıllı Klinik Tanıtım Videosu"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <p className="gallery-video-note">
            {tr
              ? "Not: Video bağlantısı şu anda örnek olarak eklenmiştir. Kendi tanıtım videonuzla değiştirebilirsiniz."
              : "Note: This is currently a sample video link. You can replace it with your own introduction video."}
          </p>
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
