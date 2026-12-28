
"use client";

import Link from "next/link";
import { useState } from "react";

export default function NotFound() {
  const [english, setEnglish] = useState(false);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
        background: "var(--surface)",
      }}
    >
      <div>
        <h1 style={{ fontSize: "100px", color: "var(--primary)" }}>
          404
        </h1>

        <h2>
          {english ? "Page Not Found" : "Sayfa Bulunamadı"}
        </h2>

        <p style={{ margin: "20px 0", color: "var(--muted)" }}>
          {english
            ? "The page you are looking for could not be found."
            : "Aradığınız sayfa bulunamadı."}
        </p>

        <Link href="/" className="btn btn-primary">
          {english ? "Back to Home" : "Ana Sayfaya Dön"}
        </Link>

        <div style={{ marginTop: "20px" }}>
          <button
            className="btn btn-outline"
            onClick={() => setEnglish(!english)}
          >
            {english ? "Türkçe" : "English"}
          </button>
        </div>
      </div>
    </main>
  );
}
