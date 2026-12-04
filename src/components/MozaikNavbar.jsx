import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, ShieldCheck, Globe } from 'lucide-react';

export default function MozaikNavbar({ activeTab, onSelectTab, onOpenAdmin, lang = 'tr', onToggleLang }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // PDF Bölüm 2: Önerilen 8 Başlıklı Standart Ana Menü Yapısı
  const navItems = [
    {
      id: 'home',
      labelTr: 'Ana Sayfa',
      labelEn: 'Home',
      hasDropdown: false
    },
    {
      id: 'hakkimizda',
      labelTr: 'Hakkımızda',
      labelEn: 'About Us',
      hasDropdown: true,
      subItems: [
        { id: 'tarihce', labelTr: 'Tarihçe ve Kuruluş', labelEn: 'History & Establishment' },
        { id: 'misyon', labelTr: 'Misyon ve Vizyon', labelEn: 'Mission & Vision' },
        { id: 'faaliyet', labelTr: 'Faaliyet Alanları', labelEn: 'Scope of Activities' },
        { id: 'mevzuat', labelTr: 'Mevzuat (Merkez Yönetmeliği)', labelEn: 'Legislation & Regulation' }
      ]
    },
    {
      id: 'yonetim',
      labelTr: 'Yönetim ve Ekip',
      labelEn: 'Governance & Team',
      hasDropdown: true,
      subItems: [
        { id: 'mudur', labelTr: 'Merkez Müdürü ve Yönetim Organları', labelEn: 'Director & Governing Boards' },
        { id: 'organizasyon', labelTr: 'Organizasyon ve Araştırma Birimleri', labelEn: 'Organization & Research Units' },
        { id: 'ekip', labelTr: 'Ekibimiz ve Açık Pozisyonlar', labelEn: 'Team & Open Positions' }
      ]
    },
    {
      id: 'arastirma-projeler',
      labelTr: 'Araştırma ve Projeler',
      labelEn: 'Research & Projects',
      hasDropdown: true,
      subItems: [
        { id: 'alanlar', labelTr: 'Araştırma Alanları', labelEn: 'Research Areas' },
        { id: 'devam-eden', labelTr: 'Devam Eden Projeler', labelEn: 'Ongoing Projects' },
        { id: 'tamamlanan', labelTr: 'Tamamlanan Projeler', labelEn: 'Completed Projects' },
        { id: 'is-birlikleri', labelTr: 'İş Birlikleri (Akademik / Kamu / Sanayi)', labelEn: 'Collaborations & Partners' }
      ]
    },
    {
      id: 'yayinlar',
      labelTr: 'Yayınlar ve Çıktılar',
      labelEn: 'Publications & Outputs',
      hasDropdown: true,
      subItems: [
        { id: 'makaleler', labelTr: 'Makaleler & Google Scholar', labelEn: 'Articles & Google Scholar' },
        { id: 'raporlar-patentler', labelTr: 'Raporlar, Patentler ve Diğer Çıktılar', labelEn: 'Reports, Patents & Datasets' }
      ]
    },
    {
      id: 'altyapi',
      labelTr: 'Altyapı ve Hizmetler',
      labelEn: 'Infrastructure & Services',
      hasDropdown: true,
      subItems: [
        { id: 'laboratuvarlar', labelTr: 'Laboratuvarlar', labelEn: 'Laboratories' },
        { id: 'cihaz-envanteri', labelTr: 'Cihaz ve Kabiliyet Envanteri', labelEn: 'Equipment & Capabilities' },
        { id: 'test-danismanlik', labelTr: 'Test, Analiz ve Danışmanlık', labelEn: 'Testing, Analysis & Consulting' },
        { id: 'basvuru', labelTr: 'Hizmet Başvuru Süreci', labelEn: 'Service Application Process' }
      ]
    },
    {
      id: 'haberler',
      labelTr: 'Haberler ve Etkinlikler',
      labelEn: 'News & Events',
      hasDropdown: true,
      subItems: [
        { id: 'tumu', labelTr: 'Duyurular ve Haberler', labelEn: 'Announcements & News' },
        { id: 'etkinlikler', labelTr: 'Seminerler ve Çalıştaylar', labelEn: 'Seminars & Workshops' },
        { id: 'arsiv', labelTr: 'Etkinlik Arşivi', labelEn: 'Events Archive' }
      ]
    },
    {
      id: 'iletisim',
      labelTr: 'İletişim',
      labelEn: 'Contact',
      hasDropdown: false
    }
  ];

  const handleNavClick = (itemId, subId = null) => {
    if (onSelectTab) {
      if (subId) {
        onSelectTab(`${itemId}:${subId}`);
      } else {
        onSelectTab(itemId);
      }
    }
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={navRef}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'rgba(0, 25, 56, 0.94)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.35)',
        width: '100%',
        fontFamily: "'Source Sans Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      {/* WCAG 2.2: İçeriğe Atla Bağlantısı */}
      <a href="#main-content" className="skip-to-content">
        {lang === 'en' ? 'Skip to main content' : 'Ana içeriğe atla'}
      </a>

      <div
        style={{
          maxWidth: '1480px',
          margin: '0 auto',
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '72px',
          gap: '8px'
        }}
      >
        {/* SOL: RESMİ İTÜ / MEDAR LOGOSU (Tek bağlantı, anlamlı alt metni) */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          aria-label={
            lang === 'en'
              ? 'ITU Medical Devices Application and Research Center (MEDAR) Home'
              : 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) Ana Sayfa'
          }
          style={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
            padding: '4px 0',
            background: 'transparent',
            border: 'none',
            flexShrink: 0,
            textAlign: 'left'
          }}
        >
          <img
            src="/medar-logo-tr.png"
            alt={
              lang === 'en'
                ? 'Istanbul Technical University Medical Devices Application and Research Center (MEDAR) Official Logo'
                : 'İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) Resmî Logosu'
            }
            style={{
              height: '44px',
              maxWidth: '100%',
              objectFit: 'contain',
              display: 'block'
            }}
            onError={(e) => {
              e.target.style.display = 'none';
              if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div style={{ display: 'none', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: '#0072bc', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '16px' }}>
              İTÜ
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '800', color: '#ffffff', letterSpacing: '0.4px', lineHeight: 1.2 }}>
                TIBBİ CİHAZLAR
              </div>
              <div style={{ fontSize: '10.5px', color: '#93c5fd', letterSpacing: '0.2px' }}>
                UYGULAMA ve ARAŞTIRMA MERKEZİ (MEDAR)
              </div>
            </div>
          </div>
        </button>

        {/* ORTA / SAĞ: STANDART 8 BAŞLIKLI YATAY MENÜ */}
        <nav
          aria-label={lang === 'en' ? 'Primary Navigation' : 'Ana Menü'}
          className="mozaik-desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            flexWrap: 'nowrap'
          }}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id || (activeTab && activeTab.startsWith(`${item.id}:`));
            const isDropdownOpen = openDropdown === item.id;
            const label = lang === 'en' ? item.labelEn : item.labelTr;

            return (
              <div
                key={item.id}
                style={{ position: 'relative' }}
                onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.id)}
                onMouseLeave={() => item.hasDropdown && setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  onFocus={() => item.hasDropdown && setOpenDropdown(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-expanded={item.hasDropdown ? isDropdownOpen : undefined}
                  aria-haspopup={item.hasDropdown ? 'true' : undefined}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: isActive ? '#38bdf8' : '#ffffff',
                    padding: '10px 6px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px',
                    letterSpacing: '0.1px',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.18s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#38bdf8';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = '#ffffff';
                  }}
                >
                  <span>{label}</span>
                  {item.hasDropdown && (
                    <ChevronDown
                      size={12}
                      strokeWidth={2.5}
                      aria-hidden="true"
                      style={{
                        opacity: 0.75,
                        transform: isDropdownOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease'
                      }}
                    />
                  )}
                  {isActive && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        bottom: '2px',
                        left: '9px',
                        right: '9px',
                        height: '2px',
                        background: '#38bdf8',
                        borderRadius: '2px'
                      }}
                    />
                  )}
                </button>

                {/* Açılır Menü */}
                {item.hasDropdown && isDropdownOpen && (
                  <div
                    role="menu"
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      minWidth: '250px',
                      background: '#001938',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '0 0 6px 6px',
                      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)',
                      padding: '6px 0',
                      zIndex: 2000
                    }}
                  >
                    {item.subItems.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleNavClick(item.id, sub.id)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '10px 16px',
                          background: activeTab === `${item.id}:${sub.id}` ? 'rgba(0, 114, 188, 0.22)' : 'transparent',
                          border: 'none',
                          color: activeTab === `${item.id}:${sub.id}` ? '#38bdf8' : '#e2e8f0',
                          fontSize: '13px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          display: 'block',
                          borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                          transition: 'background 0.15s ease, color 0.15s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(0, 114, 188, 0.25)';
                          e.currentTarget.style.color = '#38bdf8';
                        }}
                        onMouseLeave={(e) => {
                          const subActive = activeTab === `${item.id}:${sub.id}`;
                          e.currentTarget.style.background = subActive ? 'rgba(0, 114, 188, 0.22)' : 'transparent';
                          e.currentTarget.style.color = subActive ? '#38bdf8' : '#e2e8f0';
                        }}
                      >
                        {lang === 'en' ? sub.labelEn : sub.labelTr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* TR | EN Dil Değiştirici (Doğrudan TR veya EN Seçilebilir) */}
          {onToggleLang && (
            <div
              role="group"
              aria-label={lang === 'en' ? 'Language selector' : 'Dil seçimi'}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                borderRadius: '6px',
                padding: '3px 6px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                marginLeft: '6px',
                whiteSpace: 'nowrap'
              }}
            >
              <Globe size={13} color="#94a3b8" aria-hidden="true" style={{ marginRight: '2px' }} />
              <button
                type="button"
                onClick={() => lang !== 'tr' && onToggleLang()}
                aria-pressed={lang === 'tr'}
                aria-label="Türkçe"
                style={{
                  background: lang === 'tr' ? 'rgba(56, 189, 248, 0.22)' : 'transparent',
                  border: 'none',
                  borderRadius: '4px',
                  color: lang === 'tr' ? '#38bdf8' : '#94a3b8',
                  padding: '3px 6px',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                TR
              </button>
              <span style={{ color: 'rgba(255, 255, 255, 0.3)', fontSize: '11px' }}>|</span>
              <button
                type="button"
                onClick={() => lang !== 'en' && onToggleLang()}
                aria-pressed={lang === 'en'}
                aria-label="English"
                style={{
                  background: lang === 'en' ? 'rgba(56, 189, 248, 0.22)' : 'transparent',
                  border: 'none',
                  borderRadius: '4px',
                  color: lang === 'en' ? '#38bdf8' : '#94a3b8',
                  padding: '3px 6px',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                EN
              </button>
            </div>
          )}

          {/* Yönetici Paneli Butonu */}
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              style={{
                background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                border: 'none',
                borderRadius: '6px',
                color: '#ffffff',
                padding: '7px 12px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                marginLeft: '6px',
                boxShadow: '0 2px 10px rgba(0, 114, 188, 0.35)',
                whiteSpace: 'nowrap'
              }}
              title={lang === 'en' ? 'Open Admin Panel' : 'Yönetici Paneline Geç'}
            >
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{lang === 'en' ? 'Admin' : 'Panel'}</span>
            </button>
          )}
        </nav>

        {/* MOBİL SAĞ KONTROLLER (TR|EN + Hamburger) */}
        <div className="mozaik-mobile-controls" style={{ display: 'none', alignItems: 'center', gap: '8px' }}>
          {onToggleLang && (
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch to Turkish' : 'İngilizceye geç'}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '6px',
                color: '#ffffff',
                padding: '6px 10px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {lang === 'tr' ? 'EN' : 'TR'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? (lang === 'en' ? 'Close menu' : 'Menüyü Kapat') : (lang === 'en' ? 'Open menu' : 'Menüyü Aç')}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              padding: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {mobileOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* MOBİL MENÜ ÇEKMECESİ */}
      {mobileOpen && (
        <nav
          aria-label={lang === 'en' ? 'Mobile Navigation' : 'Mobil Menü'}
          style={{
            background: '#001938',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '12px 20px 24px 20px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id || (activeTab && activeTab.startsWith(`${item.id}:`));
            return (
              <div key={item.id} style={{ marginBottom: '6px' }}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 12px',
                    background: isActive ? 'rgba(0, 114, 188, 0.25)' : 'transparent',
                    color: isActive ? '#38bdf8' : '#ffffff',
                    border: 'none',
                    fontSize: '14.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRadius: '6px'
                  }}
                >
                  <span>{lang === 'en' ? item.labelEn : item.labelTr}</span>
                  {item.hasDropdown && <ChevronDown size={14} aria-hidden="true" />}
                </button>

                {item.hasDropdown && (
                  <div style={{ paddingLeft: '20px', marginTop: '4px' }}>
                    {item.subItems.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => handleNavClick(item.id, sub.id)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '7px 10px',
                          background: 'transparent',
                          border: 'none',
                          color: '#cbd5e1',
                          fontSize: '13px',
                          cursor: 'pointer',
                          display: 'block'
                        }}
                      >
                        • {lang === 'en' ? sub.labelEn : sub.labelTr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {onOpenAdmin && (
            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', marginTop: '12px', paddingTop: '12px' }}>
              <button
                type="button"
                onClick={() => {
                  onOpenAdmin();
                  setMobileOpen(false);
                }}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#ffffff',
                  padding: '10px 14px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <ShieldCheck size={16} aria-hidden="true" />
                <span>{lang === 'en' ? 'Admin Panel' : 'Yönetici Paneli'}</span>
              </button>
            </div>
          )}
        </nav>
      )}

      {/* Responsive Medya Sorgusu */}
      <style>{`
        @media (max-width: 1200px) {
          .mozaik-desktop-nav {
            display: none !important;
          }
          .mozaik-mobile-controls {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
