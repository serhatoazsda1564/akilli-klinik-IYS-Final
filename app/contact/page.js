
"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "../components/LanguageProvider";
import { supabase } from "../lib/supabase";

export default function ContactPage() {
  const { language, setLanguage } = useLanguage();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const tr = language === "TR";

  const links = [
    "/",
    "/about",
    "/services",
    "/team",
    "/gallery",
    "/articles",
    "/contact"
  ];

  const navItems = tr
    ? ["Ana Sayfa", "Hakkımızda", "Hizmetler", "Ekibimiz", "Galeri", "Makaleler", "İletişim"]
    : ["Home", "About", "Services", "Our Team", "Gallery", "Articles", "Contact"];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitted(false);
    setErrorMessage("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMessage(
        tr
          ? "Lütfen zorunlu alanları doldurun."
          : "Please fill in the required fields."
      );
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from("contact_messages")
        .insert([
          {
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim() || null,
            subject: form.subject.trim() || "Genel İletişim",
            message: form.message.trim()
          }
        ]);

      if (error) {
        console.error("Mesaj gönderme hatası:", error);
        throw error;
      }

      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      setErrorMessage(
        tr
          ? "Mesajınız gönderilemedi. Lütfen tekrar deneyin."
          : "Your message could not be sent. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">
      <header className="header contact-header">
        <div className="container nav-container">
          <Link href="/" className="logo">
            <span className="logo-icon">✚</span>
            <span>Akıllı Klinik</span>
          </Link>

          <nav className="nav-menu">
            {navItems.map((item, index) => (
              <Link
                key={item}
                href={links[index]}
                className={index === 6 ? "active-nav" : ""}
              >
                {item}
              </Link>
            ))}
          </nav>

          <button
            className="language-btn"
            onClick={() => setLanguage(tr ? "EN" : "TR")}
          >
            {tr ? "EN" : "TR"}
          </button>
        </div>
      </header>

      <section className="contact-hero">
        <div className="contact-hero-decoration decoration-one"></div>
        <div className="contact-hero-decoration decoration-two"></div>

        <div className="contact-hero-content">
          <div className="contact-hero-label">
            <span></span>
            {tr ? "BİZE ULAŞIN" : "GET IN TOUCH"}
          </div>

          <h1>{tr ? "İletişim" : "Contact Us"}</h1>

          <p>
            {tr
              ? "Sorularınız, önerileriniz ve akıllı bakım teknolojileri hakkında bizimle iletişime geçebilirsiniz."
              : "You can contact us with your questions, suggestions and inquiries about smart care technologies."}
          </p>

          <div className="contact-hero-features">
            <div>
              <span>✉</span>
              {tr ? "Bize Yazın" : "Write to Us"}
            </div>
            <div>
              <span>☎</span>
              {tr ? "Bizimle Görüşün" : "Talk to Us"}
            </div>
            <div>
              <span>⌖</span>
              {tr ? "Konumumuzu Bulun" : "Find Our Location"}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>
              {tr ? "İletişim Bilgileri" : "Contact Information"}
            </h2>

            <div className="contact-info-item">
              <span>📍</span>
              <div>
                <h3>{tr ? "Adres" : "Address"}</h3>
                <p>Antalya, Türkiye</p>
              </div>
            </div>

            <div className="contact-info-item">
              <span>📞</span>
              <div>
                <h3>{tr ? "Telefon" : "Phone"}</h3>
                <p>+90 242 000 00 00</p>
              </div>
            </div>

            <div className="contact-info-item">
              <span>✉️</span>
              <div>
                <h3>{tr ? "E-posta" : "Email"}</h3>
                <p>info@akilliklinik.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <span>🕒</span>
              <div>
                <h3>{tr ? "Çalışma Saatleri" : "Working Hours"}</h3>
                <p>
                  {tr
                    ? "Hafta içi: 09.00 - 18.00"
                    : "Weekdays: 09:00 - 18:00"}
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h2>
              {tr ? "Bize Mesaj Gönderin" : "Send Us a Message"}
            </h2>

            {submitted && (
              <div className="contact-success">
                {tr
                  ? "Mesajınız başarıyla kaydedildi. Teşekkür ederiz!"
                  : "Your message has been saved successfully. Thank you!"}
              </div>
            )}

            {errorMessage && (
              <div className="contact-success" role="alert">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <label>{tr ? "Ad Soyad *" : "Full Name *"}</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder={tr ? "Adınız ve soyadınız" : "Your full name"}
              />

              <label>E-posta *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="ornek@email.com"
              />

              <label>{tr ? "Telefon" : "Phone"}</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+90"
              />

              <label>{tr ? "Konu" : "Subject"}</label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder={tr ? "Mesaj konusu" : "Message subject"}
              />

              <label>{tr ? "Mesajınız *" : "Your Message *"}</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder={tr ? "Mesajınızı yazın..." : "Write your message..."}
              />

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading
                  ? tr ? "Gönderiliyor..." : "Sending..."
                  : tr ? "Mesajı Gönder" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-map-section">
        <div className="container">
          <div className="contact-map-heading">
            <span>{tr ? "KONUMUMUZ" : "OUR LOCATION"}</span>

            <h2>
              {tr ? "Bizi Haritada Bulun" : "Find Us on the Map"}
            </h2>

            <p>
              {tr
                ? "Akıllı Klinik projemizin konumunu harita üzerinden inceleyebilirsiniz."
                : "You can explore the location of our Smart Clinic project on the map."}
            </p>
          </div>
        </div>

        <div className="contact-map">
          <iframe
            title="Akıllı Klinik Konum Haritası"
            src="https://maps.google.com/maps?q=Antalya%20Turkey&t=&z=12&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            allowFullScreen
          />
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
            © 2026 Akıllı Klinik
          </div>
        </div>
      </footer>
    </main>
  );
}
