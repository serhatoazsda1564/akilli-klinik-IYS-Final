
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../lib/supabase";

export default function AdminPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  const [counts, setCounts] = useState({
    pages: 0,
    articles: 0,
    gallery: 0,
    messages: 0,
    unreadMessages: 0,
  });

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

      setEmail(user.email || "");

      const [
        pagesResult,
        articlesResult,
        galleryResult,
        messagesResult,
        unreadResult,
      ] = await Promise.all([
        supabase
          .from("site_pages")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("articles")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("gallery_items")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("contact_messages")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("contact_messages")
          .select("id", { count: "exact", head: true })
          .eq("is_read", false),
      ]);

      setCounts({
        pages: pagesResult.count || 0,
        articles: articlesResult.count || 0,
        gallery: galleryResult.count || 0,
        messages: messagesResult.count || 0,
        unreadMessages: unreadResult.count || 0,
      });

      setLoading(false);
    }

    checkAdmin();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (loading) {
    return (
      <div className="admin-loading">
        Yönetim paneli yükleniyor...
      </div>
    );
  }

  return (
    <main className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>✚ Akıllı Klinik</h2>
        <p>Yönetim Paneli</p>

        <nav>
          <Link href="/admin">Genel Bakış</Link>
          <Link href="/admin/pages">Sayfalar</Link>
          <Link href="/admin/articles">Makaleler</Link>
          <Link href="/admin/gallery">Galeri</Link>
          <Link href="/admin/messages">
            Mesajlar ({counts.unreadMessages})
          </Link>
        </nav>

        <button onClick={handleLogout}>
          Güvenli Çıkış
        </button>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1>Genel Bakış</h1>
            <p>Akıllı Klinik içerik yönetim sistemi</p>
          </div>

          <span>{email}</span>
        </header>

        <div className="admin-welcome">
          <h2>Yönetim Paneline Hoş Geldiniz</h2>
          <p>
            Web sitenizin içeriklerini buradan yönetebilirsiniz.
          </p>
        </div>

        <div className="admin-stat-grid">
          <div className="admin-stat-card">
            <span>Toplam Sayfa</span>
            <strong>{counts.pages}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Toplam Makale</span>
            <strong>{counts.articles}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Galeri Görseli</span>
            <strong>{counts.gallery}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Toplam Mesaj</span>
            <strong>{counts.messages}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Okunmamış Mesaj</span>
            <strong>{counts.unreadMessages}</strong>
          </div>
        </div>

        <div className="admin-shortcuts">
          <h2>Hızlı İşlemler</h2>

          <Link href="/admin/pages">
            Sayfaları Yönet →
          </Link>

          <Link href="/admin/articles">
            Makaleleri Yönet →
          </Link>

          <Link href="/admin/gallery">
            Galeriyi Yönet →
          </Link>

          <Link href="/admin/messages">
            Gelen Mesajları Görüntüle →
          </Link>
        </div>
      </section>
    </main>
  );
}
