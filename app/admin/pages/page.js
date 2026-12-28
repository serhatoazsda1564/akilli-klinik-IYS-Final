
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

const emptyForm = {
  slug: "",
  title_tr: "",
  title_en: "",
  content_tr: "",
  content_en: "",
  image_url: "",
  is_published: true,
};

/* FORM TASARIMLARI */

const sectionStyle = {
  background: "#ffffff",
  border: "1px solid #e3eaf0",
  borderRadius: "14px",
  padding: "24px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  minWidth: 0,
  boxShadow: "0 3px 12px rgba(25, 50, 70, 0.04)",
};

const headingStyle = {
  display: "flex",
  alignItems: "center",
  gap: "13px",
  paddingBottom: "16px",
  borderBottom: "1px solid #edf1f4",
};

const numberStyle = {
  width: "38px",
  height: "38px",
  minWidth: "38px",
  borderRadius: "10px",
  background: "#e6f4f5",
  color: "#087f8c",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "700",
  fontSize: "14px",
};

const titleStyle = {
  margin: "0 0 5px",
  color: "#263b4a",
  fontSize: "18px",
  fontWeight: "700",
};

const descriptionStyle = {
  margin: 0,
  color: "#82909c",
  fontSize: "13px",
  lineHeight: "1.5",
};

const labelStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "9px",
  color: "#34495a",
  fontSize: "14px",
  fontWeight: "600",
  width: "100%",
};

const inputStyle = {
  width: "100%",
  minWidth: 0,
  height: "46px",
  boxSizing: "border-box",
  border: "1px solid #dce4ea",
  borderRadius: "8px",
  padding: "0 13px",
  background: "#ffffff",
  color: "#263b4a",
  fontSize: "14px",
  outline: "none",
};

const textareaStyle = {
  width: "100%",
  minWidth: 0,
  minHeight: "170px",
  boxSizing: "border-box",
  resize: "vertical",
  border: "1px solid #dce4ea",
  borderRadius: "8px",
  padding: "13px",
  background: "#ffffff",
  color: "#263b4a",
  fontSize: "14px",
  lineHeight: "1.7",
  outline: "none",
  fontFamily: "inherit",
};

const helpStyle = {
  color: "#8996a1",
  fontSize: "12px",
  fontWeight: "400",
  lineHeight: "1.5",
};

const primaryButtonStyle = {
  border: "none",
  borderRadius: "8px",
  padding: "13px 22px",
  background: "#087f8c",
  color: "#ffffff",
  fontSize: "14px",
  fontWeight: "600",
  cursor: "pointer",
};

const secondaryButtonStyle = {
  border: "1px solid #dce4ea",
  borderRadius: "8px",
  padding: "13px 20px",
  background: "#ffffff",
  color: "#536575",
  fontSize: "14px",
  fontWeight: "600",
  cursor: "pointer",
};

export default function AdminPagesPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pages, setPages] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    async function checkAdmin() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/admin/login");
        return;
      }

      const { data: role } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .maybeSingle();

      if (role?.role !== "admin") {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      await loadPages();
      setLoading(false);
    }

    checkAdmin();
  }, [router]);

  async function loadPages() {
    const { data, error } = await supabase
      .from("site_pages")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      setNotice("Sayfalar yüklenemedi: " + error.message);
      return;
    }

    setPages(data || []);
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function startEdit(page) {
    setEditingId(page.id);

    setForm({
      slug: page.slug || "",
      title_tr: page.title_tr || "",
      title_en: page.title_en || "",
      content_tr: page.content_tr || "",
      content_en: page.content_en || "",
      image_url: page.image_url || "",
      is_published: page.is_published,
    });

    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setNotice("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setNotice("");

    const payload = {
      ...form,
      slug: form.slug.trim().toLowerCase(),
      updated_at: new Date().toISOString(),
    };

    let result;

    if (editingId) {
      result = await supabase
        .from("site_pages")
        .update(payload)
        .eq("id", editingId);
    } else {
      result = await supabase
        .from("site_pages")
        .insert([payload]);
    }

    if (result.error) {
      setNotice("İşlem başarısız: " + result.error.message);
    } else {
      setNotice(
        editingId
          ? "Sayfa başarıyla güncellendi."
          : "Yeni sayfa başarıyla eklendi."
      );

      setForm(emptyForm);
      setEditingId(null);

      await loadPages();
    }

    setSaving(false);
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Bu sayfayı silmek istediğinize emin misiniz?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("site_pages")
      .delete()
      .eq("id", id);

    if (error) {
      setNotice("Silme işlemi başarısız: " + error.message);
    } else {
      setNotice("Sayfa silindi.");

      if (editingId === id) {
        setForm(emptyForm);
        setEditingId(null);
      }

      await loadPages();
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (loading) {
    return (
      <div className="admin-loading">
        Sayfa yönetimi yükleniyor...
      </div>
    );
  }

  return (
    <main className="admin-dashboard">

      {/* SOL MENÜ */}

      <aside className="admin-sidebar">
        <h2>✚ Akıllı Klinik</h2>
        <p>Yönetim Paneli</p>

        <nav>
          <Link href="/admin">Genel Bakış</Link>
          <Link href="/admin/pages">Sayfalar</Link>
          <Link href="/admin/articles">Makaleler</Link>
          <Link href="/admin/gallery">Galeri</Link>
          <Link href="/admin/messages">Mesajlar</Link>
        </nav>

        <button onClick={handleLogout}>
          Güvenli Çıkış
        </button>
      </aside>

      {/* ANA ALAN */}

      <section className="admin-main">

        <header className="admin-topbar">
          <div>
            <h1>Sayfa Yönetimi</h1>
            <p>Türkçe ve İngilizce sayfa içeriklerini yönetin.</p>
          </div>

          <Link href="/" target="_blank">
            Siteyi Görüntüle ↗
          </Link>
        </header>

        <div className="admin-welcome">
          <h2>
            {editingId ? "Sayfayı Düzenle" : "Yeni Sayfa Ekle"}
          </h2>
          <p>
            Sayfanın Türkçe ve İngilizce içeriklerini ayrı ayrı girebilirsiniz.
          </p>
        </div>

        {notice && (
          <div className="admin-welcome">
            <p>{notice}</p>
          </div>
        )}

        {/* SAYFA FORMU */}

        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            maxWidth: "1100px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
            gap: "22px",
            margin: "25px 0 35px",
            alignItems: "stretch",
          }}
        >

          {/* 01 SAYFA BİLGİLERİ */}

          <section style={sectionStyle}>
            <div style={headingStyle}>
              <span style={numberStyle}>01</span>

              <div>
                <h3 style={titleStyle}>Sayfa Bilgileri</h3>
                <p style={descriptionStyle}>
                  Oluşturacağınız sayfanın adresini belirleyin.
                </p>
              </div>
            </div>

            <label style={labelStyle}>
              Sayfa adresi (slug)

              <input
                style={inputStyle}
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="Örnek: about"
                required
              />

              <small style={helpStyle}>
                Sayfanın web adresinde kullanılacak kısa isimdir.
              </small>
            </label>
          </section>

          {/* 02 TÜRKÇE İÇERİK */}

          <section style={sectionStyle}>
            <div style={headingStyle}>
              <span style={numberStyle}>02</span>

              <div>
                <h3 style={titleStyle}>Türkçe İçerik</h3>
                <p style={descriptionStyle}>
                  Web sitesinin Türkçe bölümünde görünecek bilgiler.
                </p>
              </div>
            </div>

            <label style={labelStyle}>
              Türkçe başlık

              <input
                style={inputStyle}
                name="title_tr"
                value={form.title_tr}
                onChange={handleChange}
                placeholder="Türkçe sayfa başlığını girin"
                required
              />
            </label>

            <label style={labelStyle}>
              Türkçe içerik

              <textarea
                style={textareaStyle}
                name="content_tr"
                value={form.content_tr}
                onChange={handleChange}
                rows={7}
                placeholder="Sayfanın Türkçe içeriğini buraya yazın..."
                required
              />
            </label>
          </section>

          {/* 03 İNGİLİZCE İÇERİK */}

          <section style={sectionStyle}>
            <div style={headingStyle}>
              <span style={numberStyle}>03</span>

              <div>
                <h3 style={titleStyle}>English Content</h3>
                <p style={descriptionStyle}>
                  Information that will appear on the English version.
                </p>
              </div>
            </div>

            <label style={labelStyle}>
              English title

              <input
                style={inputStyle}
                name="title_en"
                value={form.title_en}
                onChange={handleChange}
                placeholder="Enter the English page title"
                required
              />
            </label>

            <label style={labelStyle}>
              English content

              <textarea
                style={textareaStyle}
                name="content_en"
                value={form.content_en}
                onChange={handleChange}
                rows={7}
                placeholder="Write the English page content here..."
                required
              />
            </label>
          </section>

          {/* 04 GÖRSEL VE YAYIN AYARLARI */}

          <section style={sectionStyle}>
            <div style={headingStyle}>
              <span style={numberStyle}>04</span>

              <div>
                <h3 style={titleStyle}>Görsel ve Yayın Ayarları</h3>
                <p style={descriptionStyle}>
                  İsteğe bağlı görsel ve sayfanın yayın durumu.
                </p>
              </div>
            </div>

            <label style={labelStyle}>
              Görsel URL (isteğe bağlı)

              <input
                style={inputStyle}
                name="image_url"
                value={form.image_url}
                onChange={handleChange}
                placeholder="https://..."
              />
            </label>

            <label
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                padding: "16px",
                background: "#f1f7f8",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                name="is_published"
                checked={form.is_published}
                onChange={handleChange}
                style={{
                  width: "18px",
                  height: "18px",
                  marginTop: "3px",
                  accentColor: "#087f8c",
                }}
              />

              <span>
                <strong
                  style={{
                    display: "block",
                    color: "#263b4a",
                  }}
                >
                  Sayfa yayınlansın
                </strong>

                <small style={helpStyle}>
                  İşaretliyse sayfa yayın durumunda kaydedilir.
                </small>
              </span>
            </label>
          </section>

          {/* FORM BUTONLARI */}

          <div
            style={{
              gridColumn: "1 / -1",
              display: "flex",
              justifyContent: "flex-end",
              flexWrap: "wrap",
              gap: "12px",
              padding: "18px 0",
              borderTop: "1px solid #e2e8ee",
            }}
          >
            <button
              type="button"
              onClick={resetForm}
              style={secondaryButtonStyle}
            >
              Formu Temizle
            </button>

            <button
              type="submit"
              disabled={saving}
              style={{
                ...primaryButtonStyle,
                opacity: saving ? 0.6 : 1,
                cursor: saving ? "not-allowed" : "pointer",
              }}
            >
              {saving
                ? "Kaydediliyor..."
                : editingId
                ? "Değişiklikleri Kaydet"
                : "Sayfayı Ekle"}
            </button>
          </div>

        </form>

        {/* KAYITLI SAYFALAR */}

        <div className="admin-welcome">
          <h2>Kayıtlı Sayfalar ({pages.length})</h2>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Sayfa</th>
                <th>Türkçe Başlık</th>
                <th>İngilizce Başlık</th>
                <th>Durum</th>
                <th>İşlemler</th>
              </tr>
            </thead>

            <tbody>
              {pages.map((page) => (
                <tr key={page.id}>
                  <td>{page.slug}</td>
                  <td>{page.title_tr}</td>
                  <td>{page.title_en}</td>

                  <td>
                    {page.is_published ? "Yayında" : "Taslak"}
                  </td>

                  <td>
                    <button
                      type="button"
                      onClick={() => startEdit(page)}
                    >
                      Düzenle
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(page.id)}
                    >
                      Sil
                    </button>
                  </td>
                </tr>
              ))}

              {pages.length === 0 && (
                <tr>
                  <td colSpan="5">
                    Henüz kayıtlı sayfa bulunmuyor.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </section>
    </main>
  );
}
