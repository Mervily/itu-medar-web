import React, { useState } from 'react';
import {
  Home,
  Info,
  BookOpen,
  FlaskConical,
  Briefcase,
  Package,
  Bell,
  Phone,
  ChevronDown,
  Globe,
  Menu,
  X,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

export default function Navbar({ activeTab, onSelectTab, lang, onToggleLang, onOpenAdmin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const menuItems = [
    {
      id: 'home',
      label: 'Ana Sayfa',
      labelEn: 'Home',
      icon: Home,
      hasDropdown: false
    },
    {
      id: 'corporate',
      label: 'Kurumsal',
      labelEn: 'Corporate',
      icon: Info,
      hasDropdown: true,
      subItems: [
        { id: 'misyon', label: 'Misyon, Vizyon ve Değerlerimiz', labelEn: 'Mission & Vision' },
        { id: 'tarihce', label: 'Tarihçe ve Kuruluş', labelEn: 'History' },
        { id: 'organizasyon', label: 'Organizasyon Şeması', labelEn: 'Organization Chart' },
        { id: 'team', label: 'Ekibimiz & Açık Pozisyonlar', labelEn: 'Our Team' }
      ]
    },
    {
      id: 'research',
      label: 'Odak Araştırma',
      labelEn: 'Research Focus',
      icon: BookOpen,
      hasDropdown: true,
      subItems: [
        { id: 'fields', label: 'Temel Çalışma Alanlarımız', labelEn: 'Research Areas' },
        { id: 'mpi', label: 'Manyetik Parçacık Görüntüleme (MPI)', labelEn: 'Magnetic Particle Imaging' },
        { id: 'signal', label: 'Biyomedikal Sinyal İşleme & Yapay Zekâ', labelEn: 'Signal Processing & AI' },
        { id: 'biomaterials', label: 'Fonksiyonel Teranostik Biyomalzemeler', labelEn: 'Theranostic Biomaterials' }
      ]
    },
    {
      id: 'infrastructure',
      label: 'Altyapı',
      labelEn: 'Infrastructure',
      icon: FlaskConical,
      hasDropdown: true,
      subItems: [
        { id: 'labs', label: 'Araştırma Laboratuvarlarımız', labelEn: 'Research Labs' },
        { id: 'devices', label: 'Cihaz & Ekipman Envanteri', labelEn: 'Equipment Inventory' }
      ]
    },
    {
      id: 'projects',
      label: 'Projeler',
      labelEn: 'Projects',
      icon: Briefcase,
      hasDropdown: true,
      subItems: [
        { id: 'active_projects', label: 'Devam Eden Projeler', labelEn: 'Ongoing Projects' },
        { id: 'completed_projects', label: 'Tamamlanan Projeler', labelEn: 'Completed Projects' },
        { id: 'apply_project', label: 'Bursiyer / Araştırmacı Başvurusu', labelEn: 'Open Applications' }
      ]
    },
    {
      id: 'services',
      label: 'Hizmetler',
      labelEn: 'Services',
      icon: Package,
      hasDropdown: true,
      subItems: [
        { id: 'consulting', label: 'Akademik Danışmanlık & Analiz', labelEn: 'Consulting & Analysis' },
        { id: 'lab_services', label: 'Ölçüm & Karakterizasyon Hizmetleri', labelEn: 'Lab Services' }
      ]
    },
    {
      id: 'current',
      label: 'Güncel',
      labelEn: 'News & Pubs',
      icon: Bell,
      hasDropdown: true,
      subItems: [
        { id: 'publications', label: 'SCI / SCI-E Makaleler & Yayınlar', labelEn: 'SCI / SCI-E Publications' },
        { id: 'scholar', label: 'Google Scholar İndeksi & Atıflar', labelEn: 'Google Scholar Profile' },
        { id: 'news', label: 'Haberler & Duyurular', labelEn: 'News & Announcements' }
      ]
    },
    {
      id: 'contact',
      label: 'İletişim',
      labelEn: 'Contact',
      icon: Phone,
      hasDropdown: false
    }
  ];

  const handleItemClick = (item, subItem = null) => {
    if (onSelectTab) {
      onSelectTab(subItem ? `${item.id}:${subItem.id}` : item.id);
    }
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'linear-gradient(90deg, #021838 0%, #062854 50%, #001f47 100%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        width: '100%',
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'space-between',
          padding: '0 16px',
          minHeight: '52px'
        }}
      >
        {/* DESKTOP NAV LIST */}
        <div
          className="medar-desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'stretch',
            flexWrap: 'nowrap',
            overflowX: 'auto',
            scrollbarWidth: 'none'
          }}
        >
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || (activeTab && activeTab.startsWith(`${item.id}:`));
            const isDropdownOpen = openDropdown === item.id;

            return (
              <div
                key={item.id}
                style={{ position: 'relative', display: 'flex', alignItems: 'stretch' }}
                onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.id)}
                onMouseLeave={() => item.hasDropdown && setOpenDropdown(null)}
              >
                <button
                  onClick={() => handleItemClick(item)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '0 14px',
                    minHeight: '52px',
                    background: isActive ? 'rgba(255, 255, 255, 0.16)' : 'transparent',
                    color: '#ffffff',
                    border: 'none',
                    borderBottom: isActive ? '3px solid #ffffff' : '3px solid transparent',
                    cursor: 'pointer',
                    fontSize: '13.5px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    letterSpacing: '0.2px',
                    transition: 'all 0.18s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <Icon size={16} strokeWidth={2.2} style={{ opacity: 0.95 }} />
                  <span>{lang === 'EN' ? item.labelEn : item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown
                      size={13}
                      strokeWidth={2.5}
                      style={{
                        marginLeft: '1px',
                        opacity: 0.75,
                        transform: isDropdownOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease'
                      }}
                    />
                  )}
                </button>

                {/* DROPDOWN MENU */}
                {item.hasDropdown && isDropdownOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      minWidth: '250px',
                      background: '#041c3b',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '0 0 8px 8px',
                      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)',
                      padding: '6px 0',
                      zIndex: 2000
                    }}
                  >
                    {item.subItems.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleItemClick(item, sub)}
                        style={{
                          width: '100%',
                          display: 'block',
                          textAlign: 'left',
                          padding: '10px 18px',
                          background: 'transparent',
                          border: 'none',
                          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                          color: '#e2e8f0',
                          fontSize: '13px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          transition: 'background 0.15s ease, color 0.15s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(0, 114, 188, 0.25)';
                          e.currentTarget.style.color = '#ffffff';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.color = '#e2e8f0';
                        }}
                      >
                        {lang === 'EN' ? sub.labelEn : sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* RIGHT SIDE: LANGUAGE TOGGLE & ADMIN SHORTCUT */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* TR | EN Toggle */}
          <button
            onClick={onToggleLang}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              borderRadius: '6px',
              color: '#ffffff',
              padding: '6px 12px',
              fontSize: '12.5px',
              fontWeight: 700,
              letterSpacing: '0.6px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.18)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
            }}
            title="Dili Değiştir / Switch Language"
          >
            <span style={{ color: lang === 'TR' ? '#38bdf8' : '#94a3b8' }}>TR</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>|</span>
            <span style={{ color: lang === 'EN' ? '#38bdf8' : '#94a3b8' }}>EN</span>
          </button>

          {/* Admin Panel Hızlı Geçiş Butonu */}
          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              style={{
                background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                border: 'none',
                borderRadius: '6px',
                color: '#ffffff',
                padding: '6px 14px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                boxShadow: '0 2px 8px rgba(0, 114, 188, 0.35)',
                whiteSpace: 'nowrap'
              }}
              title="Yönetici Paneline Git"
            >
              <ShieldCheck size={14} />
              <span>Yönetici Paneli</span>
            </button>
          )}

          {/* MOBILE BURGER TOGGLE */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="medar-mobile-burger"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#ffffff',
              padding: '8px',
              cursor: 'pointer',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="Menü"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div
          style={{
            background: '#041c3b',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '12px 16px 20px 16px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}
        >
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || (activeTab && activeTab.startsWith(`${item.id}:`));
            return (
              <div key={item.id} style={{ marginBottom: '8px' }}>
                <button
                  onClick={() => handleItemClick(item)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: isActive ? 'rgba(0, 114, 188, 0.25)' : 'transparent',
                    color: isActive ? '#38bdf8' : '#ffffff',
                    border: 'none',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon size={16} />
                    {lang === 'EN' ? item.labelEn : item.label}
                  </span>
                  {item.hasDropdown && <ChevronDown size={14} />}
                </button>

                {item.hasDropdown && (
                  <div style={{ paddingLeft: '24px', marginTop: '4px' }}>
                    {item.subItems.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleItemClick(item, sub)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '7px 10px',
                          background: 'transparent',
                          border: 'none',
                          color: '#94a3b8',
                          fontSize: '13px',
                          cursor: 'pointer'
                        }}
                      >
                        • {lang === 'EN' ? sub.labelEn : sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* CSS For Mobile Responsive */}
      <style>{`
        @media (max-width: 900px) {
          .medar-desktop-nav {
            display: none !important;
          }
          .medar-mobile-burger {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
}

