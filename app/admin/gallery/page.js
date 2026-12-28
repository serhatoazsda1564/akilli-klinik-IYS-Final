
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

const emptyForm = {
  title_tr: "",
  title_en: "",
  description_tr: "",
  description_en: "",
  image_url: "",
  is_published: false,
};

export default function AdminGalleryPage() {
  const router = useRouter();

  const [items, setItems] = useState([]);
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

      await loadItems();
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

  async function loadItems() {
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Görseller yüklenemedi: " + error.message);
      return;
    }

    setItems(data || []);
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

    const filePath = `gallery/${Date.now()}-${safeFileName}`;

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
    setMessage("Görsel başarıyla yüklendi! Şimdi görseli kaydedebilirsin.");
    setUploading(false);
  }

  function editItem(item) {
    setForm({
      title_tr: item.title_tr || "",
      title_en: item.title_en || "",
      description_tr: item.description_tr || "",
      description_en: item.description_en || "",
      image_url: item.image_url || "",
      is_published: item.is_published || false,
    });

    setSelectedFile(null);
    setEditingId(item.id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(emptyForm);
    setSelectedFile(null);
    setEditingId(null);
    setMessage("");
  }

  async function saveItem(e) {
    e.preventDefault();

    if (!form.image_url) {
      setMessage("Lütfen önce bir görsel yükle veya görsel URL'si gir.");
      return;
    }

    setSaving(true);
    setMessage("");

    const itemData = {
      ...form,
      updated_at: new Date().toISOString(),
    };

    let result;

    if (editingId) {
      result = await supabase
        .from("gallery_items")
        .update(itemData)
        .eq("id", editingId);
    } else {
      result = await supabase
        .from("gallery_items")
        .insert([itemData]);
    }

    if (result.error) {
      setMessage("İşlem başarısız: " + result.error.message);
    } else {
      setMessage(editingId ? "Görsel güncellendi!" : "Görsel eklendi!");
      resetForm();
      await loadItems();
    }

    setSaving(false);
  }

  async function deleteItem(id) {
    if (!window.confirm("Bu görseli silmek istediğinize emin misiniz?")) {
      return;
    }

    const { error } = await supabase
      .from("gallery_items")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("Silme işlemi başarısız: " + error.message);
    } else {
      setMessage("Görsel silindi.");
      await loadItems();
    }
  }

  if (loading) {
    return (
      <div className="admin-loading">
        Galeri yükleniyor...
      </div>
    );
  }

  return (
    <main className="admin-content-page">
      <div className="admin-content-header">
        <div>
          <h1>Galeri Yönetimi</h1>
          <p>Galeri görsellerini ekleyin, düzenleyin ve yönetin.</p>
        </div>

        <button onClick={() => router.push("/admin")}>
          Panele Dön
        </button>
      </div>

      <form className="admin-editor-form" onSubmit={saveItem}>
        <h2>{editingId ? "Görseli Düzenle" : "Yeni Görsel Ekle"}</h2>

        <label>Görsel Başlığı (Türkçe) *</label>
        <input
          name="title_tr"
          value={form.title_tr}
          onChange={updateField}
          required
        />

        <label>Görsel Başlığı (İngilizce)</label>
        <input
          name="title_en"
          value={form.title_en}
          onChange={updateField}
        />

        <label>Açıklama (Türkçe)</label>
        <textarea
          name="description_tr"
          value={form.description_tr}
          onChange={updateField}
        />

        <label>Açıklama (İngilizce)</label>
        <textarea
          name="description_en"
          value={form.description_en}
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
            <img src={previewUrl} alt="Seçilen görsel" />
          </div>
        )}

        <button
          type="button"
          onClick={uploadImage}
          disabled={!selectedFile || uploading}
        >
          {uploading ? "Yükleniyor..." : "Görseli Supabase'e Yükle"}
        </button>

        <label>Görsel URL *</label>
        <input
          name="image_url"
          type="url"
          value={form.image_url}
          onChange={updateField}
          placeholder="Yükleme sonrası otomatik doldurulur"
          required
        />

        {form.image_url && (
          <div className="admin-image-preview">
            <p>Kaydedilecek Görsel</p>
            <img src={form.image_url} alt="Görsel önizlemesi" />
          </div>
        )}

        <label className="admin-publish-option">
          <input
            type="checkbox"
            name="is_published"
            checked={form.is_published}
            onChange={updateField}
          />
          Görseli yayımla
        </label>

        {message && (
          <p className="admin-form-message">{message}</p>
        )}

        <div className="admin-form-actions">
          <button type="submit" disabled={saving || uploading}>
            {saving
              ? "Kaydediliyor..."
              : editingId
                ? "Değişiklikleri Kaydet"
                : "Görsel Ekle"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              Vazgeç
            </button>
          )}
        </div>
      </form>

      <section className="admin-article-list">
        <h2>Mevcut Görseller ({items.length})</h2>

        {items.length === 0 ? (
          <p>Henüz galeri görseli eklenmemiş.</p>
        ) : (
          items.map((item) => (
            <div className="admin-article-item" key={item.id}>
              <div className="admin-gallery-item-info">
                <img src={item.image_url} alt={item.title_tr} />

                <div>
                  <strong>{item.title_tr}</strong>
                  <span>
                    {item.is_published ? "Yayında" : "Taslak"}
                  </span>
                </div>
              </div>

              <div className="admin-item-actions">
                <button onClick={() => editItem(item)}>
                  Düzenle
                </button>

                <button onClick={() => deleteItem(item.id)}>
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
