import React, { useState, useEffect, useMemo } from 'react';
import {
  GraduationCap,
  Quote,
  Award,
  FileCheck,
  Search,
  Filter,
  RotateCw,
  ExternalLink,
  Calendar,
  BookOpen,
  ArrowUpDown,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  Info
} from 'lucide-react';

const API_BASE = typeof window !== 'undefined' && window.location.port === '5173' ? 'http://localhost:5000/api' : '/api';

const RESEARCHER_TABS = [
  { id: 'ALL', labelTr: 'Tüm Yönetim (MEDAR)', labelEn: 'All Leadership (MEDAR)', roleTr: '3 Öğretim Üyesi', roleEn: '3 Faculty Members' },
  { id: '8-Yl4vEAAAAJ', labelTr: 'Prof. Dr. Nurcan Doğan', labelEn: 'Prof. Dr. Nurcan Doğan', roleTr: 'MEDAR Müdürü', roleEn: 'Center Director' },
  { id: 'goatb60AAAAJ', labelTr: 'Doç. Dr. Abdulhalim Kılıç', labelEn: 'Assoc. Prof. Abdulhalim Kılıç', roleTr: 'Müdür Yardımcısı', roleEn: 'Deputy Director' },
  { id: '90rZlF0AAAAJ', labelTr: 'Prof. Dr. Aytekin Uzunoğlu', labelEn: 'Prof. Dr. Aytekin Uzunoğlu', roleTr: 'Müdür Yardımcısı', roleEn: 'Deputy Director' }
];

export default function ArticlesSection({ customUserId = 'ALL', lang = 'tr' }) {
  const isEn = lang === 'en';
  const [selectedUserId, setSelectedUserId] = useState(customUserId || 'ALL');
  // Veri Durumları
  const [articles, setArticles] = useState([]);
  const [stats, setStats] = useState({
    totalCitations: 0,
    hIndex: 0,
    i10Index: 0,
    authorName: 'İTÜ MEDAR Yönetim Kadrosu',
    affiliation: 'İstanbul Teknik Üniversitesi (İTÜ)',
    lastSync: null,
    totalArticles: 0
  });

  // Yüklenme & Senkronizasyon Durumları
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'warning' | 'error', message: string }

  // Filtreler & Sıralama
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('ALL');
  const [sortBy, setSortBy] = useState('citations'); // 'citations' | 'year_desc' | 'year_asc'

  // Sayfalama (Pagination)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // ==========================================
  // 1. İLK YÜKLEME (SQLite Önbelleğinden Anlık Okuma)
  // ==========================================
  const fetchArticles = async (userIdParam = selectedUserId) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/scholar/articles?user=${encodeURIComponent(userIdParam)}`);
      const data = await res.json();

      if (data.success && data.articles) {
        setArticles(data.articles);
        if (data.stats) {
          setStats(data.stats);
        }
        if (data.warning) {
          setFeedback({
            type: 'warning',
            message: data.warning
          });
        } else {
          setFeedback(null);
        }
      } else {
        setFeedback({
          type: 'error',
          message: data.error || 'Makaleler yüklenirken bir sorun oluştu.'
        });
      }
    } catch (err) {
      console.error('Makale çekme hatası:', err);
      setFeedback({
        type: 'error',
        message: `Sunucuya bağlanılamadı (${err.message}). Lütfen backend servisinin çalıştığından emin olun.`
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles(selectedUserId);
    setSelectedYear('ALL');
    setCurrentPage(1);
  }, [selectedUserId]);

  // ==========================================
  // 2. MANUEL SENKRONİZASYON (Google Scholar'a Yeni İstek)
  // ==========================================
  const handleSync = async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setFeedback(null);

    try {
      const token = sessionStorage.getItem('medar_admin_token') || '';
      const res = await fetch(`${API_BASE}/scholar/sync`, {
        method: 'POST',
        headers: token
          ? { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
          : { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: selectedUserId })
      });
      const data = await res.json();

      if (data.success) {
        if (data.articles) setArticles(data.articles);
        if (data.stats) setStats(data.stats);

        if (data.warning) {
          setFeedback({
            type: 'warning',
            message: data.warning
          });
        } else {
          setFeedback({
            type: 'success',
            message: data.message || 'Google Scholar verileri başarıyla senkronize edildi!'
          });
        }
      } else {
        setFeedback({
          type: 'error',
          message: data.error || 'Senkronizasyon başarısız oldu.'
        });
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        message: `Senkronizasyon hatası: ${err.message}`
      });
    } finally {
      setIsSyncing(false);
    }
  };

  // ==========================================
  // 3. FİLTRELEME & SIRALAMA HESAPLAMALARI
  // ==========================================
  const availableYears = useMemo(() => {
    const yearsSet = new Set();
    articles.forEach((art) => {
      if (art.year) yearsSet.add(art.year);
    });
    return Array.from(yearsSet).sort((a, b) => b - a);
  }, [articles]);

  const filteredAndSortedArticles = useMemo(() => {
    let result = [...articles];

    // 1. Arama Metni Filtresi (Başlık, Yazarlar, Dergi)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (art) =>
          (art.title && art.title.toLowerCase().includes(q)) ||
          (art.authors && art.authors.toLowerCase().includes(q)) ||
          (art.publication && art.publication.toLowerCase().includes(q))
      );
    }

    // 2. Yıl Filtresi
    if (selectedYear !== 'ALL') {
      const yr = parseInt(selectedYear, 10);
      result = result.filter((art) => art.year === yr);
    }

    // 3. Sıralama
    result.sort((a, b) => {
      if (sortBy === 'citations') {
        return (b.citations || 0) - (a.citations || 0);
      } else if (sortBy === 'year_desc') {
        return (b.year || 0) - (a.year || 0);
      } else if (sortBy === 'year_asc') {
        return (a.year || 0) - (b.year || 0);
      }
      return 0;
    });

    return result;
  }, [articles, searchQuery, selectedYear, sortBy]);

  // Sayfa Değişince Scroll'u Başa Al
  const totalPages = Math.ceil(filteredAndSortedArticles.length / itemsPerPage) || 1;
  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedArticles.slice(start, start + itemsPerPage);
  }, [filteredAndSortedArticles, currentPage]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      const el = document.getElementById('articles-list-container');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Arama değişince 1. sayfaya dön
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedYear, sortBy]);

  // Yazar İsmini Vurgulama Fonksiyonu (MEDAR Yönetim Kadrosu)
  const renderHighlightedAuthors = (authorsText) => {
    if (!authorsText) return null;
    const regex = /(N(?:\.|urcan)?\s*Do[gğ]an|Nurcan\s*Doğan|A(?:\.|bdulhalim)?\s*K[ıi]l[ıi][cç]|A(?:\.|ytekin)?\s*Uzuno[gğ]lu)/gi;
    const parts = authorsText.split(regex);

    return (
      <span>
        {parts.map((part, idx) => {
          if (regex.test(part)) {
            return (
              <strong
                key={idx}
                style={{
                  color: '#38bdf8',
                  fontWeight: 700,
                  textDecoration: 'underline',
                  textUnderlineOffset: '2px'
                }}
              >
                {part}
              </strong>
            );
          }
          return <span key={idx}>{part}</span>;
        })}
      </span>
    );
  };

  // Son Senkronizasyon Zamanını Formatlama
  const formatSyncDate = (isoStr) => {
    if (!isoStr) return isEn ? 'Unknown' : 'Bilinmiyor';
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString(isEn ? 'en-US' : 'tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoStr;
    }
  };

  const scholarProfileUrl =
    selectedUserId === 'ALL'
      ? 'https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en'
      : `https://scholar.google.com/citations?user=${selectedUserId}&hl=en`;

  return (
    <section className="scholar-section" style={{ width: '100%', maxWidth: '1280px', margin: '0 auto', padding: '20px' }}>
      {/* ÖĞRETİM ÜYESİ SEÇİCİ SEKMELERİ */}
      <div
        role="tablist"
        aria-label={isEn ? 'Select Researcher' : 'Öğretim Üyesi Seçin'}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '22px'
        }}
      >
        {RESEARCHER_TABS.map((tab) => {
          const active = selectedUserId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedUserId(tab.id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '10px 16px',
                borderRadius: '10px',
                border: active ? '1px solid rgba(245, 158, 11, 0.7)' : '1px solid rgba(255, 255, 255, 0.14)',
                background: active
                  ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.22) 0%, rgba(0, 114, 188, 0.25) 100%)'
                  : 'rgba(15, 23, 42, 0.55)',
                color: '#ffffff',
                cursor: 'pointer',
                transition: 'all 0.18s ease'
              }}
            >
              <span style={{ fontSize: '13.5px', fontWeight: 700, color: active ? '#fbbf24' : '#e2e8f0' }}>
                {isEn ? tab.labelEn : tab.labelTr}
              </span>
              <span style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
                {isEn ? tab.roleEn : tab.roleTr}
              </span>
            </button>
          );
        })}
      </div>
      {/* ======================================================== */}
      {/* 1. HERO STATS KARTLARI (4 Adet Modern Glassmorphism Kart) */}
      {/* ======================================================== */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '18px',
          marginBottom: '28px'
        }}
      >
        {/* Kart 1: Toplam Atıf */}
        <div
          className="glass-panel"
          style={{
            padding: '22px',
            position: 'relative',
            overflow: 'hidden',
            borderLeft: '4px solid #f59e0b',
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(15, 23, 42, 0.6) 100%)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#fcd34d', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '6px' }}>
                {isEn ? 'Total Citations' : 'Toplam Atıf Sayısı'}
              </div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                {stats.totalCitations?.toLocaleString(isEn ? 'en-US' : 'tr-TR') || 0}
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '6px' }}>
                {isEn ? 'Google Scholar Citations' : 'Google Scholar Alıntıları'}
              </div>
            </div>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(245, 158, 11, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fbbf24'
              }}
            >
              <Quote size={24} />
            </div>
          </div>
        </div>

        {/* Kart 2: h-indeksi */}
        <div
          className="glass-panel"
          style={{
            padding: '22px',
            position: 'relative',
            overflow: 'hidden',
            borderLeft: '4px solid #10b981',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(15, 23, 42, 0.6) 100%)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '6px' }}>
                {isEn ? 'h-index' : 'h-indeksi'}
              </div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                {stats.hIndex || 0}
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '6px' }}>
                {isEn ? 'Academic Impact Score' : 'Akademik Etki Skoru'}
              </div>
            </div>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(16, 185, 129, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#34d399'
              }}
            >
              <Award size={24} />
            </div>
          </div>
        </div>

        {/* Kart 3: i10-indeksi */}
        <div
          className="glass-panel"
          style={{
            padding: '22px',
            position: 'relative',
            overflow: 'hidden',
            borderLeft: '4px solid #06b6d4',
            background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(15, 23, 42, 0.6) 100%)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#67e8f9', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '6px' }}>
                {isEn ? 'i10-index' : 'i10-indeksi'}
              </div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                {stats.i10Index || 0}
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '6px' }}>
                {isEn ? 'Publications with ≥10 Citations' : 'En Az 10 Atıf Alan Yayınlar'}
              </div>
            </div>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(6, 182, 212, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#22d3ee'
              }}
            >
              <FileCheck size={24} />
            </div>
          </div>
        </div>

        {/* Kart 4: Toplam Yayın Sayısı */}
        <div
          className="glass-panel"
          style={{
            padding: '22px',
            position: 'relative',
            overflow: 'hidden',
            borderLeft: '4px solid #0072bc',
            background: 'linear-gradient(135deg, rgba(0, 114, 188, 0.08) 0%, rgba(15, 23, 42, 0.6) 100%)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#93c5fd', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '6px' }}>
                {isEn ? 'Total Publications' : 'Toplam Makale'}
              </div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                {stats.totalArticles || articles.length}
              </div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '6px' }}>
                {isEn ? 'Indexed Scientific Papers' : 'İndekslenmiş Bilimsel Yayın'}
              </div>
            </div>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(0, 114, 188, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#60a5fa'
              }}
            >
              <GraduationCap size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* BİLDİRİM / GERİ BİLDİRİM BANNER'I                        */}
      {/* ======================================================== */}
      {feedback && (
        <div
          style={{
            padding: '12px 18px',
            borderRadius: '12px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '13px',
            background:
              feedback.type === 'success'
                ? 'rgba(16, 185, 129, 0.12)'
                : feedback.type === 'warning'
                ? 'rgba(245, 158, 11, 0.12)'
                : 'rgba(244, 63, 94, 0.12)',
            border: `1px solid ${
              feedback.type === 'success'
                ? 'rgba(16, 185, 129, 0.3)'
                : feedback.type === 'warning'
                ? 'rgba(245, 158, 11, 0.3)'
                : 'rgba(244, 63, 94, 0.3)'
            }`,
            color:
              feedback.type === 'success'
                ? '#34d399'
                : feedback.type === 'warning'
                ? '#fbbf24'
                : '#fb7185'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {feedback.type === 'success' ? (
              <CheckCircle2 size={18} />
            ) : feedback.type === 'warning' ? (
              <AlertTriangle size={18} />
            ) : (
              <Info size={18} />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            onClick={() => setFeedback(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'currentColor',
              cursor: 'pointer',
              padding: '2px',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. KONTROL BİTİŞİĞİ (Arama, Yıl, Sıralama, Sync & Profil) */}
      {/* ======================================================== */}
      <div
        className="glass-panel"
        style={{
          padding: '18px 22px',
          marginBottom: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px'
          }}
        >
          {/* Yazar Bilgisi & Son Senkronizasyon Rozeti */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '15px',
                fontWeight: 700,
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Sparkles size={16} color="#38bdf8" />
              {stats.authorName || 'Prof. Dr. Nurcan Doğan'}
            </span>
            <span style={{ color: '#475569' }}>•</span>
            <span style={{ fontSize: '12px', color: '#94a3b8' }}>
              {isEn ? 'Last Sync:' : 'Son Senkronizasyon:'} <strong style={{ color: '#e2e8f0' }}>{formatSyncDate(stats.lastSync)}</strong>
            </span>
          </div>

          {/* Aksiyon Butonları (Senkronize Et & Google Scholar Dış Link) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {/* Manuel Senkronize Butonu */}
            <button
              onClick={handleSync}
              disabled={isSyncing}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '9px 18px',
                background: isSyncing ? 'rgba(15, 23, 42, 0.8)' : 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '10px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: isSyncing ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(0, 114, 188, 0.25)'
              }}
            >
              <RotateCw size={15} className={isSyncing ? 'animate-spin' : ''} />
              {isSyncing ? (isEn ? 'Syncing...' : 'Senkronize Ediliyor...') : (isEn ? 'Refresh / Sync' : 'Yenile / Senkronize Et')}
            </button>

            {/* Google Scholar Profiline Git */}
            <a
              href={scholarProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '9px 16px',
                background: 'rgba(255, 255, 255, 0.05)',
                color: '#f8fafc',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '10px',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
              }}
            >
              <span>{isEn ? 'Google Scholar Profile' : 'Google Scholar Profili'}</span>
              <ExternalLink size={14} color="#94a3b8" />
            </a>
          </div>
        </div>

        {/* Filtreleme Çubukları */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
            alignItems: 'center'
          }}
        >
          {/* Canlı Arama Input */}
          <div style={{ position: 'relative' }}>
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#64748b'
              }}
            />
            <input
              type="text"
              placeholder={isEn ? 'Search article title, author, or journal...' : 'Makale başlığı, yazar veya dergi ara...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass-input"
              style={{ paddingLeft: '40px', paddingRight: searchQuery ? '36px' : '14px' }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Yıl Filtresi */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} color="#64748b" />
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="glass-input"
              style={{ cursor: 'pointer' }}
            >
              <option value="ALL">{isEn ? `All Years (${articles.length} Papers)` : `Tüm Yıllar (${articles.length} Yayın)`}</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {isEn ? `${yr} (${articles.filter((a) => a.year === yr).length} Papers)` : `${yr} Yılı (${articles.filter((a) => a.year === yr).length} Makale)`}
                </option>
              ))}
            </select>
          </div>

          {/* Sıralama */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ArrowUpDown size={16} color="#64748b" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="glass-input"
              style={{ cursor: 'pointer' }}
            >
              <option value="citations">{isEn ? 'Most Cited First' : 'En Çok Atıf Alanlar (Önce)'}</option>
              <option value="year_desc">{isEn ? 'Newest First' : 'En Yeniler (2026 ➔ 2010)'}</option>
              <option value="year_asc">{isEn ? 'Oldest First' : 'Eskiden Yeniye'}</option>
            </select>
          </div>
        </div>

        {/* Sonuç Sayısı ve Aktif Filtre Bilgisi */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#94a3b8' }}>
          <span>
            {isEn ? (
              <>Showing <strong>{filteredAndSortedArticles.length}</strong> publications{selectedYear !== 'ALL' && ` (${selectedYear})`}{searchQuery && ` — "${searchQuery}"`}</>
            ) : (
              <>Toplam <strong>{filteredAndSortedArticles.length}</strong> makale listeleniyor{selectedYear !== 'ALL' && ` (${selectedYear} yılı)`}{searchQuery && ` — "${searchQuery}" arama filtresi aktif`}</>
            )}
          </span>

          {(searchQuery || selectedYear !== 'ALL') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedYear('ALL');
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#38bdf8',
                fontSize: '12px',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              {isEn ? 'Clear Filters' : 'Filtreleri Temizle'}
            </button>
          )}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. MAKALE KARTLARI LİSTESİ (Glassmorphism Cards)          */}
      {/* ======================================================== */}
      <div id="articles-list-container" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {isLoading ? (
          // Yükleniyor İskeleti
          <div style={{ padding: '60px 20px', textAlign: 'center', color: '#94a3b8' }}>
            <RotateCw size={36} className="animate-spin" style={{ margin: '0 auto 16px', color: '#0072bc' }} />
            <div style={{ fontSize: '16px', fontWeight: 600, color: '#f8fafc' }}>
              Makaleler SQLite önbelleğinden getiriliyor...
            </div>
            <div style={{ fontSize: '13px', marginTop: '6px' }}>
              İndeksler ve atıf sayıları taranıyor.
            </div>
          </div>
        ) : paginatedArticles.length === 0 ? (
          // Eşleşme Bulunamadı Durumu
          <div
            className="glass-panel"
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              color: '#94a3b8'
            }}
          >
            <BookOpen size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
            <div style={{ fontSize: '18px', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
              Aramanızla Eşleşen Makale Bulunamadı
            </div>
            <p style={{ fontSize: '14px', maxWidth: '480px', margin: '0 auto 16px' }}>
              "{searchQuery}" arama sorgusu veya seçili yıl filtresine uygun makale kaydı mevcut değil.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedYear('ALL');
              }}
              style={{
                padding: '8px 20px',
                background: '#0072bc',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Tüm Makaleleri Göster
            </button>
          </div>
        ) : (
          paginatedArticles.map((article, index) => {
            const isHighCited = (article.citations || 0) >= 50;
            const isMediumCited = (article.citations || 0) >= 15;

            return (
              <div
                key={article.id || index}
                className="glass-card"
                style={{
                  padding: '20px 24px',
                  borderLeft: isHighCited
                    ? '4px solid #f59e0b'
                    : isMediumCited
                    ? '4px solid #06b6d4'
                    : '4px solid rgba(255, 255, 255, 0.15)',
                  position: 'relative'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '16px',
                    flexWrap: 'wrap'
                  }}
                >
                  {/* Sol Taraf: Başlık, Yazarlar & Dergi */}
                  <div style={{ flex: '1 1 500px' }}>
                    {/* Makale Başlığı */}
                    <h3
                      style={{
                        fontSize: '17px',
                        fontWeight: 700,
                        lineHeight: 1.45,
                        marginBottom: '8px'
                      }}
                    >
                      <a
                        href={article.url || scholarProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: '#f8fafc',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'color 0.2s ease'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#38bdf8')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = '#f8fafc')}
                      >
                        <span>{article.title}</span>
                        <ExternalLink size={14} style={{ opacity: 0.6, flexShrink: 0 }} />
                      </a>
                    </h3>

                    {/* Yazarlar Listesi (Nurcan Doğan Vurgulu) */}
                    <div
                      style={{
                        fontSize: '13px',
                        color: '#cbd5e1',
                        marginBottom: '6px',
                        lineHeight: 1.5
                      }}
                    >
                      {renderHighlightedAuthors(article.authors)}
                    </div>

                    {/* Dergi / Yayın Yeri */}
                    {article.publication && (
                      <div
                        style={{
                          fontSize: '13px',
                          color: '#94a3b8',
                          fontStyle: 'italic',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        <BookOpen size={13} style={{ flexShrink: 0 }} />
                        <span>{article.publication}</span>
                      </div>
                    )}
                  </div>

                  {/* Sağ Taraf: Rozetler (Yıl & Atıf) */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      flexShrink: 0,
                      alignSelf: 'flex-start'
                    }}
                  >
                    {/* Yıl Rozeti */}
                    {article.year && (
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          background: 'rgba(255, 255, 255, 0.06)',
                          color: '#94a3b8',
                          fontSize: '12px',
                          fontWeight: 700,
                          padding: '5px 12px',
                          borderRadius: '8px',
                          border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                      >
                        <Calendar size={13} />
                        <span>{article.year}</span>
                      </div>
                    )}

                    {/* Atıf Sayısı Rozeti */}
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: isHighCited
                          ? 'rgba(245, 158, 11, 0.15)'
                          : isMediumCited
                          ? 'rgba(6, 182, 212, 0.15)'
                          : 'rgba(255, 255, 255, 0.05)',
                        color: isHighCited
                          ? '#fbbf24'
                          : isMediumCited
                          ? '#22d3ee'
                          : '#cbd5e1',
                        border: `1px solid ${
                          isHighCited
                            ? 'rgba(245, 158, 11, 0.35)'
                            : isMediumCited
                            ? 'rgba(6, 182, 212, 0.35)'
                            : 'rgba(255, 255, 255, 0.1)'
                        }`,
                        fontSize: '12px',
                        fontWeight: 700,
                        padding: '5px 12px',
                        borderRadius: '8px'
                      }}
                      title={isEn ? `${article.citations || 0} citations` : `${article.citations || 0} alıntı`}
                    >
                      <Quote size={13} />
                      <span>{article.citations || 0} {isEn ? 'Citations' : 'Atıf'}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* ======================================================== */}
      {/* 4. SAYFALAMA (Pagination Controls)                       */}
      {/* ======================================================== */}
      {!isLoading && totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            marginTop: '32px',
            flexWrap: 'wrap'
          }}
        >
          {/* Önceki Sayfa */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '8px 14px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '8px',
              color: currentPage === 1 ? '#475569' : '#f8fafc',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              fontSize: '13px',
              fontWeight: 600
            }}
          >
            <ChevronLeft size={16} />
            <span>{isEn ? 'Previous' : 'Önceki'}</span>
          </button>

          {/* Sayfa Numaraları */}
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 2)
            .map((p, idx, arr) => {
              const showEllipsis = idx > 0 && p - arr[idx - 1] > 1;

              return (
                <React.Fragment key={p}>
                  {showEllipsis && (
                    <span style={{ color: '#64748b', padding: '0 4px' }}>...</span>
                  )}
                  <button
                    onClick={() => handlePageChange(p)}
                    style={{
                      width: '38px',
                      height: '38px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: p === currentPage ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                      background:
                        p === currentPage
                          ? 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)'
                          : 'rgba(255, 255, 255, 0.04)',
                      color: p === currentPage ? '#ffffff' : '#cbd5e1',
                      boxShadow: p === currentPage ? '0 4px 14px rgba(0, 114, 188, 0.35)' : 'none'
                    }}
                  >
                    {p}
                  </button>
                </React.Fragment>
              );
            })}

          {/* Sonraki Sayfa */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '8px 14px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '8px',
              color: currentPage === totalPages ? '#475569' : '#f8fafc',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
              fontSize: '13px',
              fontWeight: 600
            }}
          >
            <span>{isEn ? 'Next' : 'Sonraki'}</span>
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}

