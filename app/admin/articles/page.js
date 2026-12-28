
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

const emptyForm = {
  title_tr: "",
  title_en: "",
  excerpt_tr: "",
  excerpt_en: "",
  content_tr: "",
  content_en: "",
  category_tr: "",
  category_en: "",
  image_url: "",
  tags: "",
  is_published: false,
};

export default function AdminArticlesPage() {
  const router = useRouter();

  const [articles, setArticles] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function initialize() {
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

      await loadArticles();
      setLoading(false);
    }

    initialize();
  }, [router]);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  async function loadArticles() {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Makaleler yüklenemedi: " + error.message);
      return;
    }

    setArticles(data || []);
  }

  function updateField(e) {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setMessage("Sadece JPG, PNG veya WEBP formatında görsel seçebilirsin.");
      e.target.value = "";
      setSelectedFile(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Görsel boyutu 5 MB'dan büyük olamaz.");
      e.target.value = "";
      setSelectedFile(null);
      return;
    }

    setMessage("");
    setSelectedFile(file);
  }

  async function uploadImage() {
    if (!selectedFile) {
      setMessage("Önce bilgisayarından bir görsel seçmelisin.");
      return;
    }

    setUploading(true);
    setMessage("");

    const safeFileName = selectedFile.name
      .toLowerCase()
      .replace(/[^a-z0-9.-]/g, "-");

    const filePath = `articles/${Date.now()}-${safeFileName}`;

    const { error: uploadError } = await supabase.storage
      .from("clinic-images")
      .upload(filePath, selectedFile, {
        cacheControl: "3600",
        upsert: false,
        contentType: selectedFile.type,
      });

    if (uploadError) {
      setMessage("Görsel yüklenemedi: " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage
      .from("clinic-images")
      .getPublicUrl(filePath);

    setForm((previous) => ({
      ...previous,
      image_url: data.publicUrl,
    }));

    setSelectedFile(null);
    setMessage("Görsel başarıyla yüklendi! Şimdi makaleyi kaydedebilirsin.");
    setUploading(false);
  }

  function editArticle(article) {
    setForm({
      ...emptyForm,
      ...article,
      tags: (article.tags || []).join(", "),
    });

    setSelectedFile(null);
    setEditingId(article.id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(emptyForm);
    setSelectedFile(null);
    setEditingId(null);
    setMessage("");
  }

  async function saveArticle(e) {
    e.preventDefault();

    setSaving(true);
    setMessage("");

    const articleData = {
      ...form,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      updated_at: new Date().toISOString(),
    };

    let result;

    if (editingId) {
      result = await supabase
        .from("articles")
        .update(articleData)
        .eq("id", editingId);
    } else {
      result = await supabase
        .from("articles")
        .insert([articleData]);
    }

    if (result.error) {
      setMessage("İşlem başarısız: " + result.error.message);
    } else {
      setMessage(editingId ? "Makale güncellendi!" : "Makale eklendi!");
      resetForm();
      await loadArticles();
    }

    setSaving(false);
  }

  async function deleteArticle(id) {
    if (!window.confirm("Bu makaleyi silmek istediğinize emin misiniz?")) {
      return;
    }

    const { error } = await supabase
      .from("articles")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("Silme işlemi başarısız: " + error.message);
    } else {
      setMessage("Makale silindi.");
      await loadArticles();
    }
  }

  if (loading) {
    return <div className="admin-loading">Makaleler yükleniyor...</div>;
  }

  return (
    <main className="admin-content-page">
      <div className="admin-content-header">
        <div>
          <h1>Makale Yönetimi</h1>
          <p>Makaleleri ekleyin, düzenleyin ve yönetin.</p>
        </div>

        <button onClick={() => router.push("/admin")}>
          Panele Dön
        </button>
      </div>

      <form className="admin-editor-form" onSubmit={saveArticle}>
        <h2>{editingId ? "Makaleyi Düzenle" : "Yeni Makale Ekle"}</h2>

        <label>Makale Başlığı (Türkçe) *</label>
        <input
          name="title_tr"
          value={form.title_tr}
          onChange={updateField}
          required
        />

        <label>Makale Başlığı (İngilizce)</label>
        <input
          name="title_en"
          value={form.title_en || ""}
          onChange={updateField}
        />

        <label>Kısa Açıklama (Türkçe)</label>
        <textarea
          name="excerpt_tr"
          value={form.excerpt_tr || ""}
          onChange={updateField}
        />

        <label>Kısa Açıklama (İngilizce)</label>
        <textarea
          name="excerpt_en"
          value={form.excerpt_en || ""}
          onChange={updateField}
        />

        <label>İçerik (Türkçe)</label>
        <textarea
          name="content_tr"
          value={form.content_tr || ""}
          onChange={updateField}
          rows={6}
        />

        <label>İçerik (İngilizce)</label>
        <textarea
          name="content_en"
          value={form.content_en || ""}
          onChange={updateField}
          rows={6}
        />

        <label>Kategori (Türkçe)</label>
        <input
          name="category_tr"
          value={form.category_tr || ""}
          onChange={updateField}
        />

        <label>Kategori (İngilizce)</label>
        <input
          name="category_en"
          value={form.category_en || ""}
          onChange={updateField}
        />

        <label>Bilgisayarından Görsel Seç</label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
        />

        <p className="admin-upload-info">
          JPG, PNG veya WEBP. En fazla 5 MB.
        </p>

        {previewUrl && (
          <div className="admin-image-preview">
            <p>Seçilen Görselin Önizlemesi</p>
            <img src={previewUrl} alt="Seçilen makale görseli" />
          </div>
        )}

        <button
          type="button"
          onClick={uploadImage}
          disabled={!selectedFile || uploading}
        >
          {uploading ? "Yükleniyor..." : "Görseli Supabase'e Yükle"}
        </button>

        <label>Görsel URL</label>
        <input
          name="image_url"
          type="url"
          value={form.image_url || ""}
          onChange={updateField}
          placeholder="Yükleme sonrası otomatik doldurulur"
        />

        {form.image_url && (
          <div className="admin-image-preview">
            <p>Kaydedilecek Görsel</p>
            <img
              src={form.image_url}
              alt="Makale görseli önizlemesi"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              onLoad={(e) => {
                e.currentTarget.style.display = "block";
              }}
            />
          </div>
        )}

        <label>Etiketler (virgülle ayırın)</label>
        <input
          name="tags"
          value={form.tags || ""}
          onChange={updateField}
          placeholder="Sağlık, Teknoloji, Bakım"
        />

        <label className="admin-publish-option">
          <input
            type="checkbox"
            name="is_published"
            checked={form.is_published}
            onChange={updateField}
          />
          Makaleyi yayımla
        </label>

        {message && <p className="admin-form-message">{message}</p>}

        <div className="admin-form-actions">
          <button type="submit" disabled={saving || uploading}>
            {saving
              ? "Kaydediliyor..."
              : editingId
                ? "Değişiklikleri Kaydet"
                : "Makale Ekle"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              Vazgeç
            </button>
          )}
        </div>
      </form>

      <section className="admin-article-list">
        <h2>Mevcut Makaleler ({articles.length})</h2>

        {articles.length === 0 ? (
          <p>Henüz makale eklenmemiş.</p>
        ) : (
          articles.map((article) => (
            <div className="admin-article-item" key={article.id}>
              <div>
                <strong>{article.title_tr}</strong>
                <span>{article.is_published ? "Yayında" : "Taslak"}</span>
              </div>

              <div className="admin-item-actions">
                <button onClick={() => editArticle(article)}>
                  Düzenle
                </button>

                <button onClick={() => deleteArticle(article.id)}>
                  Sil
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
