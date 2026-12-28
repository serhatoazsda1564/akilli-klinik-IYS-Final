
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function AdminMessagesPage() {
  const router = useRouter();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    checkAdmin();
  }, []);

  async function checkAdmin() {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/admin/login");
      return;
    }

    const { data: roleData, error: roleError } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .single();

    if (roleError || roleData?.role !== "admin") {
      await supabase.auth.signOut();
      router.replace("/admin/login");
      return;
    }

    fetchMessages();
  }

  async function fetchMessages() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      setError("Mesajlar yüklenemedi.");
    } else {
      setMessages(data || []);
    }

    setLoading(false);
  }

  async function markAsRead(id) {
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: true })
      .eq("id", id);

    if (error) {
      alert("Mesaj güncellenemedi.");
      return;
    }

    setMessages((current) =>
      current.map((message) =>
        message.id === id ? { ...message, is_read: true } : message
      )
    );
  }

  async function deleteMessage(id) {
    const confirmed = window.confirm(
      "Bu mesajı silmek istediğinize emin misiniz?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Mesaj silinemedi.");
      return;
    }

    setMessages((current) =>
      current.filter((message) => message.id !== id)
    );
  }

  const unreadCount = messages.filter((message) => !message.is_read).length;

  return (
    <main className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          ✚ Akıllı Klinik
        </div>

        <nav>
          <Link href="/admin">Genel Bakış</Link>
          <Link href="/admin/articles">Makaleler</Link>
          <Link href="/admin/gallery">Galeri</Link>
          <Link href="/admin/messages" className="active">Mesajlar</Link>
        </nav>

        <button
          className="admin-logout"
          onClick={async () => {
            await supabase.auth.signOut();
            router.push("/admin/login");
          }}
        >
          Çıkış Yap
        </button>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <h1>Gelen Mesajlar</h1>
          <Link href="/admin">Yönetim Paneline Dön</Link>
        </header>

        <div className="admin-content-page">
          <div className="admin-content-header">
            <div>
              <h2>İletişim Mesajları</h2>
              <p>
                Toplam {messages.length} mesaj · {unreadCount} okunmamış
              </p>
            </div>

            <button
              className="btn btn-primary"
              onClick={fetchMessages}
            >
              Yenile
            </button>
          </div>

          {loading ? (
            <p>Mesajlar yükleniyor...</p>
          ) : error ? (
            <p>{error}</p>
          ) : messages.length === 0 ? (
            <p>Henüz gelen mesaj bulunmuyor.</p>
          ) : (
            <div className="admin-article-list">
              {messages.map((message) => (
                <article
                  key={message.id}
                  className="admin-article-item"
                  style={{
                    borderLeft: message.is_read
                      ? "4px solid #d1d5db"
                      : "4px solid #0d9488"
                  }}
                >
                  <div className="admin-gallery-item-info">
                    <div>
                      <h3>{message.subject}</h3>
                      <p><strong>Gönderen:</strong> {message.name}</p>
                      <p><strong>E-posta:</strong> {message.email}</p>
                      {message.phone && (
                        <p><strong>Telefon:</strong> {message.phone}</p>
                      )}
                      <p><strong>Tarih:</strong> {new Date(message.created_at).toLocaleString("tr-TR")}</p>
                      <p>
                        <strong>Durum:</strong>{" "}
                        {message.is_read ? "Okundu" : "Okunmadı"}
                      </p>
                    </div>

                    <div style={{ marginTop: "15px" }}>
                      <strong>Mesaj:</strong>
                      <p style={{ whiteSpace: "pre-wrap", lineHeight: "1.7" }}>
                        {message.message}
                      </p>
                    </div>
                  </div>

                  <div className="admin-item-actions">
                    {!message.is_read && (
                      <button
                        className="btn btn-primary"
                        onClick={() => markAsRead(message.id)}
                      >
                        Okundu İşaretle
                      </button>
                    )}

                    <button
                      className="btn"
                      onClick={() => deleteMessage(message.id)}
                      style={{
                        background: "#fee2e2",
                        color: "#b91c1c"
                      }}
                    >
                      Sil
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
