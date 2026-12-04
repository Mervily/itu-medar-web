import React, { useEffect } from 'react';
import { X, Shield, Cookie } from 'lucide-react';
import { OFFICIAL_CENTER } from '../data/siteContent.js';

export function LegalModal({ type, lang = 'tr', onClose }) {
  useEffect(() => {
    if (!type) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [type, onClose]);

  if (!type) return null;

  const isEn = lang === 'en';
  const info = OFFICIAL_CENTER[lang];
  const isKvkk = type === 'kvkk';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        background: 'rgba(2, 12, 27, 0.82)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div
        className="glass-panel-elevated"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '760px',
          width: '100%',
          maxHeight: '85vh',
          overflowY: 'auto',
          padding: '28px',
          borderTop: isKvkk ? '4px solid #0072bc' : '4px solid #f59e0b',
          color: '#e2e8f0'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {isKvkk ? <Shield size={22} color="#38bdf8" aria-hidden="true" /> : <Cookie size={22} color="#fbbf24" aria-hidden="true" />}
            <h2 id="legal-modal-title" style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              {isKvkk
                ? isEn
                  ? 'Personal Data Protection (KVKK) Privacy Notice'
                  : '6698 Sayılı KVKK Aydınlatma Metni'
                : isEn
                  ? 'Cookie Policy & Notice'
                  : 'Çerez Bildirimi ve Politikası'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close dialog' : 'Pencereyi kapat'}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              color: '#ffffff',
              borderRadius: '8px',
              padding: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {isKvkk ? (
          <div style={{ fontSize: '13.5px', lineHeight: 1.75, color: '#cbd5e1', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p>
              <strong>{isEn ? '1. Data Controller:' : '1. Veri Sorumlusu:'}</strong>{' '}
              {isEn
                ? `In accordance with Law No. 6698 on the Protection of Personal Data (KVKK), your personal data are processed by Istanbul Technical University (ITU) as Data Controller through ${info.fullName} (MEDAR).`
                : `6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla İstanbul Teknik Üniversitesi (İTÜ) adına ${info.fullName} (MEDAR) tarafından aşağıda açıklanan kapsamda işlenmektedir.`}
            </p>
            <p>
              <strong>{isEn ? '2. Categories of Personal Data & Purposes:' : '2. İşlenen Kişisel Veriler ve İşleme Amaçları:'}</strong>{' '}
              {isEn
                ? 'Identity, contact, academic/professional background, CV documents, and inquiry details submitted via contact forms, scholarship/researcher applications, event registrations, or institutional correspondence are processed solely to evaluate applications, respond to academic/industry inquiries, coordinate R&D collaborations, and fulfill legal obligations.'
                : 'İletişim formu, araştırmacı/bursiyer başvuruları, etkinlik kayıtları, hizmet talepleri ve kurumsal yazışmalar kapsamında paylaştığınız kimlik, iletişim, eğitim/özgeçmiş (CV) ve talep bilgileri; başvuruların değerlendirilmesi, akademik/sanayi iş birliği süreçlerinin yürütülmesi, iletişim taleplerinizin yanıtlanması ve mevzuattan kaynaklanan yükümlülüklerin yerine getirilmesi amaçlarıyla sınırlı olarak işlenmektedir.'}
            </p>
            <p>
              <strong>{isEn ? '3. Legal Basis & Transfer:' : '3. Hukuki Sebep ve Aktarım:'}</strong>{' '}
              {isEn
                ? 'Data are processed based on KVKK Article 5/2 (legal obligations, establishment/performance of contract, legitimate interest) and explicit consent where required (e.g., team portraits or optional event photos). Data are not shared with third parties except authorized public institutions as mandated by law.'
                : 'Kişisel verileriniz KVKK m.5/2 kapsamındaki hukuki sebeplerle ve gerekli durumlarda açık rızanıza dayanılarak elektronik ortamda toplanmakta; kanunen yetkili kamu kurumları dışında üçüncü kişilerle paylaşılmamaktadır.'}
            </p>
            <p>
              <strong>{isEn ? '4. Your Rights Under Article 11:' : '4. KVKK Madde 11 Kapsamındaki Haklarınız:'}</strong>{' '}
              {isEn
                ? `You may exercise your rights to learn whether your personal data are processed, request correction/deletion, or object to processing by contacting ITU Data Protection Office at `
                : `KVKK'nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarınıza ilişkin başvurularınızı `}
              <a href={`mailto:${info.kvkkEmail}`} style={{ color: '#38bdf8', fontWeight: 600 }}>
                {info.kvkkEmail}
              </a>
              {isEn ? ' or in writing to Istanbul Technical University Rectorate.' : ' adresine veya İTÜ Rektörlüğü\'ne yazılı olarak iletebilirsiniz.'}
            </p>
          </div>
        ) : (
          <div style={{ fontSize: '13.5px', lineHeight: 1.75, color: '#cbd5e1', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p>
              <strong>{isEn ? '1. What Are Cookies?' : '1. Çerez Nedir?'}</strong>{' '}
              {isEn
                ? 'Cookies and local storage entries are small text records stored in your browser to ensure technical functionality, remember language preferences (TR/EN), and maintain accessibility settings.'
                : 'Çerezler ve tarayıcı yerel depolama kayıtları, web sitemizin teknik olarak güvenli ve kararlı çalışmasını sağlamak, dil tercihinizi (TR/EN) ve oturum/erişilebilirlik ayarlarınızı hatırlamak amacıyla kullanılan küçük metin kayıtlarıdır.'}
            </p>
            <p>
              <strong>{isEn ? '2. Types of Cookies Used:' : '2. Kullanılan Çerez Türleri:'}</strong>{' '}
              {isEn
                ? 'This website uses strictly necessary technical cookies and functional preference storage (such as TR/EN language selection and cookie notice acknowledgment). Third-party advertising or cross-site tracking cookies are not used.'
                : 'Web sitemizde yalnızca sitenin temel işlevleri için zorunlu teknik çerezler ile dil seçimi (TR/EN) ve çerez bildirimi onayını saklayan işlevsel tercih kayıtları kullanılmaktadır. Reklam veya üçüncü taraf izleme çerezleri kullanılmamaktadır.'}
            </p>
            <p>
              <strong>{isEn ? '3. Managing Preferences:' : '3. Çerez Tercihlerinin Yönetimi:'}</strong>{' '}
              {isEn
                ? 'You can clear or restrict cookies at any time through your browser settings. For personal data inquiries, contact '
                : 'Tarayıcı ayarlarınız üzerinden çerezleri dilediğiniz zaman silebilir veya kısıtlayabilirsiniz. Veri koruma talepleriniz için '}
              <a href={`mailto:${info.kvkkEmail}`} style={{ color: '#38bdf8', fontWeight: 600 }}>
                {info.kvkkEmail}
              </a>
              {isEn ? '.' : ' adresiyle iletişime geçebilirsiniz.'}
            </p>
          </div>
        )}

        <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
              border: 'none',
              borderRadius: '8px',
              color: '#ffffff',
              padding: '9px 20px',
              fontSize: '13.5px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {isEn ? 'Understood' : 'Anladım'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookieBanner({ lang = 'tr', onOpenPolicy }) {
  const [visible, setVisible] = React.useState(() => {
    try {
      return !localStorage.getItem('medar_cookie_consent_v1');
    } catch {
      return true;
    }
  });

  if (!visible) return null;

  const isEn = lang === 'en';

  const handleAccept = (mode) => {
    try {
      localStorage.setItem('medar_cookie_consent_v1', mode);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <aside
      aria-label={isEn ? 'Cookie Notice' : 'Çerez Bildirimi'}
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '16px',
        right: '16px',
        maxWidth: '920px',
        margin: '0 auto',
        zIndex: 8500,
        background: 'rgba(0, 20, 46, 0.96)',
        backdropFilter: 'blur(14px)',
        border: '1px solid rgba(56, 189, 248, 0.35)',
        borderRadius: '14px',
        padding: '16px 20px',
        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px'
      }}
    >
      <div style={{ flex: '1 1 360px', fontSize: '13px', color: '#cbd5e1', lineHeight: 1.6 }}>
        <strong style={{ color: '#ffffff' }}>
          {isEn ? 'Cookie & KVKK Notice: ' : 'Çerez ve KVKK Bildirimi: '}
        </strong>
        {isEn
          ? 'This institutional website uses strictly necessary technical and preference cookies to ensure accessibility and language settings.'
          : 'Bu kurumsal web sitesinde erişilebilirlik ve dil tercihlerinin korunması amacıyla yalnızca zorunlu teknik ve işlevsel çerezler kullanılmaktadır.'}{' '}
        <button
          type="button"
          onClick={() => onOpenPolicy('cookie')}
          style={{ background: 'none', border: 'none', color: '#38bdf8', textDecoration: 'underline', cursor: 'pointer', fontSize: '13px', padding: 0 }}
        >
          {isEn ? 'Cookie Policy' : 'Çerez Politikası'}
        </button>
        {' · '}
        <button
          type="button"
          onClick={() => onOpenPolicy('kvkk')}
          style={{ background: 'none', border: 'none', color: '#38bdf8', textDecoration: 'underline', cursor: 'pointer', fontSize: '13px', padding: 0 }}
        >
          {isEn ? 'KVKK Notice' : 'KVKK Aydınlatma Metni'}
        </button>
      </div>
      <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
        <button
          type="button"
          onClick={() => handleAccept('necessary')}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.22)',
            color: '#ffffff',
            padding: '8px 14px',
            borderRadius: '8px',
            fontSize: '12.5px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          {isEn ? 'Necessary Only' : 'Yalnızca Zorunlu'}
        </button>
        <button
          type="button"
          onClick={() => handleAccept('accepted')}
          style={{
            background: 'linear-gradient(135deg, #0072bc 0%, #0284c7 100%)',
            border: 'none',
            color: '#ffffff',
            padding: '8px 16px',
            borderRadius: '8px',
            fontSize: '12.5px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          {isEn ? 'Accept' : 'Kabul Et'}
        </button>
      </div>
    </aside>
  );
}

