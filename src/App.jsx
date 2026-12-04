import React, { useState, useEffect } from 'react';
import AdminPage from './pages/AdminPage.jsx';
import ArticlesSection from './components/ArticlesSection.jsx';
import MozaikNavbar from './components/MozaikNavbar.jsx';
import { LegalModal, CookieBanner } from './components/LegalModals.jsx';
import {
  OFFICIAL_CENTER,
  OFFICIAL_LINKS,
  RESEARCH_AREAS,
  HISTORY_MILESTONES,
  LABORATORIES,
  EQUIPMENT_INVENTORY,
  COLLABORATIONS,
  OTHER_OUTPUTS,
  LEADERSHIP_TEAM,
  DISCIPLINES,
  DISCIPLINES_EN
} from './data/siteContent.js';
import {
  GraduationCap,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  FlaskConical,
  Briefcase,
  Users,
  Layers,
  Mail,
  MapPin,
  FileText,
  Phone,
  Calendar,
  BookOpen,
  Scale,
  Building2,
  Wrench,
  Send,
  CheckCircle2,
  AlertCircle,
  Handshake,
  Award,
  Clock,
  Globe
} from 'lucide-react';

const FALLBACK_PROJECTS = [
  {
    id: 'fb-1',
    code: 'TUBITAK-1001-MPI',
    title_tr: 'Manyetik Parçacık Görüntüleme (MPI) İçin Yüksek Duyarlılıklı Ferrit Nanopartikül İzleyicilerin Geliştirilmesi',
    title_en: 'Development of High-Sensitivity Ferrite Nanoparticle Tracers for Magnetic Particle Imaging (MPI)',
    description_tr: 'Düşük konsantrasyonlarda dahi yüksek sinyal/gürültü oranı (SNR) sağlayan biyouyumlu çekirdek-kabuk süperparamanyetik nanoparçacık izleyicilerin sentezi, yüzey kaplaması ve MPI relaxometre karakterizasyonu.',
    description_en: 'Synthesis, biocompatible surface coating, and MPI relaxometer characterization of core-shell superparamagnetic nanoparticle tracers achieving high SNR at low concentrations.',
    coordinator: 'Prof. Dr. Nurcan DOĞAN',
    budget: 'TÜBİTAK 1001',
    start_date: '2024',
    end_date: '2027',
    status: 'active'
  },
  {
    id: 'fb-2',
    code: 'ITU-BAP-2024',
    title_tr: 'Yeni Nesil Medikal Tanı Cihazları ve Biyosensör Donanım Laboratuvarı Altyapısının Kurulması',
    title_en: 'Establishment of Next-Generation Medical Diagnostic Devices and Biosensor Hardware Laboratory Infrastructure',
    description_tr: 'İTÜ Ayazağa Yerleşkesi bünyesinde taşınabilir medikal tanı sistemleri ve MPI almaç bobinlerinin hassas test ve prototipleme altyapısının güçlendirilmesi.',
    description_en: 'Strengthening precision prototyping and testing infrastructure for portable medical diagnostics and MPI receive coils at ITU Ayazağa Campus.',
    coordinator: 'Prof. Dr. Nurcan DOĞAN',
    budget: 'İTÜ BAP Altyapı',
    start_date: '2024',
    end_date: '2026',
    status: 'active'
  },
  {
    id: 'fb-3',
    code: 'TUBITAK-1001-RELAX',
    title_tr: 'Manyetik Parçacık Görüntüleme (MPI) İçin Özgün Relaxometre Tasarımı ve Nanoparçacık Karakterizasyonu',
    title_en: 'Design of Original MPI Relaxometer and Nanoparticle Characterization for Magnetic Particle Imaging',
    description_tr: 'Süperparamanyetik nanoparçacıkların dinamik relaksasyon yanıtlarını yüksek doğrulukla ölçen Türkiye\'deki ilk özgün MPI Relaxometre sisteminin geliştirilmesi (JMMM).',
    description_en: 'Development of Türkiye\'s first original MPI Relaxometer system measuring dynamic relaxation of superparamagnetic nanoparticles with high accuracy (JMMM).',
    coordinator: 'Prof. Dr. Nurcan DOĞAN',
    budget: 'TÜBİTAK 1001',
    start_date: '2018',
    end_date: '2021',
    status: 'completed'
  },
  {
    id: 'fb-4',
    code: 'TUBITAK-1002-FFP',
    title_tr: 'Manyetik Parçacık Görüntüleme Tarayıcısı İçin Kalıcı ve Elektromıknatıslarla Seçim Alanı Üretilmesi',
    title_en: 'Generation of Selection Magnetic Field with Permanent and Electromagnets for MPI Scanners',
    description_tr: 'MPI tarayıcılarında manyetik alansız nokta (FFP) oluşturmak üzere hibrit kalıcı mıknatıs ve elektromıknatıs topolojilerinin geliştirilmesi ve deneysel doğrulanması.',
    description_en: 'Development and experimental validation of hybrid permanent magnet and electromagnet topologies for FFP generation in MPI scanners.',
    coordinator: 'Prof. Dr. Nurcan DOĞAN',
    budget: 'TÜBİTAK 1002',
    start_date: '2021',
    end_date: '2022',
    status: 'completed'
  }
];

const FALLBACK_POSTS = [
  {
    id: 'fp-1',
    type: 'announcement',
    title: 'TÜBİTAK 1001 ve Horizon Europe Projeleri Kapsamında Doktora & Post-Doc Araştırmacı Çağrısı',
    title_en: 'Call for Ph.D. & Postdoctoral Researchers under TÜBİTAK 1001 and Horizon Europe Projects',
    publish_date: '2026-11-01',
    location: 'İTÜ Ayazağa Yerleşkesi, MEDAR',
    location_en: 'ITU Ayazağa Campus, MEDAR',
    content: 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) bünyesinde yürütülen Manyetik Parçacık Görüntüleme (MPI), biyosensör donanımı ve teranostik biyomalzeme projelerinde görev alacak Doktora ve Doktora Sonrası (Post-Doc) araştırmacılar aranmaktadır.',
    content_en: 'ITU Medical Devices Application and Research Center (MEDAR) invites Ph.D. and Postdoctoral researchers to join ongoing projects in Magnetic Particle Imaging (MPI), biosensor hardware, and theranostic biomaterials.'
  },
  {
    id: 'fp-2',
    type: 'news',
    title: 'MEDAR Özgün MPI Relaxometre Laboratuvar Altyapısı İkinci Faz Kurulumu Tamamlandı',
    title_en: 'Phase II Setup Completed for MEDAR Original MPI Relaxometer Laboratory Infrastructure',
    publish_date: '2026-10-25',
    location: 'İTÜ MEDAR Laboratuvarı',
    location_en: 'ITU MEDAR Laboratory',
    content: 'Süperparamanyetik nanoparçacıkların dinamik relaksasyon ve harmonik spektrum analizlerini mikrosaniye hassasiyetinde gerçekleştiren özgün MPI Relaxometre sistemimizin ikinci faz kalibrasyon ve donanım güncellemesi tamamlanmıştır.',
    content_en: 'Phase II calibration and hardware upgrades have been completed for our indigenous MPI Relaxometer system, performing microsecond-precision dynamic relaxation and harmonic spectrum characterization of superparamagnetic nanoparticles.'
  },
  {
    id: 'fp-3',
    type: 'event',
    title: 'Biyomedikal Görüntüleme ve Manyetik Nanoteknoloji Çalıştayı 2026',
    title_en: 'Biomedical Imaging and Magnetic Nanotechnology Workshop 2026',
    publish_date: '2026-11-04',
    event_date: '2026-12-15 14:00',
    location: 'İTÜ SDKM Salon B / Hibrit Yayın',
    location_en: 'ITU SDKM Hall B / Hybrid Stream',
    content: 'Manyetik Parçacık Görüntüleme (MPI), manyetik hipertermi, biyosensörler ve yapay zekâ destekli tıbbi sinyal işleme konularının ele alınacağı uluslararası katılımlı çalıştayımız hibrit formatta gerçekleştirilecektir.',
    content_en: 'Our international hybrid workshop covering Magnetic Particle Imaging (MPI), magnetic hyperthermia, biosensors, and AI-assisted biomedical signal processing will bring together academic and industry researchers.'
  }
];

function getLocalizedPost(post, isEn) {
  if (!isEn) return post;
  const known = FALLBACK_POSTS.find((f) => f.title === post.title || (post.title && f.title.slice(0, 22) === post.title.slice(0, 22)));
  return {
    ...post,
    title: post.title_en || (known && known.title_en) || post.title,
    content: post.content_en || (known && known.content_en) || post.content,
    location: post.location_en || (known && known.location_en) || post.location
  };
}

function parseInitialTab() {
  const hash = (window.location.hash || '').replace(/^#/, '');
  if (!hash) return 'home';
  if (hash === 'scholar') return 'yayinlar:makaleler';
  if (hash === 'projeler') return 'arastirma-projeler:devam-eden';
  if (hash === 'ekibimiz') return 'yonetim:ekip';
  if (hash === 'arastirma') return 'arastirma-projeler:alanlar';
  return hash;
}

function App() {
  const [activeTab, setActiveTab] = useState(parseInitialTab);
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('medar_lang') === 'en' ? 'en' : 'tr';
    } catch {
      return 'tr';
    }
  });
  const [legalModal, setLegalModal] = useState(null); // 'kvkk' | 'cookie' | null

  const [projects, setProjects] = useState([]);
  const [posts, setPosts] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [projectFilter, setProjectFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [newsFilter, setNewsFilter] = useState('all'); // 'all' | 'announcement' | 'news' | 'event' | 'archive'

  // İletişim Formu State
  const [contactForm, setContactForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    kvkk_accepted: false
  });
  const [contactStatus, setContactStatus] = useState(null); // { type: 'success'|'error', text: string }
  const [contactSubmitting, setContactSubmitting] = useState(false);

  const isEn = lang === 'en';
  const info = OFFICIAL_CENTER[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = isEn
      ? 'ITU | Medical Devices Application and Research Center (MEDAR)'
      : 'İTÜ | Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)';
    try {
      localStorage.setItem('medar_lang', lang);
    } catch {
      // ignore
    }
  }, [lang, isEn]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(parseInitialTab());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const apiOrigin = window.location.port === '5173' ? 'http://localhost:5000' : '';

  useEffect(() => {
    fetch(`${apiOrigin}/api/projects`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.projects) && d.projects.length > 0) setProjects(d.projects);
      })
      .catch(() => {});

    fetch(`${apiOrigin}/api/posts`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.posts) && d.posts.length > 0) setPosts(d.posts);
      })
      .catch(() => {});

    fetch(`${apiOrigin}/api/team`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.members) && d.members.length > 0) setTeamMembers(d.members);
      })
      .catch(() => {});
  }, [apiOrigin]);

  const displayedProjects = projects.length > 0 ? projects : FALLBACK_PROJECTS;
  const displayedPosts = (posts.length > 0 ? posts : FALLBACK_POSTS).map((p) => getLocalizedPost(p, isEn));
  const displayedTeam = teamMembers.length > 0 ? teamMembers : LEADERSHIP_TEAM;

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    window.location.hash = `#${tabId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (tabId === 'arastirma-projeler:devam-eden') setProjectFilter('active');
    else if (tabId === 'arastirma-projeler:tamamlanan') setProjectFilter('completed');
    else if (tabId.startsWith('arastirma-projeler')) setProjectFilter('all');

    if (tabId === 'haberler:etkinlikler') setNewsFilter('event');
    else if (tabId === 'haberler:arsiv') setNewsFilter('archive');
    else if (tabId.startsWith('haberler')) setNewsFilter('all');
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus(null);
    if (!contactForm.kvkk_accepted) {
      setContactStatus({
        type: 'error',
        text: isEn
          ? 'Please acknowledge the KVKK Privacy Notice before submitting your message.'
          : 'Mesaj göndermeden önce KVKK Aydınlatma Metnini onaylamanız gerekmektedir.'
      });
      return;
    }

    setContactSubmitting(true);
    try {
      const res = await fetch(`${apiOrigin}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setContactStatus({
          type: 'success',
          text: isEn
            ? 'Your message has been received. We will respond via institutional e-mail shortly.'
            : data.message
        });
        setContactForm({ full_name: '', email: '', phone: '', subject: '', message: '', kvkk_accepted: false });
      } else {
        setContactStatus({ type: 'error', text: data.error || (isEn ? 'Submission failed.' : 'Gönderim sırasında hata oluştu.') });
      }
    } catch {
      setContactStatus({
        type: 'error',
        text: isEn
          ? `Server unreachable. Please send your inquiry directly to ${info.email}.`
          : `Sunucuya ulaşılamadı. Mesajınızı doğrudan ${info.email} adresine iletebilirsiniz.`
      });
    } finally {
      setContactSubmitting(false);
    }
  };

  const sectionPrefix = activeTab.split(':')[0];
  const subSection = activeTab.split(':')[1] || '';

  const pillBtnStyle = (active) => ({
    background: active ? 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)' : 'rgba(255, 255, 255, 0.06)',
    border: active ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid rgba(255, 255, 255, 0.14)',
    color: '#ffffff',
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer'
  });

  const filteredProjects = displayedProjects.filter((p) => {
    if (projectFilter === 'all') return true;
    return p.status === projectFilter;
  });

  const filteredPosts = displayedPosts.filter((p) => {
    if (newsFilter === 'all') return true;
    if (newsFilter === 'archive') {
      return p.publish_date && p.publish_date < '2026-11-01';
    }
    return p.type === newsFilter;
  });

  return (
    <div
      className="app-container"
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#070f1e', color: '#f8fafc' }}
    >
      {/* 1. STANDART 8 BAŞLIKLI ÜST MENÜ (Mevcut Renk Paleti Korunarak) */}
      <MozaikNavbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenAdmin={() => handleSelectTab('admin')}
        lang={lang}
        onToggleLang={handleToggleLang}
      />

      {/* 2. ANA İÇERİK ALANI */}
      <main id="main-content" tabIndex={-1} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* ======================================================== */}
        {/* A. YÖNETİCİ PANELİ                                       */}
        {/* ======================================================== */}
        {sectionPrefix === 'admin' ? (
          <div style={{ flex: 1 }}>
            <div style={{ padding: '12px 24px', background: 'rgba(0, 114, 188, 0.15)', borderBottom: '1px solid rgba(0, 114, 188, 0.25)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <span style={{ fontSize: '13px', color: '#38bdf8', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={18} aria-hidden="true" />
                {isEn ? 'Admin Mode Active (Content & Database Management)' : 'Yönetici Modu Aktif (İçerik & Veritabanı Yönetimi)'}
              </span>
              <button
                type="button"
                onClick={() => handleSelectTab('home')}
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  color: '#ffffff',
                  padding: '6px 14px',
                  borderRadius: '6px',
                  fontSize: '12.5px',
                  cursor: 'pointer'
                }}
              >
                &larr; {isEn ? 'Return to Website' : 'Web Sitesine Dön'}
              </button>
            </div>
            <AdminPage />
          </div>
        ) : sectionPrefix === 'hakkimizda' ? (
          /* ======================================================== */
          /* B. HAKKIMIZDA (Tarihçe, Misyon/Vizyon, Faaliyet, Mevzuat) */
          /* ======================================================== */
          <div style={{ flex: 1, padding: '36px 20px 64px 20px', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
            <div style={{ marginBottom: '26px' }}>
              <div style={{ display: 'inline-block', background: 'rgba(0, 114, 188, 0.15)', border: '1px solid rgba(0, 114, 188, 0.3)', color: '#38bdf8', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase' }}>
                {isEn ? 'About Us' : 'Hakkımızda'} · {info.typeLabel}
              </div>
              <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0' }}>
                {info.fullName}
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '15px', margin: 0, maxWidth: '880px', lineHeight: 1.65 }}>
                {isEn
                  ? 'Operating directly under Istanbul Technical University Rectorate as an official Application and Research Center (Uyg-Ar), MEDAR bridges fundamental physics, medical device engineering, AI signal processing, and theranostic biomaterials.'
                  : 'İstanbul Teknik Üniversitesi Rektörlüğü\'ne bağlı bir Uygulama ve Araştırma Merkezi (Uyg-Ar) olarak faaliyet gösteren MEDAR; temel fizikten kliniğe uzanan yenilikçi tıbbi cihaz, tanı ve tedavi teknolojileri geliştirmektedir.'}
              </p>
            </div>

            {/* Alt Sekme Hızlı Geçiş */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
              <button type="button" onClick={() => handleSelectTab('hakkimizda')} style={pillBtnStyle(!subSection)}>
                {isEn ? 'Overview' : 'Genel Bakış'}
              </button>
              <button type="button" onClick={() => handleSelectTab('hakkimizda:tarihce')} style={pillBtnStyle(subSection === 'tarihce')}>
                {isEn ? 'History' : 'Tarihçe ve Kuruluş'}
              </button>
              <button type="button" onClick={() => handleSelectTab('hakkimizda:misyon')} style={pillBtnStyle(subSection === 'misyon')}>
                {isEn ? 'Mission & Vision' : 'Misyon ve Vizyon'}
              </button>
              <button type="button" onClick={() => handleSelectTab('hakkimizda:faaliyet')} style={pillBtnStyle(subSection === 'faaliyet')}>
                {isEn ? 'Scope of Activities' : 'Faaliyet Alanları'}
              </button>
              <button type="button" onClick={() => handleSelectTab('hakkimizda:mevzuat')} style={pillBtnStyle(subSection === 'mevzuat')}>
                {isEn ? 'Legislation & Regulation' : 'Mevzuat (Yönetmelik)'}
              </button>
            </div>

            {/* Kurumsal Kimlik & Merkez Türü Özeti */}
            {(!subSection || subSection === 'misyon') && (
              <>
                <div className="glass-panel" style={{ padding: '26px', marginBottom: '24px', borderLeft: '4px solid #38bdf8' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                      {isEn ? 'Institutional Identity & Center Classification' : 'Kurumsal Kimlik ve Merkez Türü'}
                    </h2>
                    <span style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#6ee7b7', fontSize: '12px', fontWeight: 700, padding: '4px 12px', borderRadius: '20px' }}>
                      {info.typeLabel}
                    </span>
                  </div>
                  <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.8, margin: 0 }}>
                    {isEn
                      ? `${info.fullName} (MEDAR) is an official Application and Research Center (Uyg-Ar) established under the Rectorate of Istanbul Technical University pursuant to its Regulation published in the Official Gazette No. 30903 on September 29, 2019. Together with its multidisciplinary NurCanLab research group at the Department of Physics Engineering, the Center conducts R&D, prototype development, and university–industry–clinical collaborations.`
                      : `${info.fullName} (MEDAR), 29 Eylül 2019 tarihli ve 30903 sayılı Resmî Gazete'de yayımlanan yönetmelik uyarınca İstanbul Teknik Üniversitesi Rektörlüğü'ne bağlı olarak kurulmuş resmî bir Uygulama ve Araştırma Merkezi (Uyg-Ar)'dir. Fizik Mühendisliği Bölümü bünyesindeki disiplinlerarası NurCanLab araştırma grubuyla birlikte tıbbi cihaz geliştirme, prototipleme, test/karakterizasyon ve üniversite–sanayi–klinik iş birlikleri yürütmektedir.`}
                  </p>
                </div>

                {/* Misyon & Vizyon */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '22px', marginBottom: '28px' }}>
                  <div className="glass-panel" style={{ padding: '26px', borderTop: '4px solid #0072bc' }}>
                    <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>
                      {isEn ? 'Mission' : 'Misyonumuz'}
                    </h2>
                    <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.8, margin: 0 }}>
                      {isEn
                        ? 'To combine fundamental sciences with advanced engineering approaches to develop innovative, accessible, and high value-added solutions in medical devices, biosensors, Magnetic Particle Imaging (MPI) systems, and theranostic biomaterials, while training next-generation R&D leaders.'
                        : 'Temel bilimler ile ileri mühendislik yaklaşımlarını harmanlayarak; tıbbi cihazlar, biyosensörler, Manyetik Parçacık Görüntüleme (MPI) sistemleri ve yeni nesil teranostik biyomalzemeler alanında ülkemizin ve dünyanın sağlık teknolojileri ihtiyaçlarına yenilikçi, erişilebilir ve yüksek katma değerli çözümler geliştirmek; geleceğin bilim insanlarını ve AR-GE liderlerini yetiştirmektir.'}
                    </p>
                  </div>

                  <div className="glass-panel" style={{ padding: '26px', borderTop: '4px solid #f59e0b' }}>
                    <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>
                      {isEn ? 'Vision' : 'Vizyonumuz'}
                    </h2>
                    <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.8, margin: 0 }}>
                      {isEn
                        ? 'To become a globally recognized research center that translates scientific discoveries into patented medical technologies and clinical applications, pioneers indigenous high-tech healthcare products, and serves as a strong partner in international consortia such as Horizon Europe and MSCA.'
                        : 'Bilimsel keşifleri patentli teknolojilere ve klinik uygulamalara dönüştüren; sağlık alanında yerli ve yüksek teknolojili ürünlerin üretilmesine öncülük eden, Horizon Europe ve MSCA gibi uluslararası konsorsiyumlarda güçlü bir ortak olarak tanınan lider bir uygulama ve araştırma merkezi olmaktır.'}
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* Tarihçe */}
            {(!subSection || subSection === 'tarihce') && (
              <div className="glass-panel" style={{ padding: '28px', marginBottom: '28px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', marginBottom: '20px' }}>
                  {isEn ? 'History & Institutional Milestones' : 'Tarihçe ve Kuruluş Süreci'}
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {HISTORY_MILESTONES.map((m) => (
                    <div
                      key={m.year}
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '16px',
                        paddingBottom: '16px',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
                      }}
                    >
                      <div style={{ minWidth: '84px', fontSize: '20px', fontWeight: 800, color: m.accent }}>{m.year}</div>
                      <div style={{ flex: '1 1 280px', paddingLeft: '16px', borderLeft: `3px solid ${m.accent}` }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', margin: '0 0 6px 0' }}>
                          {isEn ? m.titleEn : m.titleTr}
                        </h3>
                        <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.7, margin: 0 }}>
                          {isEn ? m.descEn : m.descTr}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Faaliyet Alanları (Yönetmelik Madde 6) */}
            {(!subSection || subSection === 'faaliyet') && (
              <div className="glass-panel" style={{ padding: '28px', marginBottom: '28px', borderTop: '4px solid #10b981' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', marginBottom: '14px' }}>
                  {isEn ? 'Scope of Activities (Per Center Regulation)' : 'Merkez Faaliyet Alanları (Yönetmelik Uyarınca)'}
                </h2>
                <ul style={{ paddingLeft: '20px', color: '#cbd5e1', fontSize: '14px', lineHeight: 1.85, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '10px 28px' }}>
                  <li>{isEn ? 'Conducting national and international R&D projects in medical devices, biomedical imaging, and functional biomaterials.' : 'Tıbbi cihazlar, biyomedikal görüntüleme ve fonksiyonel biyomalzeme alanlarında ulusal ve uluslararası AR-GE projeleri yürütmek.'}</li>
                  <li>{isEn ? 'Developing indigenous prototypes, sensors, and diagnostic systems to reduce import dependency in healthcare technologies.' : 'Sağlık teknolojilerinde dışa bağımlılığı azaltacak yerli prototip, biyosensör ve tanı sistemleri geliştirmek.'}</li>
                  <li>{isEn ? 'Supporting laboratory-to-clinic translation, CE/regulatory preparedness, and commercialization processes.' : 'Laboratuvar ortamındaki teknolojilerin standart uyumu, klinik doğrulama ve ticarileştirme süreçlerine bilimsel destek sağlamak.'}</li>
                  <li>{isEn ? 'Building university–industry–public sector collaborations, technical consultancy, and laboratory characterization services.' : 'Üniversite–sanayi–kamu iş birliği ekosistemi kurmak; teknik danışmanlık ve laboratuvar karakterizasyon hizmetleri sunmak.'}</li>
                  <li>{isEn ? 'Organizing workshops, seminars, and graduate training programs to educate next-generation biomedical engineers and scientists.' : 'Sektörün ihtiyaç duyduğu nitelikli insan gücünü yetiştirmek üzere çalıştaylar, seminerler ve lisansüstü eğitim çalışmaları düzenlemek.'}</li>
                </ul>
              </div>
            )}

            {/* Mevzuat (Merkez Yönetmeliği) */}
            {(!subSection || subSection === 'mevzuat') && (
              <div className="glass-panel" style={{ padding: '28px', borderLeft: '4px solid #f59e0b' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <Scale size={22} color="#fbbf24" aria-hidden="true" />
                  <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                    {isEn ? 'Center Legislation & Regulation' : 'Mevzuat ve Merkez Yönetmeliği'}
                  </h2>
                </div>
                <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.8, marginBottom: '12px' }}>
                  <strong>{info.regulationTitle}</strong>, {info.regulationBasis}{' '}
                  {isEn
                    ? `and entered into force upon publication in the ${info.regulationRef}.`
                    : `uyarınca hazırlanarak ${info.regulationRef}'de yayımlanmıştır.`}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '20px' }}>
                  <div className="glass-card" style={{ padding: '14px' }}>
                    <div style={{ fontSize: '11.5px', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>{isEn ? 'Official Gazette' : 'Resmî Gazete Tarihi / Sayısı'}</div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>29.09.2019 / Sayı: 30903</div>
                  </div>
                  <div className="glass-card" style={{ padding: '14px' }}>
                    <div style={{ fontSize: '11.5px', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>{isEn ? 'Center Type' : 'Merkez Statüsü'}</div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#6ee7b7' }}>{info.typeLabel}</div>
                  </div>
                  <div className="glass-card" style={{ padding: '14px' }}>
                    <div style={{ fontSize: '11.5px', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>{isEn ? 'Governing Organs' : 'Yönetim Organları'}</div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#38bdf8' }}>{isEn ? 'Director, Executive Board, Advisory Board' : 'Müdür, Yönetim Kurulu, Danışma Kurulu'}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <a
                    href={OFFICIAL_LINKS.mevzuatGov}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                      color: '#ffffff',
                      padding: '9px 16px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      fontSize: '13px',
                      fontWeight: 700
                    }}
                  >
                    <span>{isEn ? 'Presidential Legislation Portal (mevzuat.gov.tr)' : 'Mevzuat Bilgi Sistemi (mevzuat.gov.tr)'}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={OFFICIAL_LINKS.resmiGazete}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      color: '#ffffff',
                      padding: '9px 16px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      fontSize: '13px',
                      fontWeight: 600
                    }}
                  >
                    <span>{isEn ? 'Official Gazette Archive (30903)' : 'Resmî Gazete Arşivi (30903)'}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={OFFICIAL_LINKS.ituYaziIsleri}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      color: '#ffffff',
                      padding: '9px 16px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      fontSize: '13px',
                      fontWeight: 600
                    }}
                  >
                    <span>{isEn ? 'ITU Regulations Archive' : 'İTÜ Yazı İşleri Yönetmelikler'}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        ) : sectionPrefix === 'yonetim' ? (
          /* ======================================================== */
          /* C. YÖNETİM VE EKİP (Müdür, Kurullar, Birimler, Ekip)      */
          /* ======================================================== */
          <div style={{ flex: 1, padding: '36px 20px 64px 20px', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
            <div style={{ marginBottom: '26px' }}>
              <div style={{ display: 'inline-block', background: 'rgba(0, 114, 188, 0.15)', border: '1px solid rgba(0, 114, 188, 0.3)', color: '#38bdf8', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase' }}>
                {isEn ? 'Governance & Team' : 'Yönetim ve Ekip'}
              </div>
              <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0' }}>
                {isEn ? 'Center Governance, Research Units & Team' : 'Merkez Yönetimi, Kurullar ve Araştırma Ekibi'}
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '15px', margin: 0, maxWidth: '850px', lineHeight: 1.65 }}>
                {isEn
                  ? 'Governing organs defined in the Center Regulation (Official Gazette No. 30903), multidisciplinary research units, and open researcher positions.'
                  : 'Merkez Yönetmeliği (30903 sayılı Resmî Gazete) uyarınca belirlenen yönetim organları, disiplinlerarası araştırma birimleri ve araştırmacı katılım fırsatları.'}
              </p>
            </div>

            {/* Alt Sekme Geçişleri */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
              <button type="button" onClick={() => handleSelectTab('yonetim')} style={pillBtnStyle(!subSection)}>
                {isEn ? 'All' : 'Tümü'}
              </button>
              <button type="button" onClick={() => handleSelectTab('yonetim:mudur')} style={pillBtnStyle(subSection === 'mudur')}>
                {isEn ? 'Director & Boards' : 'Merkez Müdürü ve Kurullar'}
              </button>
              <button type="button" onClick={() => handleSelectTab('yonetim:organizasyon')} style={pillBtnStyle(subSection === 'organizasyon')}>
                {isEn ? 'Organization' : 'Organizasyon Yapısı'}
              </button>
              <button type="button" onClick={() => handleSelectTab('yonetim:ekip')} style={pillBtnStyle(subSection === 'ekip')}>
                {isEn ? 'Team & Open Positions' : 'Ekip ve Açık Pozisyonlar'}
              </button>
            </div>

            {/* Merkez Yönetimi: Müdür ve Müdür Yardımcıları (Fotoğraflı & Biyografili) */}
            {(!subSection || subSection === 'mudur') && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', marginBottom: '28px' }}>
                  {displayedTeam.map((member, idx) => {
                    const accentColor = idx === 0 ? '#f59e0b' : idx === 1 ? '#0072bc' : '#10b981';
                    const tagsStr = isEn ? member.research_tags_en : member.research_tags_tr;
                    const tags = (tagsStr || '').split(',').map((t) => t.trim()).filter(Boolean);
                    const photoSrc = member.photo_url
                      ? (member.photo_url.startsWith('http') ? member.photo_url : `${apiOrigin}${member.photo_url}`)
                      : '/images/team/nurcan-dogan.jpg';
                    return (
                      <div
                        key={member.id || member.slug}
                        className="glass-panel medar-leader-panel"
                        style={{
                          padding: '26px',
                          borderLeft: `4px solid ${accentColor}`,
                          alignItems: 'start'
                        }}
                      >
                        <div>
                          <img
                            src={photoSrc}
                            alt={member.name}
                            style={{
                              width: '100%',
                              aspectRatio: '1 / 1',
                              objectFit: 'cover',
                              objectPosition: 'top center',
                              borderRadius: '12px',
                              border: `2px solid ${accentColor}`,
                              boxShadow: '0 8px 20px rgba(0,0,0,0.28)'
                            }}
                          />
                        </div>
                        <div>
                          <div style={{ fontSize: '11.5px', color: accentColor, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: '4px' }}>
                            {isEn ? member.role_en : member.role_tr}
                          </div>
                          <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff', margin: '0 0 4px 0' }}>
                            {member.name}
                          </h2>
                          <div style={{ fontSize: '13.5px', color: '#38bdf8', fontWeight: 600, marginBottom: '12px' }}>
                            {isEn ? member.department_en : member.department_tr}
                          </div>
                          <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.78, marginBottom: '14px' }}>
                            {isEn ? member.bio_en : member.bio_tr}
                          </p>
                          {tags.length > 0 && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                              {tags.map((tg) => (
                                <span
                                  key={tg}
                                  style={{
                                    background: 'rgba(255,255,255,0.06)',
                                    border: '1px solid rgba(255,255,255,0.14)',
                                    color: '#e2e8f0',
                                    fontSize: '11.5px',
                                    fontWeight: 600,
                                    padding: '4px 10px',
                                    borderRadius: '6px'
                                  }}
                                >
                                  {tg}
                                </span>
                              ))}
                            </div>
                          )}
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {member.email && (
                              <a
                                href={`mailto:${member.email}`}
                                style={{
                                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                                  background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                                  color: '#ffffff', padding: '8px 14px', borderRadius: '8px',
                                  textDecoration: 'none', fontSize: '12.5px', fontWeight: 700
                                }}
                              >
                                <Mail size={14} aria-hidden="true" />
                                <span>{member.email}</span>
                              </a>
                            )}
                            {member.akademi_url && (
                              <a
                                href={member.akademi_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                                  background: 'rgba(255, 255, 255, 0.08)',
                                  border: '1px solid rgba(255, 255, 255, 0.2)',
                                  color: '#38bdf8', padding: '8px 14px', borderRadius: '8px',
                                  textDecoration: 'none', fontSize: '12.5px', fontWeight: 600
                                }}
                              >
                                <span>{isEn ? 'ITU Akademi Profile' : 'İTÜ Akademi Profili'}</span>
                                <ExternalLink size={13} aria-hidden="true" />
                              </a>
                            )}
                            {member.scholar_url && (
                              <a
                                href={member.scholar_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                                  background: 'rgba(255, 255, 255, 0.08)',
                                  border: '1px solid rgba(255, 255, 255, 0.2)',
                                  color: '#fbbf24', padding: '8px 14px', borderRadius: '8px',
                                  textDecoration: 'none', fontSize: '12.5px', fontWeight: 600
                                }}
                              >
                                <span>Google Scholar</span>
                                <ExternalLink size={13} aria-hidden="true" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => handleSelectTab('yayinlar:makaleler')}
                              style={{
                                display: 'inline-flex', alignItems: 'center', gap: '6px',
                                background: 'rgba(16, 185, 129, 0.14)',
                                border: '1px solid rgba(16, 185, 129, 0.35)',
                                color: '#6ee7b7', padding: '8px 14px', borderRadius: '8px',
                                fontSize: '12.5px', fontWeight: 700, cursor: 'pointer'
                              }}
                            >
                              <span>{isEn ? 'Publications' : 'Makaleler'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Yönetmelik Gereği Kurul Yapısı */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginBottom: '28px' }}>
                  <div className="glass-panel" style={{ padding: '22px', borderTop: '4px solid #0072bc' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                      {isEn ? 'Director & Deputy Directors' : 'Müdür ve Müdür Yardımcıları'}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.7, margin: 0 }}>
                      {isEn
                        ? 'Appointed by the ITU Rector for a three-year term from among full-time faculty members active in medical device fields. Deputy Directors assist in coordinating R&D, laboratory, and institutional affairs.'
                        : 'Merkez Müdürü, merkezin faaliyet alanlarında çalışan İTÜ öğretim üyeleri arasından Rektör tarafından üç yıl için görevlendirilir. Müdür Yardımcıları, AR-GE ve laboratuvar operasyonlarının koordinasyonunda Müdüre destek verir.'}
                    </p>
                  </div>
                  <div className="glass-panel" style={{ padding: '22px', borderTop: '4px solid #10b981' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                      {isEn ? 'Executive Board (Yönetim Kurulu)' : 'Yönetim Kurulu'}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.7, margin: 0 }}>
                      {isEn
                        ? 'Chaired by the Center Director, the Executive Board determines strategic work plans, reviews annual activity reports, and decides on research project collaborations and resource allocation.'
                        : 'Merkez Müdürü başkanlığında görev yapan Yönetim Kurulu; merkezin çalışma programlarını belirler, yıllık faaliyet raporlarını değerlendirir ve araştırma iş birliği kararlarını alır.'}
                    </p>
                  </div>
                  <div className="glass-panel" style={{ padding: '22px', borderTop: '4px solid #8b5cf6' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                      {isEn ? 'Advisory Board (Danışma Kurulu)' : 'Danışma Kurulu'}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.7, margin: 0 }}>
                      {isEn
                        ? 'Composed of distinguished experts from academia, healthcare institutions, public bodies, and medical device industry to provide strategic recommendations.'
                        : 'Akademi, sağlık kurumları, kamu kuruluşları ve tıbbi cihaz sanayisinden uzman temsilcilerin katılımıyla merkezin stratejik yönelimlerine görüş ve öneri sunan istişare organıdır.'}
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* Organizasyon Şeması ve Araştırma Birimleri */}
            {(!subSection || subSection === 'organizasyon') && (
              <div className="glass-panel" style={{ padding: '28px', marginBottom: '28px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', marginBottom: '18px' }}>
                  {isEn ? 'Multidisciplinary Research Units' : 'Organizasyon ve Araştırma Birimleri'}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '18px', marginBottom: '20px' }}>
                  <div className="glass-card" style={{ padding: '20px', borderTop: '3px solid #0072bc' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#38bdf8', marginBottom: '8px' }}>
                      {isEn ? 'Medical Device & Hardware Unit' : 'Medikal Cihaz ve Donanım Birimi'}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.65, margin: 0 }}>
                      {isEn ? 'MPI scanners, selection/drive coils, embedded electronics, and sensor prototyping.' : 'MPI tarayıcıları, seçim/sürüş bobinleri, gömülü sistemler ve sensör tasarımı.'}
                    </p>
                  </div>
                  <div className="glass-card" style={{ padding: '20px', borderTop: '3px solid #10b981' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#6ee7b7', marginBottom: '8px' }}>
                      {isEn ? 'Signal Processing & AI Unit' : 'Sinyal İşleme ve Yapay Zekâ Birimi'}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.65, margin: 0 }}>
                      {isEn ? 'Image reconstruction, DSP filtering, deep learning, and clinical decision support.' : 'Görüntü rekonstrüksiyonu, sayısal sinyal işleme filtreleri ve derin öğrenme modelleri.'}
                    </p>
                  </div>
                  <div className="glass-card" style={{ padding: '20px', borderTop: '3px solid #8b5cf6' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#c4b5fd', marginBottom: '8px' }}>
                      {isEn ? 'Functional Biomaterials Unit' : 'Fonksiyonel Biyomalzeme Birimi'}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.65, margin: 0 }}>
                      {isEn ? 'SPION synthesis, surface engineering, cellular labeling, and theranostic agents.' : 'Nanoparçacık sentezi (SPION), yüzey mühendisliği, hücre işaretleme ve teranostik.'}
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {(isEn
                    ? ['Postdoctoral Researchers (Post-Doc)', 'Ph.D. Researchers', 'M.Sc. Thesis Researchers', 'Visiting International Researchers (TÜBİTAK 2221 / MSCA)']
                    : ['Doktora Sonrası Araştırmacılar (Post-Doc)', 'Doktora Araştırmacıları', 'Yüksek Lisans Tez Araştırmacıları', 'Uluslararası Konuk Araştırmacılar (TÜBİTAK 2221 / MSCA)']
                  ).map((role) => (
                    <span key={role} style={{ background: 'rgba(255, 255, 255, 0.06)', border: '1px solid rgba(255, 255, 255, 0.14)', borderRadius: '20px', padding: '6px 14px', fontSize: '12.5px', color: '#e2e8f0', fontWeight: 600 }}>
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Ekibimiz & Açık Pozisyonlar */}
            {(!subSection || subSection === 'ekip') && (
              <div className="glass-panel" style={{ padding: '28px', borderTop: '4px solid #f59e0b' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>
                  {isEn ? 'Open Researcher Positions & Fellowships' : 'Açık Araştırmacı Pozisyonları ve Burs Programları'}
                </h2>
                <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.75, marginBottom: '18px' }}>
                  {isEn
                    ? 'We invite motivated Ph.D. candidates and Postdoctoral researchers from interdisciplinary science and engineering backgrounds to join TÜBİTAK, Horizon Europe (MSCA), and ITU BAP funded projects at MEDAR.'
                    : 'TÜBİTAK, Horizon Europe (MSCA) ve İTÜ BAP destekli projelerimizde yer almak isteyen disiplinlerarası bilim ve mühendislik alanlarından Doktora ve Doktora Sonrası (Post-Doc) araştırmacı adaylarını ekibimize bekliyoruz.'}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                  {(isEn ? DISCIPLINES_EN : DISCIPLINES).map((d) => (
                    <span key={d} style={{ background: 'rgba(0, 114, 188, 0.16)', border: '1px solid rgba(56, 189, 248, 0.25)', color: '#cbd5e1', fontSize: '12px', fontWeight: 600, padding: '5px 12px', borderRadius: '20px' }}>
                      {d}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('iletisim')}
                    style={{
                      background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#ffffff',
                      padding: '10px 20px',
                      fontSize: '13.5px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {isEn ? 'Apply / Contact Center' : 'Başvuru ve İletişim Formuna Git'} &rarr;
                  </button>
                  <a
                    href={`mailto:${info.email}`}
                    style={{ color: '#fbbf24', fontSize: '13.5px', fontWeight: 600, textDecoration: 'none' }}
                  >
                    {isEn ? 'Send CV & Motivation Letter: ' : 'CV ve Niyet Mektubu: '} {info.email}
                  </a>
                </div>
              </div>
            )}
          </div>
        ) : sectionPrefix === 'arastirma-projeler' ? (
          /* ======================================================== */
          /* D. ARAŞTIRMA VE PROJELER (Alanlar, Projeler, İş Birlikleri) */
          /* ======================================================== */
          <div style={{ flex: 1, padding: '36px 20px 64px 20px', maxWidth: '1380px', margin: '0 auto', width: '100%' }}>
            <div style={{ marginBottom: '26px' }}>
              <div style={{ display: 'inline-block', background: 'rgba(0, 114, 188, 0.15)', border: '1px solid rgba(0, 114, 188, 0.3)', color: '#38bdf8', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase' }}>
                {isEn ? 'Research & Projects' : 'Araştırma ve Projeler'}
              </div>
              <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0' }}>
                {isEn ? 'Research Areas, Projects & Collaborations' : 'Araştırma Alanları, Projeler ve İş Birlikleri'}
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '15px', margin: 0, maxWidth: '860px', lineHeight: 1.65 }}>
                {isEn
                  ? 'Interdisciplinary R&D focus areas, ongoing and completed national/international projects, and academic, public, and industrial partnerships.'
                  : 'TÜBİTAK, İTÜ BAP ve uluslararası konsorsiyumlar tarafından desteklenen araştırma alanlarımız, devam eden/tamamlanan projelerimiz ve paydaş iş birliklerimiz.'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
              <button type="button" onClick={() => handleSelectTab('arastirma-projeler')} style={pillBtnStyle(!subSection)}>
                {isEn ? 'All' : 'Tümü'}
              </button>
              <button type="button" onClick={() => handleSelectTab('arastirma-projeler:alanlar')} style={pillBtnStyle(subSection === 'alanlar')}>
                {isEn ? 'Research Areas' : 'Araştırma Alanları'}
              </button>
              <button type="button" onClick={() => handleSelectTab('arastirma-projeler:devam-eden')} style={pillBtnStyle(subSection === 'devam-eden')}>
                {isEn ? 'Ongoing Projects' : 'Devam Eden Projeler'}
              </button>
              <button type="button" onClick={() => handleSelectTab('arastirma-projeler:tamamlanan')} style={pillBtnStyle(subSection === 'tamamlanan')}>
                {isEn ? 'Completed Projects' : 'Tamamlanan Projeler'}
              </button>
              <button type="button" onClick={() => handleSelectTab('arastirma-projeler:is-birlikleri')} style={pillBtnStyle(subSection === 'is-birlikleri')}>
                {isEn ? 'Collaborations' : 'İş Birlikleri'}
              </button>
            </div>

            {/* 1. Araştırma Alanları */}
            {(!subSection || subSection === 'alanlar') && (
              <section style={{ marginBottom: '36px' }} aria-label={isEn ? 'Research Areas' : 'Araştırma Alanları'}>
                <h2 style={{ fontSize: '21px', fontWeight: 800, color: '#ffffff', marginBottom: '18px' }}>
                  {isEn ? 'Core Research & Development Pillars' : 'Temel Araştırma ve Geliştirme Alanları'}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
                  {RESEARCH_AREAS.map((area) => (
                    <div key={area.id} className="glass-panel" style={{ padding: '24px', borderTop: `4px solid ${area.accent}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', marginBottom: '4px' }}>
                          {isEn ? area.titleEn : area.titleTr}
                        </h3>
                        <div style={{ fontSize: '12.5px', color: '#38bdf8', marginBottom: '12px', fontWeight: 600 }}>
                          {isEn ? area.subtitleEn : area.subtitleTr}
                        </div>
                        <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.7, marginBottom: '14px' }}>
                          {isEn ? area.descEn : area.descTr}
                        </p>
                        <ul style={{ paddingLeft: '18px', color: '#94a3b8', fontSize: '13px', lineHeight: 1.75, marginBottom: '16px' }}>
                          {(isEn ? area.bulletsEn : area.bulletsTr).map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '12px' }}>
                        {(isEn ? area.tagsEn : area.tagsTr).map((t) => (
                          <span key={t} style={{ background: 'rgba(255,255,255,0.06)', color: '#cbd5e1', fontSize: '11.5px', fontWeight: 600, padding: '3px 9px', borderRadius: '4px' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 2. Devam Eden & Tamamlanan Projeler */}
            {(!subSection || subSection === 'devam-eden' || subSection === 'tamamlanan') && (
              <section style={{ marginBottom: '36px' }} aria-label={isEn ? 'Projects' : 'Projeler'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
                  <h2 style={{ fontSize: '21px', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                    {projectFilter === 'active'
                      ? isEn ? 'Ongoing Research Projects' : 'Devam Eden Araştırma Projeleri'
                      : projectFilter === 'completed'
                        ? isEn ? 'Completed Research Projects' : 'Tamamlanan Araştırma Projeleri'
                        : isEn ? 'Ongoing & Completed Projects' : 'Devam Eden ve Tamamlanan Projeler'}
                  </h2>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button type="button" onClick={() => setProjectFilter('all')} style={pillBtnStyle(projectFilter === 'all')}>
                      {isEn ? 'All' : 'Tümü'} ({displayedProjects.length})
                    </button>
                    <button type="button" onClick={() => setProjectFilter('active')} style={pillBtnStyle(projectFilter === 'active')}>
                      {isEn ? 'Ongoing' : 'Devam Eden'}
                    </button>
                    <button type="button" onClick={() => setProjectFilter('completed')} style={pillBtnStyle(projectFilter === 'completed')}>
                      {isEn ? 'Completed' : 'Tamamlanan'}
                    </button>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
                  {filteredProjects.map((p) => (
                    <div
                      key={p.id}
                      className="glass-panel"
                      style={{
                        padding: '24px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        borderLeft: p.status === 'active' ? '4px solid #10b981' : '4px solid #64748b'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 700, color: '#38bdf8', background: 'rgba(56, 189, 248, 0.1)', padding: '3px 9px', borderRadius: '4px' }}>
                            {p.code}
                          </span>
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 700,
                              padding: '3px 10px',
                              borderRadius: '12px',
                              background: p.status === 'active' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(100, 116, 139, 0.25)',
                              color: p.status === 'active' ? '#6ee7b7' : '#cbd5e1'
                            }}
                          >
                            {p.status === 'active' ? (isEn ? 'Ongoing' : 'Devam Ediyor') : (isEn ? 'Completed' : 'Tamamlandı')}
                          </span>
                        </div>
                        <h3 style={{ fontSize: '16.5px', fontWeight: 700, color: '#ffffff', marginBottom: '8px', lineHeight: 1.45 }}>
                          {isEn ? (p.title_en || p.title_tr) : p.title_tr}
                        </h3>
                        <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.65, marginBottom: '14px' }}>
                          {isEn ? (p.description_en || p.description_tr) : p.description_tr}
                        </p>
                        <div style={{ fontSize: '12.5px', color: '#cbd5e1', display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '14px' }}>
                          <div><strong>{isEn ? 'Principal Investigator:' : 'Proje Yürütücüsü:'}</strong> {p.coordinator || info.directorName}</div>
                          {p.budget && <div><strong>{isEn ? 'Funding / Budget:' : 'Destek / Bütçe:'}</strong> {p.budget}</div>}
                          {(p.start_date || p.end_date) && (
                            <div><strong>{isEn ? 'Period:' : 'Dönem:'}</strong> {p.start_date} {p.end_date ? `– ${p.end_date}` : ''}</div>
                          )}
                        </div>
                      </div>

                      <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <button
                          type="button"
                          onClick={() => handleSelectTab('iletisim')}
                          style={{
                            background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                            border: 'none',
                            borderRadius: '6px',
                            color: '#ffffff',
                            padding: '7px 14px',
                            fontSize: '12.5px',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          {isEn ? 'Researcher / Collaboration Inquiry' : 'Bursiyer / İş Birliği Başvurusu'} &rarr;
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 3. İş Birlikleri (Akademik, Kamu, Sanayi) */}
            {(!subSection || subSection === 'is-birlikleri') && (
              <section aria-label={isEn ? 'Collaborations' : 'İş Birlikleri'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <Handshake size={22} color="#fbbf24" aria-hidden="true" />
                  <h2 style={{ fontSize: '21px', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                    {isEn ? 'Academic, Public & Industrial Collaborations' : 'Akademik, Kamu ve Sanayi İş Birlikleri'}
                  </h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
                  {COLLABORATIONS.map((c) => (
                    <div key={c.categoryTr} className="glass-panel" style={{ padding: '24px', borderTop: `4px solid ${c.accent}` }}>
                      <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#ffffff', marginBottom: '12px' }}>
                        {isEn ? c.categoryEn : c.categoryTr}
                      </h3>
                      <ul style={{ paddingLeft: '18px', color: '#cbd5e1', fontSize: '13.5px', lineHeight: 1.8, margin: 0 }}>
                        {(isEn ? c.itemsEn : c.itemsTr).map((it) => (
                          <li key={it} style={{ marginBottom: '6px' }}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : sectionPrefix === 'yayinlar' ? (
          /* ======================================================== */
          /* E. YAYINLAR VE ÇIKTILAR (Makaleler, Scholar, Rapor/Patent) */
          /* ======================================================== */
          <div style={{ flex: 1, padding: '36px 20px 64px 20px', maxWidth: '1380px', margin: '0 auto', width: '100%' }}>
            <div style={{ marginBottom: '26px' }}>
              <div style={{ display: 'inline-block', background: 'rgba(0, 114, 188, 0.15)', border: '1px solid rgba(0, 114, 188, 0.3)', color: '#38bdf8', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase' }}>
                {isEn ? 'Publications & Scientific Outputs' : 'Yayınlar ve Çıktılar'}
              </div>
              <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0' }}>
                {isEn ? 'Academic Publications, Technical Reports & Outputs' : 'Akademik Yayınlar, Raporlar, Patentler ve Diğer Çıktılar'}
              </h1>
              <p style={{ fontSize: '15px', color: '#94a3b8', maxWidth: '840px', margin: 0, lineHeight: 1.65 }}>
                {isEn
                  ? 'Peer-reviewed SCI/SCI-E journal articles with DOI links, live Google Scholar citation metrics, technical reports, hardware outputs, and institutional archives.'
                  : 'DOI ve kurumsal bağlantılarıyla birlikte SCI / SCI-E dergi makaleleri, canlı Google Scholar atıf metrikleri, teknik raporlar, donanım çıktıları ve fikri mülkiyet çalışmaları.'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
              <button type="button" onClick={() => handleSelectTab('yayinlar:makaleler')} style={pillBtnStyle(subSection !== 'raporlar-patentler')}>
                {isEn ? 'Articles & Google Scholar' : 'Makaleler & Google Scholar'}
              </button>
              <button type="button" onClick={() => handleSelectTab('yayinlar:raporlar-patentler')} style={pillBtnStyle(subSection === 'raporlar-patentler')}>
                {isEn ? 'Reports, Patents & Outputs' : 'Raporlar, Patentler ve Diğer Çıktılar'}
              </button>
            </div>

            {subSection === 'raporlar-patentler' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
                {OTHER_OUTPUTS.map((out) => (
                  <div key={out.titleTr} className="glass-panel" style={{ padding: '24px', borderLeft: '4px solid #0072bc', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                        <span style={{ background: 'rgba(0, 114, 188, 0.2)', color: '#38bdf8', fontSize: '11.5px', fontWeight: 700, padding: '3px 10px', borderRadius: '12px' }}>
                          {isEn ? out.typeEn : out.typeTr}
                        </span>
                        <span style={{ fontSize: '12px', color: '#fbbf24', fontWeight: 700 }}>{out.year}</span>
                      </div>
                      <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#ffffff', marginBottom: '8px', lineHeight: 1.4 }}>
                        {isEn ? out.titleEn : out.titleTr}
                      </h2>
                      <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.7, marginBottom: '16px' }}>
                        {isEn ? out.descEn : out.descTr}
                      </p>
                    </div>
                    <a
                      href={out.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: '#38bdf8',
                        fontSize: '13px',
                        fontWeight: 700,
                        textDecoration: 'none'
                      }}
                    >
                      <span>{out.linkLabel}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <ArticlesSection lang={lang} />
            )}
          </div>
        ) : sectionPrefix === 'altyapi' ? (
          /* ======================================================== */
          /* F. ALTYAPI VE HİZMETLER (Lablar, Cihazlar, Test/Başvuru)  */
          /* ======================================================== */
          <div style={{ flex: 1, padding: '36px 20px 64px 20px', maxWidth: '1380px', margin: '0 auto', width: '100%' }}>
            <div style={{ marginBottom: '26px' }}>
              <div style={{ display: 'inline-block', background: 'rgba(0, 114, 188, 0.15)', border: '1px solid rgba(0, 114, 188, 0.3)', color: '#38bdf8', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase' }}>
                {isEn ? 'Infrastructure & Services' : 'Altyapı ve Hizmetler'}
              </div>
              <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0' }}>
                {isEn ? 'Laboratories, Equipment Inventory & Technical Services' : 'Laboratuvarlar, Cihaz Envanteri ve Hizmet Başvurusu'}
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '15px', margin: 0, maxWidth: '860px', lineHeight: 1.65 }}>
                {isEn
                  ? 'Experimental laboratories, equipment capabilities, nanoparticle/hardware testing and technical consultancy services, and the institutional application workflow.'
                  : 'Deneysel laboratuvar altyapımız, cihaz ve kabiliyet envanterimiz, test/analiz ile teknik danışmanlık hizmetlerimiz ve kurumsal başvuru sürecimiz.'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
              <button type="button" onClick={() => handleSelectTab('altyapi')} style={pillBtnStyle(!subSection)}>
                {isEn ? 'All' : 'Tümü'}
              </button>
              <button type="button" onClick={() => handleSelectTab('altyapi:laboratuvarlar')} style={pillBtnStyle(subSection === 'laboratuvarlar')}>
                {isEn ? 'Laboratories' : 'Laboratuvarlar'}
              </button>
              <button type="button" onClick={() => handleSelectTab('altyapi:cihaz-envanteri')} style={pillBtnStyle(subSection === 'cihaz-envanteri')}>
                {isEn ? 'Equipment Inventory' : 'Cihaz ve Kabiliyetler'}
              </button>
              <button type="button" onClick={() => handleSelectTab('altyapi:test-danismanlik')} style={pillBtnStyle(subSection === 'test-danismanlik')}>
                {isEn ? 'Testing & Consulting' : 'Test, Analiz ve Danışmanlık'}
              </button>
              <button type="button" onClick={() => handleSelectTab('altyapi:basvuru')} style={pillBtnStyle(subSection === 'basvuru')}>
                {isEn ? 'Service Application' : 'Hizmet Başvurusu'}
              </button>
            </div>

            {/* Laboratuvarlar */}
            {(!subSection || subSection === 'laboratuvarlar') && (
              <section style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>
                  {isEn ? 'Research Laboratories' : 'Araştırma Laboratuvarlarımız'}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
                  {LABORATORIES.map((lab) => (
                    <div key={lab.titleTr} className="glass-panel" style={{ padding: '26px', borderTop: `4px solid ${lab.accent}` }}>
                      <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>
                        {isEn ? lab.titleEn : lab.titleTr}
                      </h3>
                      <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.75, marginBottom: '16px' }}>
                        {isEn ? lab.descEn : lab.descTr}
                      </p>
                      <ul style={{ paddingLeft: '18px', color: '#94a3b8', fontSize: '13px', lineHeight: 1.8, margin: 0 }}>
                        {(isEn ? lab.capabilitiesEn : lab.capabilitiesTr).map((cap) => (
                          <li key={cap}>{cap}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Cihaz ve Kabiliyet Envanteri */}
            {(!subSection || subSection === 'cihaz-envanteri') && (
              <section style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>
                  {isEn ? 'Equipment & Capability Inventory' : 'Cihaz ve Kabiliyet Envanteri'}
                </h2>
                <div className="glass-panel" style={{ padding: '20px', overflowX: 'auto' }}>
                  <table style={{ width: '100%', minWidth: '640px', borderCollapse: 'collapse' }} aria-label={isEn ? 'Equipment and capability inventory' : 'Cihaz ve kabiliyet envanteri tablosu'}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.14)', textAlign: 'left' }}>
                        <th scope="col" style={{ padding: '12px 14px', fontSize: '13px', color: '#38bdf8', fontWeight: 700 }}>{isEn ? 'Device / System' : 'Cihaz / Sistem Adı'}</th>
                        <th scope="col" style={{ padding: '12px 14px', fontSize: '13px', color: '#38bdf8', fontWeight: 700 }}>{isEn ? 'Capabilities & Purpose' : 'Kullanım Amacı ve Kabiliyet'}</th>
                        <th scope="col" style={{ padding: '12px 14px', fontSize: '13px', color: '#38bdf8', fontWeight: 700 }}>{isEn ? 'Status' : 'Durum'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {EQUIPMENT_INVENTORY.map((eq) => (
                        <tr key={eq.nameTr} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                          <td style={{ padding: '14px', fontWeight: 700, color: '#ffffff', fontSize: '13.5px' }}>{isEn ? eq.nameEn : eq.nameTr}</td>
                          <td style={{ padding: '14px', color: '#cbd5e1', fontSize: '13px', lineHeight: 1.65 }}>{isEn ? eq.purposeEn : eq.purposeTr}</td>
                          <td style={{ padding: '14px', whiteSpace: 'nowrap' }}>
                            <span style={{ background: 'rgba(255, 255, 255, 0.08)', border: `1px solid ${eq.badgeColor}`, color: '#ffffff', fontSize: '11.5px', fontWeight: 700, padding: '4px 10px', borderRadius: '12px' }}>
                              {isEn ? eq.statusEn : eq.statusTr}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Test/Analiz & Danışmanlık + Hizmet Başvuru Süreci */}
            {(!subSection || subSection === 'test-danismanlik' || subSection === 'basvuru') && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
                <div className="glass-panel" style={{ padding: '26px', borderTop: '4px solid #f59e0b' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <Wrench size={20} color="#fbbf24" aria-hidden="true" />
                    <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                      {isEn ? 'Testing, Analysis & Technical Consulting' : 'Test, Analiz ve Teknik Danışmanlık'}
                    </h2>
                  </div>
                  <ul style={{ paddingLeft: '18px', color: '#cbd5e1', fontSize: '13.5px', lineHeight: 1.85, margin: 0 }}>
                    <li>{isEn ? 'Dynamic magnetic relaxation and MPI tracer signal performance analysis (MPI Relaxometer)' : 'MPI Relaxometre ile manyetik nanoparçacık dinamik relaksasyon ve harmonik sinyal performansı testleri'}</li>
                    <li>{isEn ? 'Superparamagnetic nanoparticle surface modification and colloidal stability characterization' : 'Süperparamanyetik nanoparçacık yüzey modifikasyonu ve biyomedikal izleyici karakterizasyonu'}</li>
                    <li>{isEn ? 'Electromagnetic coil modeling (COMSOL), medical device hardware prototyping & embedded design consulting' : 'Elektromanyetik bobin simülasyonu (COMSOL), medikal cihaz donanım prototipleme ve gömülü sistem danışmanlığı'}</li>
                    <li>{isEn ? 'Biomedical signal processing, image reconstruction, and AI algorithm validation' : 'Biyomedikal sinyal işleme, görüntü rekonstrüksiyonu ve yapay zekâ algoritma doğrulama danışmanlığı'}</li>
                  </ul>
                </div>

                <div className="glass-panel" style={{ padding: '26px', borderTop: '4px solid #38bdf8' }}>
                  <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '12px' }}>
                    {isEn ? 'Service & Collaboration Application Process' : 'Hizmet ve Analiz Başvuru Süreci'}
                  </h2>
                  <ol style={{ paddingLeft: '20px', color: '#cbd5e1', fontSize: '13.5px', lineHeight: 1.85, marginBottom: '18px' }}>
                    <li><strong>{isEn ? 'Preliminary Request:' : 'Ön Talep:'}</strong> {isEn ? 'Submit sample/device specifications and analysis scope via the Contact Form or institutional e-mail.' : 'Numune, cihaz veya danışmanlık kapsamını İletişim Formu veya kurumsal e-posta üzerinden iletiniz.'}</li>
                    <li><strong>{isEn ? 'Technical Feasibility:' : 'Teknik Değerlendirme:'}</strong> {isEn ? 'Center experts review feasibility, calibration schedule, and safety requirements.' : 'Merkez uzmanları tarafından ölçüm uygunluğu, takvim ve güvenlik gereksinimleri değerlendirilir.'}</li>
                    <li><strong>{isEn ? 'Institutional Protocol:' : 'Kurumsal Planlama:'}</strong> {isEn ? 'Testing or R&D service is scheduled under ITU Revolving Fund / institutional collaboration procedures.' : 'İTÜ Döner Sermaye / kurumsal iş birliği prosedürleri çerçevesinde ölçüm veya danışmanlık süreci planlanır.'}</li>
                    <li><strong>{isEn ? 'Reporting:' : 'Raporlama:'}</strong> {isEn ? 'Verified experimental data and technical evaluation report are delivered to the applicant.' : 'Doğrulanmış ölçüm verileri ve teknik değerlendirme raporu başvuru sahibine sunulur.'}</li>
                  </ol>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('iletisim')}
                    style={{
                      background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#ffffff',
                      padding: '10px 18px',
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {isEn ? 'Submit Service Request' : 'Hizmet Başvurusu Oluştur'} &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : sectionPrefix === 'haberler' ? (
          /* ======================================================== */
          /* G. HABERLER VE ETKİNLİKLER (Tarih Sırası & Arşiv)        */
          /* ======================================================== */
          <div style={{ flex: 1, padding: '36px 20px 64px 20px', maxWidth: '1380px', margin: '0 auto', width: '100%' }}>
            <div style={{ marginBottom: '26px' }}>
              <div style={{ display: 'inline-block', background: 'rgba(0, 114, 188, 0.15)', border: '1px solid rgba(0, 114, 188, 0.3)', color: '#38bdf8', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase' }}>
                {isEn ? 'News & Events' : 'Haberler ve Etkinlikler'}
              </div>
              <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0' }}>
                {isEn ? 'Announcements, News, Workshops & Archive' : 'Duyurular, Haberler, Seminerler ve Etkinlik Arşivi'}
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '15px', margin: 0, maxWidth: '820px', lineHeight: 1.65 }}>
                {isEn
                  ? 'Chronologically ordered center announcements, scientific workshops, seminars, and archive records with visible publication dates.'
                  : 'Merkezimize ait tarih sıralı duyurular, bilimsel haberler, seminerler, çalıştaylar ve arşiv kayıtları.'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '26px' }}>
              <button type="button" onClick={() => setNewsFilter('all')} style={pillBtnStyle(newsFilter === 'all')}>
                {isEn ? 'All' : 'Tümü'} ({displayedPosts.length})
              </button>
              <button type="button" onClick={() => setNewsFilter('announcement')} style={pillBtnStyle(newsFilter === 'announcement')}>
                {isEn ? 'Announcements' : 'Duyurular'}
              </button>
              <button type="button" onClick={() => setNewsFilter('news')} style={pillBtnStyle(newsFilter === 'news')}>
                {isEn ? 'News' : 'Haberler'}
              </button>
              <button type="button" onClick={() => setNewsFilter('event')} style={pillBtnStyle(newsFilter === 'event')}>
                {isEn ? 'Seminars & Workshops' : 'Seminerler & Çalıştaylar'}
              </button>
              <button type="button" onClick={() => setNewsFilter('archive')} style={pillBtnStyle(newsFilter === 'archive')}>
                {isEn ? 'Archive' : 'Etkinlik Arşivi'}
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <article key={post.id} className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px' }}>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 700,
                            padding: '3px 10px',
                            borderRadius: '12px',
                            background: post.type === 'announcement' ? 'rgba(56, 189, 248, 0.2)' : post.type === 'event' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                            color: post.type === 'announcement' ? '#38bdf8' : post.type === 'event' ? '#fbbf24' : '#6ee7b7',
                            textTransform: 'uppercase'
                          }}
                        >
                          {post.type === 'announcement' ? (isEn ? 'Announcement' : 'Duyuru') : post.type === 'event' ? (isEn ? 'Event' : 'Etkinlik') : (isEn ? 'News' : 'Haber')}
                        </span>
                        <time dateTime={post.publish_date} style={{ fontSize: '12px', color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                          <Calendar size={13} aria-hidden="true" />
                          {post.publish_date}
                        </time>
                      </div>
                      <h2 style={{ fontSize: '17px', fontWeight: 700, color: '#ffffff', margin: '0 0 10px 0', lineHeight: 1.45 }}>
                        {post.title}
                      </h2>
                      <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.7, marginBottom: '12px' }}>
                        {post.content}
                      </p>
                    </div>
                    <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '12px', fontSize: '12.5px', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {post.event_date && (
                        <div><strong style={{ color: '#fbbf24' }}>{isEn ? 'Event Date:' : 'Etkinlik Tarihi:'}</strong> {post.event_date}</div>
                      )}
                      {post.location && (
                        <div><strong style={{ color: '#cbd5e1' }}>{isEn ? 'Location:' : 'Konum:'}</strong> {post.location}</div>
                      )}
                    </div>
                  </article>
                ))
              ) : (
                <div className="glass-panel" style={{ gridColumn: '1 / -1', padding: '32px', textAlign: 'center', color: '#94a3b8' }}>
                  {isEn ? 'No archived items in this filter yet.' : 'Bu filtrede kayıt bulunmamaktadır.'}
                </div>
              )}
            </div>
          </div>
        ) : sectionPrefix === 'iletisim' ? (
          /* ======================================================== */
          /* H. İLETİŞİM (Adres, E-posta, Telefon, Konum, Form + KVKK) */
          /* ======================================================== */
          <div style={{ flex: 1, padding: '36px 20px 64px 20px', maxWidth: '1320px', margin: '0 auto', width: '100%' }}>
            <div style={{ marginBottom: '28px' }}>
              <div style={{ display: 'inline-block', background: 'rgba(0, 114, 188, 0.15)', border: '1px solid rgba(0, 114, 188, 0.3)', color: '#38bdf8', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, marginBottom: '10px', textTransform: 'uppercase' }}>
                {isEn ? 'Contact' : 'İletişim'}
              </div>
              <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 32px)', fontWeight: 800, color: '#ffffff', margin: '0 0 10px 0' }}>
                {isEn ? 'Contact & Campus Location' : 'İletişim, Konum ve Başvuru Formu'}
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '15px', margin: 0, maxWidth: '820px', lineHeight: 1.65 }}>
                {isEn
                  ? 'Reach out to ITU Medical Devices Application and Research Center (MEDAR) for academic collaborations, R&D services, and graduate/postdoctoral applications.'
                  : 'Akademik ve sanayi iş birlikleri, laboratuvar hizmet talepleri ve araştırmacı başvuruları için bizimle iletişime geçebilirsiniz.'}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px' }}>
              {/* Sol Kolon: Resmî İletişim Bilgileri & Ulaşım */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="glass-panel" style={{ padding: '22px', borderLeft: '4px solid #0072bc' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <MapPin size={18} color="#38bdf8" aria-hidden="true" />
                    <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                      {isEn ? 'Institutional Address' : 'Yerleşke ve Resmî Adres'}
                    </h2>
                  </div>
                  <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.75, margin: '0 0 10px 0' }}>
                    <strong>{info.fullName}</strong><br />
                    {info.addressLine1}<br />
                    {info.addressLine2}<br />
                    {info.addressLine3}
                  </p>
                  <a
                    href={OFFICIAL_LINKS.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#38bdf8', fontSize: '13px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px', textDecoration: 'none' }}
                  >
                    <span>{isEn ? 'Open in Google Maps (ITU Ayazağa)' : 'Haritada Görüntüle (İTÜ Ayazağa Yerleşkesi)'}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>

                <div className="glass-panel" style={{ padding: '22px', borderLeft: '4px solid #f59e0b' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <Mail size={18} color="#fbbf24" aria-hidden="true" />
                    <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                      {isEn ? 'Institutional E-Mail & Phone' : 'Kurumsal E-Posta ve Telefon'}
                    </h2>
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.85 }}>
                    <div>
                      <strong>{isEn ? 'E-Mail:' : 'Kurumsal E-Posta:'}</strong>{' '}
                      <a href={`mailto:${info.email}`} style={{ color: '#38bdf8', fontWeight: 600, textDecoration: 'none' }}>{info.email}</a>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                      <Phone size={14} color="#6ee7b7" aria-hidden="true" />
                      <strong>{isEn ? 'Phone:' : 'Telefon:'}</strong>{' '}
                      <a href="tel:+902122853030" style={{ color: '#ffffff', textDecoration: 'none' }}>{info.phone}</a>
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>{info.phoneNote}</div>
                  </div>
                </div>

                <div className="glass-panel" style={{ padding: '22px', borderLeft: '4px solid #10b981' }}>
                  <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                    {isEn ? 'Campus Transportation' : 'Kampüse Ulaşım'}
                  </h2>
                  <p style={{ fontSize: '13.5px', color: '#cbd5e1', lineHeight: 1.75, margin: 0 }}>
                    {isEn
                      ? 'Metro: Take the M2 Yenikapı–Hacıosman metro line and exit at "İTÜ – Ayazağa" station for direct campus access. Appointments are recommended via e-mail prior to laboratory visits.'
                      : 'Metro: M2 Yenikapı–Hacıosman metro hattının "İTÜ – Ayazağa" durağında inerek kampüse doğrudan giriş yapabilirsiniz. Laboratuvar ziyaretleri için önceden e-posta ile randevu alınması önerilir.'}
                  </p>
                </div>
              </div>

              {/* Sağ Kolon: İletişim Formu (KVKK Aydınlatma Metni Bağlantılı) */}
              <div className="glass-panel" style={{ padding: '26px', borderTop: '4px solid #0072bc' }}>
                <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '6px' }}>
                  {isEn ? 'Institutional Contact Form' : 'Kurumsal İletişim Formu'}
                </h2>
                <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '18px' }}>
                  {isEn
                    ? 'Fields marked with * are required. Your submission is processed in accordance with Law No. 6698 (KVKK).'
                    : '* ile işaretli alanlar zorunludur. İletişim talepleriniz 6698 sayılı KVKK kapsamında işlenmektedir.'}
                </p>

                <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label htmlFor="contact-name" style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                      {isEn ? 'Full Name *' : 'Ad Soyad *'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="glass-input"
                      value={contactForm.full_name}
                      onChange={(e) => setContactForm({ ...contactForm, full_name: e.target.value })}
                      placeholder={isEn ? 'Your full name' : 'Adınız ve soyadınız'}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                    <div>
                      <label htmlFor="contact-email" style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                        {isEn ? 'E-Mail Address *' : 'E-Posta Adresi *'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        className="glass-input"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="ornek@itu.edu.tr"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                        {isEn ? 'Phone (Optional)' : 'Telefon (İsteğe bağlı)'}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        className="glass-input"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+90 5xx xxx xx xx"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                      {isEn ? 'Subject *' : 'Konu *'}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      className="glass-input"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      placeholder={isEn ? 'Collaboration / Testing Service / Researcher Application' : 'İş Birliği / Test Hizmeti / Araştırmacı Başvurusu'}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                      {isEn ? 'Message *' : 'Mesajınız *'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      className="glass-input"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder={isEn ? 'Please describe your request or inquiry...' : 'Talebinizi veya mesajınızı yazınız...'}
                    />
                  </div>

                  {/* KVKK Onay Kutusu + Aydınlatma Metni Bağlantısı */}
                  <div style={{ background: 'rgba(0, 114, 188, 0.1)', border: '1px solid rgba(56, 189, 248, 0.25)', borderRadius: '10px', padding: '12px 14px' }}>
                    <label htmlFor="contact-kvkk" style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.6, cursor: 'pointer' }}>
                      <input
                        id="contact-kvkk"
                        type="checkbox"
                        checked={contactForm.kvkk_accepted}
                        onChange={(e) => setContactForm({ ...contactForm, kvkk_accepted: e.target.checked })}
                        style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0 }}
                      />
                      <span>
                        <button
                          type="button"
                          onClick={() => setLegalModal('kvkk')}
                          style={{ background: 'none', border: 'none', color: '#38bdf8', textDecoration: 'underline', cursor: 'pointer', fontWeight: 700, padding: 0, fontSize: '12.5px' }}
                        >
                          {isEn ? 'KVKK Personal Data Protection Notice' : '6698 Sayılı KVKK Aydınlatma Metni'}
                        </button>{' '}
                        {isEn
                          ? 'has been read and acknowledged; I consent to the processing of my contact details to respond to my inquiry.'
                          : 'kapsamında kişisel verilerimin talebimin yanıtlanması amacıyla işlenmesini okudum ve onaylıyorum.'}
                      </span>
                    </label>
                  </div>

                  {contactStatus && (
                    <div
                      role="status"
                      style={{
                        padding: '12px 14px',
                        borderRadius: '8px',
                        fontSize: '13px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: contactStatus.type === 'success' ? 'rgba(16, 185, 129, 0.18)' : 'rgba(244, 63, 94, 0.18)',
                        border: `1px solid ${contactStatus.type === 'success' ? 'rgba(16, 185, 129, 0.4)' : 'rgba(244, 63, 94, 0.4)'}`,
                        color: contactStatus.type === 'success' ? '#6ee7b7' : '#fda4af'
                      }}
                    >
                      {contactStatus.type === 'success' ? <CheckCircle2 size={16} aria-hidden="true" /> : <AlertCircle size={16} aria-hidden="true" />}
                      <span>{contactStatus.text}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={contactSubmitting}
                    style={{
                      background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#ffffff',
                      padding: '11px 20px',
                      fontSize: '14px',
                      fontWeight: 700,
                      cursor: contactSubmitting ? 'wait' : 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                  >
                    <Send size={15} aria-hidden="true" />
                    <span>{contactSubmitting ? (isEn ? 'Sending...' : 'Gönderiliyor...') : (isEn ? 'Send Message' : 'Mesajı Gönder')}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        ) : (
          /* ======================================================== */
          /* I. ANA SAYFA (Kısa Tanıtım, Öne Çıkan Çalışmalar,        */
          /*    Haberler & Etkinlikler, Hızlı Bağlantılar)            */
          /* ======================================================== */
          <div style={{ flex: 1 }}>
            {/* HERO KAMPÜS BANNER */}
            <div
              style={{
                position: 'relative',
                minHeight: '480px',
                backgroundImage: 'url(/itu-giris-slider.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255, 255, 255, 0.15)'
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(0, 25, 56, 0.72) 0%, rgba(2, 18, 40, 0.90) 100%)',
                  zIndex: 1
                }}
              />

              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  maxWidth: '1380px',
                  margin: '0 auto',
                  padding: '60px 24px',
                  width: '100%'
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 255, 255, 0.15)', border: '1px solid rgba(255, 255, 255, 0.3)', color: '#fbbf24', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                  <Sparkles size={14} aria-hidden="true" />
                  {info.university} · {info.typeLabel}
                </div>

                <h1 style={{ fontSize: 'clamp(28px, 4.5vw, 44px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.2, margin: '0 0 16px 0', maxWidth: '960px' }}>
                  {info.fullName} ({info.acronym})
                </h1>

                <p style={{ fontSize: 'clamp(15px, 2vw, 17px)', color: '#e2e8f0', lineHeight: 1.7, maxWidth: '840px', margin: '0 0 28px 0' }}>
                  {isEn
                    ? 'Under the leadership of Center Director Prof. Dr. Nurcan DOĞAN, ITU MEDAR develops radiation-free Magnetic Particle Imaging (MPI) scanners, high-sensitivity biosensors, AI-assisted biomedical signal processing, and theranostic biomaterials.'
                    : 'Merkez Müdürü Prof. Dr. Nurcan DOĞAN liderliğinde; Manyetik Parçacık Görüntüleme (MPI) tarayıcıları, yüksek duyarlıklı biyosensörler, yapay zekâ destekli sinyal işleme ve yeni nesil teranostik biyomalzemeler alanında disiplinlerarası sağlık teknolojileri geliştiriyoruz.'}
                </p>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => handleSelectTab('yayinlar:makaleler')}
                    style={{
                      background: '#ffffff',
                      color: '#002855',
                      border: 'none',
                      padding: '12px 24px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)'
                    }}
                  >
                    <GraduationCap size={18} aria-hidden="true" />
                    <span>{isEn ? 'Publications & Outputs' : 'Yayınlar ve Çıktılar'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectTab('arastirma-projeler')}
                    style={{
                      background: 'rgba(255, 255, 255, 0.12)',
                      color: '#ffffff',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      padding: '12px 24px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backdropFilter: 'blur(8px)'
                    }}
                  >
                    <Briefcase size={18} aria-hidden="true" />
                    <span>{isEn ? 'Research & Projects' : 'Araştırma ve Projeler'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectTab('altyapi:basvuru')}
                    style={{
                      background: 'rgba(245, 158, 11, 0.2)',
                      color: '#fbbf24',
                      border: '1px solid rgba(245, 158, 11, 0.45)',
                      padding: '12px 22px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <Wrench size={17} aria-hidden="true" />
                    <span>{isEn ? 'Infrastructure & Services' : 'Altyapı ve Hizmet Başvurusu'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* ÖNE ÇIKAN ÇALIŞMALAR */}
            <section style={{ maxWidth: '1380px', margin: '44px auto', padding: '0 24px' }} aria-label={isEn ? 'Featured Research Areas' : 'Öne Çıkan Çalışmalar'}>
              <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#ffffff', margin: '0 0 8px 0' }}>
                  {isEn ? 'Featured Research & Focus Areas' : 'Öne Çıkan Çalışma Alanlarımız'}
                </h2>
                <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>
                  {isEn ? 'Multidisciplinary R&D ecosystem bridging fundamental physics to clinical applications' : 'Temel fizikten kliniğe uzanan çok disiplinli tıbbi cihaz AR-GE ekosistemi'}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                <div className="glass-panel" style={{ padding: '24px', borderTop: '4px solid #0072bc' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(0, 114, 188, 0.2)', color: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                    <Layers size={22} aria-hidden="true" />
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                    {isEn ? 'Magnetic Particle Imaging (MPI)' : 'Manyetik Parçacık Görüntüleme (MPI)'}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>
                    {isEn ? 'Radiation-free, high spatial/temporal resolution MPI scanners and original relaxometer hardware systems.' : 'Radyasyonsuz, yüksek zamansal ve uzaysal çözünürlüklü MPI tarayıcıları ve özgün relaxometre donanım tasarımları.'}
                  </p>
                </div>

                <div className="glass-panel" style={{ padding: '24px', borderTop: '4px solid #10b981' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.2)', color: '#6ee7b7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                    <FlaskConical size={22} aria-hidden="true" />
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                    {isEn ? 'Theranostic Biomaterials' : 'Teranostik Biyomalzemeler'}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>
                    {isEn ? 'Surface-functionalized SPION and spinel ferrite nanoparticles for targeted diagnosis and magnetic hyperthermia.' : 'Yüzey modifikasyonlu SPION ve spinel ferrit nanoparçacıklar ile hedefe yönelik tanı ve manyetik hipertermi.'}
                  </p>
                </div>

                <div className="glass-panel" style={{ padding: '24px', borderTop: '4px solid #f59e0b' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                    <Sparkles size={22} aria-hidden="true" />
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                    {isEn ? 'Biosensors & Artificial Intelligence' : 'Biyosensörler ve Yapay Zekâ'}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>
                    {isEn ? 'Point-of-care microfluidic biosensors and deep-learning image reconstruction & clinical decision algorithms.' : 'Erken teşhis için taşınabilir biyosensörler, derin öğrenme tabanlı görüntü rekonstrüksiyon algoritmaları.'}
                  </p>
                </div>

                <div className="glass-panel" style={{ padding: '24px', borderTop: '4px solid #ec4899' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(236, 72, 153, 0.2)', color: '#f472b6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                    <Users size={22} aria-hidden="true" />
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                    {info.directorRole}: {info.directorName}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>
                    {isEn ? 'Professor at ITU Department of Physics Engineering; former Postdoctoral Researcher at UC Berkeley & LBNL.' : 'İTÜ Fen-Edebiyat Fakültesi Fizik Mühendisliği Bölümü Öğretim Üyesi; UC Berkeley ve LBNL eski araştırmacısı.'}
                  </p>
                </div>
              </div>
            </section>

            {/* HIZLI BAĞLANTILAR (PDF Bölüm 2 - Ana Sayfa Temel Bileşeni) */}
            <section style={{ maxWidth: '1380px', margin: '40px auto', padding: '0 24px' }} aria-label={isEn ? 'Quick Links' : 'Hızlı Bağlantılar'}>
              <div className="glass-panel" style={{ padding: '26px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '8px' }}>
                  <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                    {isEn ? 'Quick Institutional Links' : 'Hızlı Bağlantılar'}
                  </h2>
                  <span style={{ fontSize: '12.5px', color: '#94a3b8' }}>
                    {isEn ? 'Direct access to core center resources' : 'Temel merkez kaynaklarına doğrudan erişim'}
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                  {[
                    { icon: Scale, labelTr: 'Merkez Yönetmeliği (Mevzuat)', labelEn: 'Center Regulation', tab: 'hakkimizda:mevzuat', color: '#fbbf24' },
                    { icon: Building2, labelTr: 'Yönetim ve Ekip', labelEn: 'Governance & Team', tab: 'yonetim', color: '#38bdf8' },
                    { icon: FlaskConical, labelTr: 'Laboratuvarlar & Cihazlar', labelEn: 'Labs & Equipment', tab: 'altyapi:cihaz-envanteri', color: '#6ee7b7' },
                    { icon: Wrench, labelTr: 'Test / Analiz Başvurusu', labelEn: 'Service Application', tab: 'altyapi:basvuru', color: '#f472b6' },
                    { icon: BookOpen, labelTr: 'SCI Yayınlar & Scholar', labelEn: 'Publications & Scholar', tab: 'yayinlar:makaleler', color: '#c4b5fd' },
                    { icon: Mail, labelTr: 'İletişim & Konum', labelEn: 'Contact & Location', tab: 'iletisim', color: '#38bdf8' }
                  ].map((ql) => {
                    const Icon = ql.icon;
                    return (
                      <button
                        key={ql.tab}
                        type="button"
                        onClick={() => handleSelectTab(ql.tab)}
                        className="glass-card"
                        style={{
                          padding: '14px 16px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          color: '#ffffff',
                          fontSize: '13.5px',
                          fontWeight: 600,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <Icon size={18} color={ql.color} aria-hidden="true" />
                        <span>{isEn ? ql.labelEn : ql.labelTr}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* HABERLER VE ETKİNLİKLER */}
            <section style={{ maxWidth: '1380px', margin: '40px auto 64px auto', padding: '0 24px' }} aria-label={isEn ? 'Latest News and Events' : 'Haberler ve Etkinlikler'}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#ffffff', margin: '0 0 6px 0' }}>
                    {isEn ? 'News & Events' : 'Haberler ve Etkinlikler'}
                  </h2>
                  <p style={{ color: '#94a3b8', fontSize: '13.5px', margin: 0 }}>
                    {isEn ? 'Latest center updates, announcements, and workshops' : 'Merkezimizden güncel duyurular, haberler ve etkinlikler'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectTab('haberler')}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#38bdf8',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {isEn ? 'View All & Archive' : 'Tümünü ve Arşivi Gör'} &rarr;
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
                {displayedPosts.slice(0, 3).map((post) => (
                  <article key={post.id} className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '3px 10px',
                          borderRadius: '12px',
                          background: post.type === 'announcement' ? 'rgba(56, 189, 248, 0.2)' : post.type === 'event' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                          color: post.type === 'announcement' ? '#38bdf8' : post.type === 'event' ? '#fbbf24' : '#6ee7b7',
                          textTransform: 'uppercase'
                        }}
                      >
                        {post.type === 'announcement' ? (isEn ? 'Announcement' : 'Duyuru') : post.type === 'event' ? (isEn ? 'Event' : 'Etkinlik') : (isEn ? 'News' : 'Haber')}
                      </span>
                      <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#ffffff', margin: '12px 0 8px 0', lineHeight: 1.45 }}>
                        {post.title}
                      </h3>
                      <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>
                        {post.content ? (post.content.length > 155 ? post.content.substring(0, 155) + '...' : post.content) : ''}
                      </p>
                    </div>
                    <time dateTime={post.publish_date} style={{ fontSize: '12px', color: '#94a3b8', marginTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.06)', paddingTop: '10px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={13} aria-hidden="true" />
                      {post.publish_date}
                    </time>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* 3. KURUMSAL FOOTER (Resmî Ad, Sosyal Medya, KVKK/Çerez, Güncelleme Sorumlusu) */}
      <footer style={{ background: '#00142e', borderTop: '1px solid rgba(255, 255, 255, 0.08)', padding: '32px 24px 24px 24px', fontSize: '13px', color: '#94a3b8' }}>
        <div style={{ maxWidth: '1380px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '22px' }}>
          <div>
            <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '14px', marginBottom: '8px' }}>
              {info.fullName} ({info.acronym})
            </div>
            <p style={{ margin: '0 0 8px 0', lineHeight: 1.65, fontSize: '12.5px' }}>
              {info.addressLine1}<br />
              {info.addressLine2}<br />
              {info.addressLine3}
            </p>
            <div style={{ fontSize: '12.5px' }}>
              <a href={`mailto:${info.email}`} style={{ color: '#38bdf8', textDecoration: 'none' }}>{info.email}</a>
              {' · '}
              <a href="tel:+902122853030" style={{ color: '#cbd5e1', textDecoration: 'none' }}>{info.phone}</a>
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '13.5px', marginBottom: '8px' }}>
              {isEn ? 'Institutional Navigation' : 'Kurumsal Bağlantılar'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px' }}>
              <button type="button" onClick={() => handleSelectTab('hakkimizda:mevzuat')} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', textAlign: 'left', padding: 0 }}>
                {isEn ? 'Center Regulation (Official Gazette 30903)' : 'Merkez Yönetmeliği (Resmî Gazete 30903)'}
              </button>
              <button type="button" onClick={() => handleSelectTab('yonetim')} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', textAlign: 'left', padding: 0 }}>
                {isEn ? 'Governance & Team' : 'Yönetim ve Ekip'}
              </button>
              <button type="button" onClick={() => handleSelectTab('altyapi')} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', textAlign: 'left', padding: 0 }}>
                {isEn ? 'Infrastructure & Services' : 'Altyapı ve Hizmetler'}
              </button>
              <button type="button" onClick={() => handleSelectTab('haberler')} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', textAlign: 'left', padding: 0 }}>
                {isEn ? 'News & Events' : 'Haberler ve Etkinlikler'}
              </button>
              <button type="button" onClick={() => handleSelectTab('admin')} style={{ background: 'none', border: 'none', color: '#38bdf8', cursor: 'pointer', textAlign: 'left', padding: 0 }}>
                {isEn ? 'Admin Panel' : 'Yönetici Paneli'}
              </button>
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '13.5px', marginBottom: '8px' }}>
              {isEn ? 'Legal, Accessibility & ITU Social Media' : 'Yasal Bilgilendirme ve İTÜ Sosyal Medya'}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '12px', fontSize: '12.5px' }}>
              <button type="button" onClick={() => setLegalModal('kvkk')} style={{ background: 'none', border: 'none', color: '#38bdf8', textDecoration: 'underline', cursor: 'pointer', padding: 0 }}>
                {isEn ? 'KVKK Privacy Notice' : 'KVKK Aydınlatma Metni'}
              </button>
              <button type="button" onClick={() => setLegalModal('cookie')} style={{ background: 'none', border: 'none', color: '#38bdf8', textDecoration: 'underline', cursor: 'pointer', padding: 0 }}>
                {isEn ? 'Cookie Policy' : 'Çerez Politikası'}
              </button>
              <a href={OFFICIAL_LINKS.ituKurumsalKimlik} target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', textDecoration: 'underline' }}>
                {isEn ? 'ITU Brand Guidelines' : 'İTÜ Kurumsal Kimlik'}
              </a>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '12px' }}>
              {OFFICIAL_LINKS.social.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={isEn ? s.nameEn : s.name}
                  style={{
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    color: '#cbd5e1',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    textDecoration: 'none'
                  }}
                >
                  {isEn ? s.nameEn : s.name.replace(' (İTÜ)', '')}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '1380px', margin: '0 auto', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '12px', color: '#64748b' }}>
          <div>
            &copy; {new Date().getFullYear()} {info.fullName} ({info.acronym}).
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <span>
              <Clock size={12} aria-hidden="true" style={{ verticalAlign: 'middle', marginRight: '4px' }} />
              {isEn ? `Content Responsibility: ${info.contentOwner} · Updated: ${info.lastUpdated}` : `İçerik Sorumlusu: ${info.contentOwner} · Güncelleme: ${info.lastUpdated}`}
            </span>
          </div>
        </div>
      </footer>

      {/* KVKK & ÇEREZ MODALLARI + ÇEREZ BİLDİRİMİ */}
      <LegalModal type={legalModal} lang={lang} onClose={() => setLegalModal(null)} />
      <CookieBanner lang={lang} onOpenPolicy={(t) => setLegalModal(t)} />
    </div>
  );
}

export default App;
