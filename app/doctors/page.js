
"use client";

import Link from "next/link";
import { useState } from "react";

export default function DoctorsPage() {
  const [language, setLanguage] = useState("TR");
  const en = language === "EN";

  const doctors = [
    {
      name: "Dr. Ayşe Yılmaz",
      specialty: en ? "Cardiology Specialist" : "Kardiyoloji Uzmanı",
      description: en
        ? "Specialist in heart health and cardiovascular diseases."
        : "Kalp sağlığı ve kalp-damar hastalıkları alanında uzman.",
      icon: "❤️",
    },
    {
      name: "Dr. Mehmet Demir",
      specialty: en ? "Neurology Specialist" : "Nöroloji Uzmanı",
      description: en
        ? "Provides diagnosis and treatment for nervous system disorders."
        : "Sinir sistemi hastalıklarının tanı ve tedavisiyle ilgilenir.",
      icon: "🧠",
    },
    {
      name: "Dr. Elif Kaya",
      specialty: en ? "Pediatrics Specialist" : "Çocuk Sağlığı Uzmanı",
      description: en
        ? "Supports children's healthy growth and development."
        : "Çocukların sağlıklı büyüme ve gelişimini destekler.",
      icon: "🧸",
    },
    {
      name: "Dr. Burak Şahin",
      specialty: en ? "Orthopedics Specialist" : "Ortopedi Uzmanı",
      description: en
        ? "Specialist in bone, joint and muscle health."
        : "Kemik, eklem ve kas sağlığı alanında hizmet verir.",
      icon: "🦴",
    },
    {
      name: "Dr. Zeynep Aydın",
      specialty: en ? "Dermatology Specialist" : "Dermatoloji Uzmanı",
      description: en
        ? "Provides care for skin, hair and nail conditions."
        : "Cilt, saç ve tırnak hastalıklarıyla ilgilenir.",
      icon: "🩺",
    },
    {
      name: "Dr. Can Arslan",
      specialty: en ? "Internal Medicine Specialist" : "Dahiliye Uzmanı",
      description: en
        ? "Focuses on general health and internal diseases."
        : "Genel sağlık ve iç hastalıklar alanında hizmet verir.",
      icon: "➕",
    },
  ];

  return (
    <>
      <header className="site-header">
        <div className="container nav-container">
          <Link href="/" className="logo">✚ Akıllı Klinik</Link>

          <nav className="nav-links">
            <Link href="/">{en ? "Home" : "Ana Sayfa"}</Link>
            <Link href="/about">{en ? "About Us" : "Hakkımızda"}</Link>
            <Link href="/doctors">{en ? "Our Doctors" : "Doktorlarımız"}</Link>
            <Link href="/contact">{en ? "Contact" : "İletişim"}</Link>
          </nav>

          <div className="nav-actions">
            <button
              className="language-button"
              onClick={() => setLanguage(en ? "TR" : "EN")}
            >
              {en ? "TR" : "EN"}
            </button>
            <Link href="/contact" className="btn btn-primary">
              {en ? "Appointment" : "Randevu Al"}
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="section">
          <div className="container">
            <div className="section-heading">
              <span>{en ? "OUR MEDICAL TEAM" : "UZMAN KADROMUZ"}</span>
              <h1>
                {en
                  ? "Meet Our Experienced Doctors"
                  : "Deneyimli Doktorlarımızla Tanışın"}
              </h1>
              <p>
                {en
                  ? "Our expert team is here to provide reliable and quality healthcare."
                  : "Uzman ekibimiz, güvenilir ve kaliteli sağlık hizmeti sunmak için yanınızda."}
              </p>
            </div>

            <div className="grid-3">
              {doctors.map((doctor, index) => (
                <article className="card" key={index} style={{ padding: "30px", textAlign: "center" }}>
                  <div
                    style={{
                      width: "90px",
                      height: "90px",
                      borderRadius: "50%",
                      background: "var(--secondary)",
                      display: "grid",
                      placeItems: "center",
                      fontSize: "38px",
                      margin: "0 auto 20px",
                    }}
                  >
                    {doctor.icon}
                  </div>

                  <h2 style={{ fontSize: "21px", marginBottom: "8px" }}>
                    {doctor.name}
                  </h2>

                  <p style={{ color: "var(--primary)", fontWeight: "700", marginBottom: "12px" }}>
                    {doctor.specialty}
                  </p>

                  <p style={{ color: "var(--muted)", marginBottom: "22px" }}>
                    {doctor.description}
                  </p>

                  <Link href="/contact" className="btn btn-outline">
                    {en ? "Book an Appointment" : "Randevu Oluştur"}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-bottom">
            <p>© 2026 {en ? "Smart Clinic. All rights reserved." : "Akıllı Klinik. Tüm hakları saklıdır."}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
