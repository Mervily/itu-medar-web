const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'mozaik_icerikler');

const PHOTOS = {
  nurcan: '/images/librariesprovider191/default-album/nurcan-dogan.jpg',
  abdulhalim: '/images/librariesprovider191/default-album/abdulhalim-kilic.png',
  aytekin: '/images/librariesprovider191/default-album/aytekin-uzunoglu.png'
};

function wrapBilingual(trHtml, enHtml) {
  return `<div class="medar-tr">\n${trHtml.trim()}\n</div>\n<!-- MEDAR_EN_START -->\n<div class="medar-en" style="display:none;" lang="en">\n${enHtml.trim()}\n</div>\n`;
}

function hero(eyebrow, title, desc) {
  return `
<div class="mdr-hero">
  <div class="mdr-eyebrow">${eyebrow}</div>
  <h1>${title}</h1>
  <p>${desc}</p>
</div>`;
}

// ============================================================================
// 01. ANA SAYFA (/ ve /anasayfa)
// ============================================================================
const p01_tr = `
<div class="mdr-wrap">
  <div class="mdr-hero mdr-hero--split">
    <div>
      <div class="mdr-eyebrow">İstanbul Teknik Üniversitesi &bull; Uygulama ve Araştırma Merkezi (Uyg-Ar)</div>
      <h1>İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)</h1>
      <p>29 Eylül 2019 tarihli ve 30903 sayılı Resmî Gazete'de yayımlanan yönetmelikle kurulan <strong>İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)</strong>, bünyesindeki <strong>NurCanLab</strong> araştırma ekosistemiyle birlikte yeni nesil tıbbi cihazlar, Manyetik Parçacık Görüntüleme (MPI), biyosensörler, yapay zekâ destekli sinyal işleme ve fonksiyonel biyomalzemeler geliştirmektedir.</p>
      <div class="mdr-hero-actions">
        <a href="/ekibimiz" class="mdr-btn mdr-btn--amber">Yönetim, Ekip ve Başvuru &rarr;</a>
        <a href="/arastirma-ve-altyapi/calisma-alanlari" class="mdr-btn mdr-btn--ghost">Araştırma Alanları &rarr;</a>
      </div>
    </div>
    <div class="mdr-director-box">
      <div class="mdr-dir-role">Merkez Müdürü</div>
      <h2>Prof. Dr. Nurcan DOĞAN</h2>
      <p>İTÜ Fen-Edebiyat Fakültesi, Fizik Mühendisliği Bölümü Öğretim Üyesi<span class="mdr-dir-sub">Eski Araştırmacı: UC Berkeley &amp; LBNL</span></p>
      <a href="/hakkimizda/misyon-ve-vizyon">Merkez Hakkında ve Biyografi &rarr;</a>
    </div>
  </div>

  <div class="mdr-quick-grid">
    <a href="/hakkimizda/misyon-ve-vizyon" class="mdr-quick-item">Hakkımızda ve Mevzuat</a>
    <a href="/ekibimiz" class="mdr-quick-item q-amber">Yönetim ve Ekip</a>
    <a href="/projeler/devam-eden-projeler" class="mdr-quick-item q-green">Projeler ve İş Birlikleri</a>
    <a href="/arastirma-ve-altyapi/cihaz-envanteri" class="mdr-quick-item q-sky">Altyapı ve Hizmetler</a>
    <a href="/haberler" class="mdr-quick-item q-purple">Haberler ve Duyurular</a>
    <a href="/iletisim" class="mdr-quick-item q-navy">İletişim ve KVKK</a>
  </div>

  <div class="mdr-sec-head">
    <div>
      <h2>Öne Çıkan Araştırma ve Geliştirme Alanlarımız</h2>
      <p>Disiplinlerarası mühendislik ve temel bilim yaklaşımlarıyla tıbbi cihaz teknolojilerinde uçtan uca çözümler üretiyoruz.</p>
    </div>
    <a href="/arastirma-ve-altyapi/calisma-alanlari" class="mdr-link">Tüm Çalışma Alanları &rarr;</a>
  </div>

  <div class="mdr-grid-3">
    <div class="mdr-card mdr-top-blue">
      <span class="mdr-kicker">01 &bull; Donanım ve Görüntüleme</span>
      <h3>Medikal Cihaz Geliştirme ve Donanım Tasarımı</h3>
      <ul class="mdr-list">
        <li>Yeni nesil tıbbi cihaz tasarımı ve prototipleme</li>
        <li>Manyetik Parçacık Görüntüleme (MPI) sistemleri</li>
        <li>Taşınabilir ölçüm ve tanı sistemleri</li>
        <li>Sensör, biyosensör ve MEMS teknolojileri</li>
        <li>Hibrit görüntüleme, enstrümantasyon ve gömülü sistemler</li>
      </ul>
      <div class="mdr-tags">
        <span class="mdr-tag mdr-tag--blue">Tıbbi Cihazlar</span>
        <span class="mdr-tag mdr-tag--blue">MPI</span>
        <span class="mdr-tag mdr-tag--blue">Sensörler</span>
      </div>
    </div>

    <div class="mdr-card mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">02 &bull; Yazılım ve Yapay Zekâ</span>
      <h3>Sinyal İşleme, Yazılım ve Yapay Zekâ</h3>
      <ul class="mdr-list mdr-list--green">
        <li>Medikal sinyal analizi ve spektral modelleme</li>
        <li>Medikal görüntü işleme ve hızlı rekonstrüksiyon</li>
        <li>Sayısal sinyal işleme (SSİ) algoritmaları</li>
        <li>Derin öğrenme mimarileri (CNN, Transformers)</li>
        <li>Yapay zekâ destekli klinik karar destek sistemleri</li>
      </ul>
      <div class="mdr-tags">
        <span class="mdr-tag mdr-tag--green">Sinyal İşleme</span>
        <span class="mdr-tag mdr-tag--green">Yapay Zekâ</span>
        <span class="mdr-tag mdr-tag--green">Derin Öğrenme</span>
      </div>
    </div>

    <div class="mdr-card mdr-top-purple">
      <span class="mdr-kicker mdr-kicker--purple">03 &bull; Nanomalzeme ve Teranostik</span>
      <h3>Fonksiyonel Malzeme ve Biyomalzemeler</h3>
      <ul class="mdr-list mdr-list--purple">
        <li>Manyetik nanoparçacık sentezi (SPION, ferrit)</li>
        <li>Fonksiyonlaştırma ve yüzey mühendisliği</li>
        <li>Hücre işaretleme ve biyouyumluluk çalışmaları</li>
        <li>MPI kontrast / izleyici (tracer) ajan geliştirme</li>
        <li>Manyetik hipertermi ve teranostik uygulamalar</li>
      </ul>
      <div class="mdr-tags">
        <span class="mdr-tag mdr-tag--purple">Nanomalzeme</span>
        <span class="mdr-tag mdr-tag--purple">Biyomalzemeler</span>
        <span class="mdr-tag mdr-tag--purple">Teranostik</span>
      </div>
    </div>
  </div>

  <div class="mdr-sec-head">
    <div>
      <h2>Merkez Yönetimi</h2>
      <p>İTÜ MEDAR akademik liderliği ve disiplinlerarası araştırma koordinasyonu.</p>
    </div>
    <a href="/ekibimiz" class="mdr-link">Detaylı Özgeçmişler ve Ekip &rarr;</a>
  </div>

  <div class="mdr-grid-3">
    <div class="mdr-mini-leader mdr-mini-leader--amber">
      <div class="mdr-mini-head">
        <img src="${PHOTOS.nurcan}" alt="Prof. Dr. Nurcan Doğan" class="mdr-mini-photo" />
        <div>
          <span class="mdr-kicker mdr-kicker--amber" style="margin-bottom:2px;">MEDAR Müdürü</span>
          <h3>Prof. Dr. Nurcan Doğan</h3>
          <div class="mdr-mini-dept">Fizik Mühendisliği Bölümü</div>
        </div>
      </div>
      <p>Manyetik rezonans (NMR/NQR/MRI), Manyetik Parçacık Görüntüleme (MPI/MPR), elektromanyetik sistem tasarımı ve manyetik biyosensörler.</p>
      <a href="/ekibimiz" class="mdr-link">Profil ve Yayınlar &rarr;</a>
    </div>

    <div class="mdr-mini-leader">
      <div class="mdr-mini-head">
        <img src="${PHOTOS.abdulhalim}" alt="Doç. Dr. Abdulhalim Kılıç" class="mdr-mini-photo" />
        <div>
          <span class="mdr-kicker" style="margin-bottom:2px;">MEDAR Müdür Yardımcısı</span>
          <h3>Doç. Dr. Abdulhalim Kılıç</h3>
          <div class="mdr-mini-dept">Moleküler Biyoloji ve Genetik Bölümü</div>
        </div>
      </div>
      <p>Nanobiyoteknoloji, nanoplasmonik biyosensörler, biyomimetik lipid membranlar, QCM-D ve sentetik biyoloji sistemleri.</p>
      <a href="/ekibimiz" class="mdr-link">Profil ve Yayınlar &rarr;</a>
    </div>

    <div class="mdr-mini-leader mdr-mini-leader--green">
      <div class="mdr-mini-head">
        <img src="${PHOTOS.aytekin}" alt="Prof. Dr. Aytekin Uzunoğlu" class="mdr-mini-photo" />
        <div>
          <span class="mdr-kicker mdr-kicker--green" style="margin-bottom:2px;">MEDAR Müdür Yardımcısı</span>
          <h3>Prof. Dr. Aytekin Uzunoğlu</h3>
          <div class="mdr-mini-dept">Metalurji ve Malzeme Mühendisliği Bölümü</div>
        </div>
      </div>
      <p>Fonksiyonel 2B nanomalzemeler (MXene/grafen), elektrokimyasal biyosensörler ve mürekkep püskürtmeli esnek elektrot sistemleri.</p>
      <a href="/ekibimiz" class="mdr-link">Profil ve Yayınlar &rarr;</a>
    </div>
  </div>

  <div class="mdr-cta">
    <div class="mdr-cta-body">
      <h2>Lisansüstü ve Doktora Sonrası Araştırmacılar Aranıyor</h2>
      <p>İTÜ MEDAR bünyesinde TÜBİTAK, Horizon Europe ve İTÜ BAP destekli projelerde görev almak isteyen Doktora ve Doktora Sonrası (Post-Doc) araştırmacı adaylarını ekibimize bekliyoruz.</p>
    </div>
    <div class="mdr-cta-actions">
      <a href="/ekibimiz" class="mdr-btn mdr-btn--amber">Başvuru ve Pozisyonlar &rarr;</a>
      <a href="/iletisim" class="mdr-btn mdr-btn--ghost">İletişim ve Hizmet Başvurusu</a>
    </div>
  </div>
</div>`;

const p01_en = `
<div class="mdr-wrap">
  <div class="mdr-hero mdr-hero--split">
    <div>
      <div class="mdr-eyebrow">Istanbul Technical University &bull; Application and Research Center (Uyg-Ar)</div>
      <h1>ITU Medical Devices Application and Research Center (MEDAR)</h1>
      <p>Established under the Regulation published in Official Gazette No. 30903 (September 29, 2019), <strong>Istanbul Technical University Medical Devices Application and Research Center (MEDAR)</strong> and its multidisciplinary <strong>NurCanLab</strong> ecosystem develop next-generation medical devices, Magnetic Particle Imaging (MPI) scanners, biosensors, AI-assisted signal processing, and functional biomaterials.</p>
      <div class="mdr-hero-actions">
        <a href="/ekibimiz" class="mdr-btn mdr-btn--amber">Governance, Team &amp; Applications &rarr;</a>
        <a href="/arastirma-ve-altyapi/calisma-alanlari" class="mdr-btn mdr-btn--ghost">Research Areas &rarr;</a>
      </div>
    </div>
    <div class="mdr-director-box">
      <div class="mdr-dir-role">Center Director</div>
      <h2>Prof. Dr. Nurcan DOĞAN</h2>
      <p>Faculty of Science and Letters, Department of Physics Engineering, ITU<span class="mdr-dir-sub">Former Researcher: UC Berkeley &amp; LBNL</span></p>
      <a href="/hakkimizda/misyon-ve-vizyon">About Center &amp; Biography &rarr;</a>
    </div>
  </div>

  <div class="mdr-quick-grid">
    <a href="/hakkimizda/misyon-ve-vizyon" class="mdr-quick-item">About &amp; Legislation</a>
    <a href="/ekibimiz" class="mdr-quick-item q-amber">Governance &amp; Team</a>
    <a href="/projeler/devam-eden-projeler" class="mdr-quick-item q-green">Projects &amp; Partners</a>
    <a href="/arastirma-ve-altyapi/cihaz-envanteri" class="mdr-quick-item q-sky">Labs &amp; Services</a>
    <a href="/haberler" class="mdr-quick-item q-purple">News &amp; Events</a>
    <a href="/iletisim" class="mdr-quick-item q-navy">Contact &amp; KVKK</a>
  </div>

  <div class="mdr-sec-head">
    <div>
      <h2>Featured Research &amp; Development Pillars</h2>
      <p>Delivering end-to-end medical device technologies by bridging fundamental physics, engineering, AI, and materials science.</p>
    </div>
    <a href="/arastirma-ve-altyapi/calisma-alanlari" class="mdr-link">All Research Areas &rarr;</a>
  </div>

  <div class="mdr-grid-3">
    <div class="mdr-card mdr-top-blue">
      <span class="mdr-kicker">01 &bull; Hardware &amp; Imaging</span>
      <h3>Medical Device Development &amp; Hardware Design</h3>
      <ul class="mdr-list">
        <li>Next-generation medical device design and prototyping</li>
        <li>Magnetic Particle Imaging (MPI) scanner hardware</li>
        <li>Portable measurement and point-of-care diagnostics</li>
        <li>Sensors, biosensors, and MEMS technologies</li>
        <li>Hybrid imaging, instrumentation, and embedded systems</li>
      </ul>
      <div class="mdr-tags">
        <span class="mdr-tag mdr-tag--blue">Medical Devices</span>
        <span class="mdr-tag mdr-tag--blue">MPI</span>
        <span class="mdr-tag mdr-tag--blue">Sensors</span>
      </div>
    </div>

    <div class="mdr-card mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">02 &bull; Software &amp; Artificial Intelligence</span>
      <h3>Signal Processing, Software &amp; AI</h3>
      <ul class="mdr-list mdr-list--green">
        <li>Medical signal analytics and spectral modeling</li>
        <li>Medical image processing and fast reconstruction</li>
        <li>Digital signal processing (DSP) algorithms</li>
        <li>Deep learning architectures (CNN, Transformers)</li>
        <li>AI-assisted clinical decision support systems</li>
      </ul>
      <div class="mdr-tags">
        <span class="mdr-tag mdr-tag--green">Signal Processing</span>
        <span class="mdr-tag mdr-tag--green">Artificial Intelligence</span>
        <span class="mdr-tag mdr-tag--green">Deep Learning</span>
      </div>
    </div>

    <div class="mdr-card mdr-top-purple">
      <span class="mdr-kicker mdr-kicker--purple">03 &bull; Nanomaterials &amp; Theranostics</span>
      <h3>Functional Materials &amp; Biomaterials</h3>
      <ul class="mdr-list mdr-list--purple">
        <li>Magnetic nanoparticle synthesis (SPION, spinel ferrites)</li>
        <li>Surface functionalization and engineering</li>
        <li>Cell labeling and biocompatibility evaluation</li>
        <li>MPI contrast / tracer agent development</li>
        <li>Magnetic hyperthermia and theranostic systems</li>
      </ul>
      <div class="mdr-tags">
        <span class="mdr-tag mdr-tag--purple">Nanomaterials</span>
        <span class="mdr-tag mdr-tag--purple">Biomaterials</span>
        <span class="mdr-tag mdr-tag--purple">Theranostics</span>
      </div>
    </div>
  </div>

  <div class="mdr-sec-head">
    <div>
      <h2>Center Leadership</h2>
      <p>Multidisciplinary academic leadership coordinating medical device R&amp;D at ITU MEDAR.</p>
    </div>
    <a href="/ekibimiz" class="mdr-link">Full Biographies &amp; Team &rarr;</a>
  </div>

  <div class="mdr-grid-3">
    <div class="mdr-mini-leader mdr-mini-leader--amber">
      <div class="mdr-mini-head">
        <img src="${PHOTOS.nurcan}" alt="Prof. Dr. Nurcan Doğan" class="mdr-mini-photo" />
        <div>
          <span class="mdr-kicker mdr-kicker--amber" style="margin-bottom:2px;">Center Director</span>
          <h3>Prof. Dr. Nurcan Doğan</h3>
          <div class="mdr-mini-dept">Dept. of Physics Engineering</div>
        </div>
      </div>
      <p>Magnetic resonance (NMR/NQR/MRI), Magnetic Particle Imaging (MPI/MPR), electromagnetic system design, and magnetic biosensors.</p>
      <a href="/ekibimiz" class="mdr-link">Profile &amp; Publications &rarr;</a>
    </div>

    <div class="mdr-mini-leader">
      <div class="mdr-mini-head">
        <img src="${PHOTOS.abdulhalim}" alt="Assoc. Prof. Abdulhalim Kılıç" class="mdr-mini-photo" />
        <div>
          <span class="mdr-kicker" style="margin-bottom:2px;">Deputy Center Director</span>
          <h3>Assoc. Prof. Abdulhalim Kılıç</h3>
          <div class="mdr-mini-dept">Dept. of Molecular Biology &amp; Genetics</div>
        </div>
      </div>
      <p>Nanobiotechnology, nanoplasmonic biosensors, biomimetic lipid membranes, QCM-D biointerfaces, and bottom-up synthetic biology.</p>
      <a href="/ekibimiz" class="mdr-link">Profile &amp; Publications &rarr;</a>
    </div>

    <div class="mdr-mini-leader mdr-mini-leader--green">
      <div class="mdr-mini-head">
        <img src="${PHOTOS.aytekin}" alt="Prof. Dr. Aytekin Uzunoğlu" class="mdr-mini-photo" />
        <div>
          <span class="mdr-kicker mdr-kicker--green" style="margin-bottom:2px;">Deputy Center Director</span>
          <h3>Prof. Dr. Aytekin Uzunoğlu</h3>
          <div class="mdr-mini-dept">Dept. of Metallurgical &amp; Materials Eng.</div>
        </div>
      </div>
      <p>Functional 2D nanomaterials (MXenes/graphene), electrochemical biosensors, and inkjet-printed flexible electrode platforms.</p>
      <a href="/ekibimiz" class="mdr-link">Profile &amp; Publications &rarr;</a>
    </div>
  </div>

  <div class="mdr-cta">
    <div class="mdr-cta-body">
      <h2>Ph.D. &amp; Postdoctoral Researchers Wanted</h2>
      <p>We invite motivated Ph.D. candidates and Postdoctoral fellows to join TÜBİTAK, Horizon Europe, and ITU BAP funded projects at ITU MEDAR.</p>
    </div>
    <div class="mdr-cta-actions">
      <a href="/ekibimiz" class="mdr-btn mdr-btn--amber">Positions &amp; Applications &rarr;</a>
      <a href="/iletisim" class="mdr-btn mdr-btn--ghost">Contact &amp; Service Requests</a>
    </div>
  </div>
</div>`;

// ============================================================================
// 02. HAKKIMIZDA / MİSYON VE VİZYON (/hakkimizda/misyon-ve-vizyon)
// ============================================================================
const p02_tr = `
<div class="mdr-wrap">
  ${hero('Hakkımızda &bull; Uygulama ve Araştırma Merkezi (Uyg-Ar)', 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)', 'Kurumsal kimliğimiz, misyonumuz, vizyonumuz, yönetmelik kapsamındaki faaliyet alanlarımız ve kurumsal mevzuat bilgilerimiz.')}

  <div class="mdr-card mdr-card--flat" style="margin-bottom:20px;">
    <div class="mdr-meta-row">
      <h2 style="margin:0;">Kurumsal Tanıtım ve Merkez Türü</h2>
      <span class="mdr-tag mdr-tag--green">Uygulama ve Araştırma Merkezi (Uyg-Ar)</span>
    </div>
    <p><strong>İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)</strong>, 29 Eylül 2019 tarihli ve 30903 sayılı Resmî Gazete'de yayımlanan yönetmelik uyarınca İstanbul Teknik Üniversitesi Rektörlüğü'ne bağlı olarak faaliyet gösteren resmî bir <strong>Uygulama ve Araştırma Merkezi (Uyg-Ar)</strong>'dir. Merkez Müdürü <strong>Prof. Dr. Nurcan DOĞAN</strong> yönetiminde ve bünyesindeki <strong>NurCanLab</strong> araştırma ekosistemiyle birlikte yeni nesil tıbbi cihazlar, Manyetik Parçacık Görüntüleme (MPI), biyosensörler, ileri sinyal işleme, yapay zekâ ve teranostik biyomalzemeler alanında multidisipliner çalışmalar yürütmektedir.</p>
  </div>

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-top-blue">
      <span class="mdr-kicker">Kurumsal Amaç</span>
      <h2>Misyonumuz</h2>
      <p>Temel bilimler ile ileri mühendislik yaklaşımlarını harmanlayarak; tıbbi cihazlar, biyosensörler, Manyetik Parçacık Görüntüleme (MPI) sistemleri ve yeni nesil teranostik biyomalzemeler alanında ülkemizin ve dünyanın sağlık teknolojileri ihtiyaçlarına yenilikçi, erişilebilir ve yüksek katma değerli çözümler geliştirmektir.</p>
      <p>Aynı zamanda üniversite–sanayi–kamu iş birliğini güçlendirerek dışa bağımlılığı azaltmak ve geleceğin bilim insanlarını yetiştirmek temel amacımızdır.</p>
    </div>

    <div class="mdr-card mdr-top-amber">
      <span class="mdr-kicker mdr-kicker--amber">Stratejik Hedef</span>
      <h2>Vizyonumuz</h2>
      <p>Bilimsel keşifleri patentli teknolojilere ve klinik uygulamalara dönüştüren; sağlık alanında yerli ve yüksek teknolojili ürünlerin üretilmesine öncülük eden, uluslararası konsorsiyumlarda (Horizon Europe, MSCA) güçlü bir ortak olarak tanınan lider bir uygulama ve araştırma merkezi olmaktır.</p>
      <p>Disiplinlerarası sinerjiyle biyomedikal inovasyonun ön saflarında yer almak temel hedefimizdir.</p>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-left-amber" style="margin-bottom:20px;">
    <span class="mdr-kicker mdr-kicker--amber">Kurumsal Mevzuat</span>
    <h2>Mevzuat ve Merkez Yönetmeliği</h2>
    <p><strong>İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi Yönetmeliği</strong>, 2547 sayılı Yükseköğretim Kanunu'nun 7 nci maddesinin birinci fıkrasının (d) bendinin (2) numaralı alt bendi ile 14 üncü maddesine dayanılarak hazırlanmış ve <strong>29 Eylül 2019 tarihli ve 30903 sayılı Resmî Gazete</strong>'de yayımlanarak yürürlüğe girmiştir.</p>
    <div class="mdr-subbox">
      <span class="mdr-subbox-title">Yönetmelik Kapsamındaki Başlıca Faaliyet Alanları</span>
      <ul class="mdr-list" style="margin-bottom:0 !important;">
        <li>Tıbbi cihaz alanında ulusal ve uluslararası yenilikçi AR-GE projeleri yürütmek ve yüksek teknoloji çıktıları üretmek,</li>
        <li>Laboratuvar ortamındaki teknolojilerin standart uyumu, klinik doğrulama ve ticarileştirme süreçlerine bilimsel katkı sunmak,</li>
        <li>Üniversite–sanayi–kamu iş birliği ekosistemi kurmak; test, analiz ve teknik danışmanlık hizmetleri sunmak,</li>
        <li>Nitelikli insan gücü yetiştirmek amacıyla eğitim programları, çalıştaylar ve bilimsel etkinlikler düzenlemek.</li>
      </ul>
    </div>
    <div class="mdr-btn-row">
      <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--navy">Mevzuat Bilgi Sistemi &rarr;</a>
      <a href="https://www.resmigazete.gov.tr/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Resmî Gazete Arşivi (30903) &rarr;</a>
      <a href="https://yaziisleri.itu.edu.tr/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">İTÜ Yazı İşleri Yönetmelikler &rarr;</a>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-top-navy">
    <div class="mdr-grid-bio">
      <div>
        <span class="mdr-kicker">Merkez Müdürü</span>
        <h2 style="font-size:22px;margin-bottom:4px;">Prof. Dr. Nurcan DOĞAN</h2>
        <div class="mdr-sub">İTÜ Fen-Edebiyat Fakültesi, Fizik Mühendisliği Bölümü Öğretim Üyesi</div>
        <p>Prof. Dr. Nurcan Doğan, İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) Müdürü ve İTÜ Fen-Edebiyat Fakültesi Fizik Mühendisliği Bölümü profesörüdür. Doktora derecesini Gebze Teknik Üniversitesi Fizik Bölümü'nde tamamlamış, doktora sonrası çalışmalarını <strong>University of California, Berkeley</strong> ve <strong>Lawrence Berkeley National Laboratory (LBNL)</strong> bünyesinde yürütmüştür.</p>
        <p>Araştırmaları; <strong>Manyetik Parçacık Görüntüleme (MPI) sistemleri ve tarayıcıları</strong>, MPI Relaxometre tasarımı, manyetik nanoparçacıklar (SPION), kuantum optik, biyomedikal sensörler ve yapay zekâ destekli tanı sistemleri üzerinde yoğunlaşmaktadır.</p>
        <div class="mdr-btn-row">
          <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--navy">nurcandogan@itu.edu.tr</a>
          <a href="https://akademi.itu.edu.tr/nurcandogan" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">İTÜ Akademik Profil &rarr;</a>
          <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
        </div>
      </div>
      <div class="mdr-career-col">
        <span class="mdr-kicker mdr-kicker--navy">Akademik Kariyer Özeti</span>
        <div class="mdr-career-item">
          <div class="mdr-career-date">2023 – Günümüz</div>
          <div class="mdr-career-role"><strong>Profesör ve Merkez Müdürü</strong><br>İTÜ Fizik Mühendisliği / MEDAR</div>
        </div>
        <div class="mdr-career-item c-amber">
          <div class="mdr-career-date">Doktora Sonrası Araştırma</div>
          <div class="mdr-career-role"><strong>Postdoctoral Researcher</strong><br>UC Berkeley &amp; LBNL, ABD</div>
        </div>
        <div class="mdr-career-item c-green">
          <div class="mdr-career-date">2012 – 2023</div>
          <div class="mdr-career-role"><strong>Doçent / Dr. Öğr. Üyesi</strong><br>Gebze Teknik Üniversitesi</div>
        </div>
        <div class="mdr-career-item c-purple">
          <div class="mdr-career-date">2012</div>
          <div class="mdr-career-role"><strong>Doktora (Ph.D.)</strong><br>Gebze Teknik Üniversitesi, Fizik</div>
        </div>
      </div>
    </div>
  </div>
</div>`;

const p02_en = `
<div class="mdr-wrap">
  ${hero('About Us &bull; Application and Research Center (Uyg-Ar)', 'ITU Medical Devices Application and Research Center (MEDAR)', 'Our institutional profile, mission, vision, regulatory mandate, and leadership biography.')}

  <div class="mdr-card mdr-card--flat" style="margin-bottom:20px;">
    <div class="mdr-meta-row">
      <h2 style="margin:0;">Institutional Profile &amp; Center Type</h2>
      <span class="mdr-tag mdr-tag--green">Application and Research Center (Uyg-Ar)</span>
    </div>
    <p><strong>Istanbul Technical University Medical Devices Application and Research Center (MEDAR)</strong> is an official <strong>Application and Research Center (Uyg-Ar)</strong> affiliated with the ITU Rectorate under the Regulation published in Official Gazette No. 30903 on September 29, 2019. Directed by <strong>Prof. Dr. Nurcan DOĞAN</strong> together with the <strong>NurCanLab</strong> research ecosystem, MEDAR conducts multidisciplinary research in next-generation medical devices, Magnetic Particle Imaging (MPI), biosensors, advanced signal processing, AI, and theranostic biomaterials.</p>
  </div>

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-top-blue">
      <span class="mdr-kicker">Institutional Purpose</span>
      <h2>Our Mission</h2>
      <p>Combining fundamental sciences with advanced engineering to develop innovative, accessible, and high-value solutions in medical devices, biosensors, Magnetic Particle Imaging (MPI) scanners, and theranostic biomaterials addressing national and global healthcare needs.</p>
      <p>Strengthening university–industry–public partnerships to foster indigenous medical technologies and train the next generation of researchers.</p>
    </div>

    <div class="mdr-card mdr-top-amber">
      <span class="mdr-kicker mdr-kicker--amber">Strategic Objective</span>
      <h2>Our Vision</h2>
      <p>To be a leading application and research center recognized across international consortia (Horizon Europe, MSCA) for translating scientific discoveries into patented technologies, indigenous medical devices, and high-impact clinical solutions.</p>
      <p>Standing at the forefront of biomedical innovation through multidisciplinary synergy.</p>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-left-amber" style="margin-bottom:20px;">
    <span class="mdr-kicker mdr-kicker--amber">Legislation &amp; Mandate</span>
    <h2>Official Center Regulation</h2>
    <p>The <strong>Regulation of Istanbul Technical University Medical Devices Application and Research Center</strong> was enacted pursuant to Law No. 2547 and entered into force upon publication in <strong>Official Gazette No. 30903 dated September 29, 2019</strong>.</p>
    <div class="mdr-subbox">
      <span class="mdr-subbox-title">Core Regulatory Scope of Activities</span>
      <ul class="mdr-list" style="margin-bottom:0 !important;">
        <li>Conducting national and international R&amp;D projects and producing high-technology outputs in medical devices,</li>
        <li>Supporting standards compliance, clinical validation, and commercialization of laboratory prototypes,</li>
        <li>Establishing university–industry–public collaborations and delivering testing, analysis, and consultancy services,</li>
        <li>Organizing training programs, workshops, and scientific events to cultivate qualified researchers.</li>
      </ul>
    </div>
    <div class="mdr-btn-row">
      <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--navy">Legislation Information System &rarr;</a>
      <a href="https://www.resmigazete.gov.tr/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Official Gazette Archive (30903) &rarr;</a>
      <a href="https://yaziisleri.itu.edu.tr/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">ITU Regulations Portal &rarr;</a>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-top-navy">
    <div class="mdr-grid-bio">
      <div>
        <span class="mdr-kicker">Center Director</span>
        <h2 style="font-size:22px;margin-bottom:4px;">Prof. Dr. Nurcan DOĞAN</h2>
        <div class="mdr-sub">Faculty of Science and Letters, Department of Physics Engineering, ITU</div>
        <p>Prof. Dr. Nurcan Doğan is the Director of ITU Medical Devices Application and Research Center (MEDAR) and a Professor of Physics Engineering at Istanbul Technical University. She earned her Ph.D. in Physics from Gebze Technical University and conducted postdoctoral research at the <strong>University of California, Berkeley</strong> and <strong>Lawrence Berkeley National Laboratory (LBNL)</strong>.</p>
        <p>Her research focuses on <strong>Magnetic Particle Imaging (MPI) scanners and relaxometry</strong>, superparamagnetic nanoparticles (SPION), quantum optics, biomedical biosensors, and AI-assisted diagnostic systems.</p>
        <div class="mdr-btn-row">
          <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--navy">nurcandogan@itu.edu.tr</a>
          <a href="https://akademi.itu.edu.tr/nurcandogan" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">ITU Akademi Profile &rarr;</a>
          <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
        </div>
      </div>
      <div class="mdr-career-col">
        <span class="mdr-kicker mdr-kicker--navy">Academic Career Summary</span>
        <div class="mdr-career-item">
          <div class="mdr-career-date">2023 – Present</div>
          <div class="mdr-career-role"><strong>Professor &amp; Center Director</strong><br>ITU Physics Engineering / MEDAR</div>
        </div>
        <div class="mdr-career-item c-amber">
          <div class="mdr-career-date">Postdoctoral Research</div>
          <div class="mdr-career-role"><strong>Postdoctoral Researcher</strong><br>UC Berkeley &amp; LBNL, USA</div>
        </div>
        <div class="mdr-career-item c-green">
          <div class="mdr-career-date">2012 – 2023</div>
          <div class="mdr-career-role"><strong>Assoc. Prof. / Asst. Prof.</strong><br>Gebze Technical University</div>
        </div>
        <div class="mdr-career-item c-purple">
          <div class="mdr-career-date">2012</div>
          <div class="mdr-career-role"><strong>Ph.D. in Physics</strong><br>Gebze Technical University</div>
        </div>
      </div>
    </div>
  </div>
</div>`;

// ============================================================================
// 03. ÇALIŞMA ALANLARI (/arastirma-ve-altyapi ve /calisma-alanlari)
// ============================================================================
const p03_tr = `
<div class="mdr-wrap">
  ${hero('Araştırma ve Projeler &bull; İTÜ MEDAR', 'Araştırma Alanları ve İş Birlikleri', 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) bünyesinde donanım mühendisliği, biyomedikal sinyal işleme, yapay zekâ ve fonksiyonel nanomalzemelerin entegrasyonu.')}

  <div class="mdr-stack">
    <div class="mdr-card mdr-card--flat mdr-top-blue">
      <span class="mdr-kicker">01 &bull; Hardware Engineering, MPI Scanner Prototyping &amp; Instrumentation</span>
      <h2>Medikal Cihaz Geliştirme ve Donanım Tasarımı</h2>
      <p>Yeni nesil tıbbi tanı ve izleme sistemlerinin sıfırdan tasarımı, elektronik kart (PCB) mimarisi, manyetik alan üreteçleri, gradyan bobinleri ve gömülü sistem entegrasyonu gerçekleştirilmektedir. Özellikle radyasyonsuz, yüksek hassasiyetli <strong>Manyetik Parçacık Görüntüleme (MPI)</strong> tarayıcı donanımları ve <strong>MPI Relaxometre</strong> sistemleri merkezimizin öncelikli odak alanlarındandır.</p>
      <div class="mdr-subbox">
        <div class="mdr-cols-2">
          <ul class="mdr-list" style="margin-bottom:0 !important;">
            <li>Yeni nesil tıbbi cihaz tasarımı ve prototipleme</li>
            <li>Manyetik Parçacık Görüntüleme (MPI) sistemleri</li>
            <li>MPI Relaxometre donanım ve kontrol üniteleri</li>
            <li>Taşınabilir (point-of-care) analiz sistemleri</li>
          </ul>
          <ul class="mdr-list" style="margin-bottom:0 !important;">
            <li>Tanılama (diagnostik) ve biyosensör teknolojileri</li>
            <li>Hibrit görüntüleme ve enstrümantasyon</li>
            <li>Mikro-elektromekanik sistemler (MEMS)</li>
            <li>Gömülü sistemler ve cihaz minyatürizasyonu</li>
          </ul>
        </div>
      </div>
      <div class="mdr-tags mdr-tags--inline">
        <span class="mdr-tag mdr-tag--blue">Tıbbi Cihazlar</span>
        <span class="mdr-tag mdr-tag--blue">MPI</span>
        <span class="mdr-tag mdr-tag--blue">Tanı Teknolojileri</span>
        <span class="mdr-tag mdr-tag--blue">Sensörler</span>
        <span class="mdr-tag mdr-tag--blue">Gömülü Sistemler</span>
      </div>
    </div>

    <div class="mdr-card mdr-card--flat mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">02 &bull; Signal Analytics, Machine Learning &amp; Clinical Decision Systems</span>
      <h2>Sinyal İşleme, Yazılım ve Yapay Zekâ</h2>
      <p>Biyomedikal sensörlerden ve görüntüleme ünitelerinden alınan yüksek frekanslı sinyallerin filtrelenmesi, Fourier ve dalgacık dönüşümleri, görüntü rekonstrüksiyon algoritmaları ve derin öğrenme modelleri ile erken tanıya yönelik otomatik karar sistemleri geliştirilmektedir.</p>
      <div class="mdr-subbox">
        <div class="mdr-cols-2">
          <ul class="mdr-list mdr-list--green" style="margin-bottom:0 !important;">
            <li>Medikal sinyal analizi ve spektral modelleme</li>
            <li>Medikal görüntü işleme ve rekonstrüksiyon</li>
            <li>Sayısal sinyal işleme (SSİ) filtreleri</li>
          </ul>
          <ul class="mdr-list mdr-list--green" style="margin-bottom:0 !important;">
            <li>Yapay Zekâ (YZ) ve Makine Öğrenmesi (MÖ)</li>
            <li>Derin öğrenme mimarileri (CNN, Vision Transformers)</li>
            <li>Yapay zekâ destekli klinik karar sistemleri</li>
          </ul>
        </div>
      </div>
      <div class="mdr-tags mdr-tags--inline">
        <span class="mdr-tag mdr-tag--green">Sinyal İşleme</span>
        <span class="mdr-tag mdr-tag--green">Yapay Zekâ</span>
        <span class="mdr-tag mdr-tag--green">Makine Öğrenmesi</span>
        <span class="mdr-tag mdr-tag--green">Derin Öğrenme</span>
      </div>
    </div>

    <div class="mdr-card mdr-card--flat mdr-top-purple">
      <span class="mdr-kicker mdr-kicker--purple">03 &bull; Nanomaterials, Surface Chemistry &amp; Theranostics</span>
      <h2>Fonksiyonel Malzeme ve Biyomalzemeler</h2>
      <p>Görüntüleme ve tedavi amaçlı süperparamanyetik nanoparçacıkların (SPION, çinko ferrit, nikel ferrit) kimyasal sentezi, yüzey modifikasyonları, hücre işaretleme, biyouyumluluk testleri ve teranostik (eşzamanlı tanı ve tedavi) sistemleri geliştirilmektedir.</p>
      <div class="mdr-subbox">
        <div class="mdr-cols-2">
          <ul class="mdr-list mdr-list--purple" style="margin-bottom:0 !important;">
            <li>Manyetik nanoparçacık sentezi (SPION, ferritler)</li>
            <li>Fonksiyonlaştırma ve yüzey mühendisliği</li>
            <li>Hücre işaretleme ve biyouyumluluk testleri</li>
          </ul>
          <ul class="mdr-list mdr-list--purple" style="margin-bottom:0 !important;">
            <li>MPI kontrast / izleyici (tracer) ajan geliştirme</li>
            <li>Manyetik hipertermi ve hedefli tedavi</li>
            <li>Kontrollü ilaç salımı ve teranostik uygulamalar</li>
          </ul>
        </div>
      </div>
      <div class="mdr-tags mdr-tags--inline">
        <span class="mdr-tag mdr-tag--purple">Nanomalzeme</span>
        <span class="mdr-tag mdr-tag--purple">Biyomalzemeler</span>
        <span class="mdr-tag mdr-tag--purple">SPION</span>
        <span class="mdr-tag mdr-tag--purple">Teranostik</span>
      </div>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-card--soft mdr-left-amber">
    <span class="mdr-kicker mdr-kicker--amber">Paydaş Ekosistemi</span>
    <h2>Ulusal ve Uluslararası İş Birlikleri</h2>
    <p>İTÜ MEDAR; TÜBİTAK, İTÜ BAP, Horizon Europe ve MSCA ağları kapsamında yurt içi ve yurt dışındaki üniversiteler, tıp fakülteleri, araştırma hastaneleri ve tıbbi cihaz sanayi kuruluşlarıyla ortak AR-GE projeleri ve teknoloji transferi çalışmaları yürütmektedir.</p>
    <div class="mdr-btn-row">
      <a href="/projeler/devam-eden-projeler" class="mdr-btn mdr-btn--navy">Devam Eden Projeler &rarr;</a>
      <a href="/iletisim" class="mdr-btn mdr-btn--amber">İş Birliği ve Hizmet Başvurusu &rarr;</a>
    </div>
  </div>
</div>`;

const p03_en = `
<div class="mdr-wrap">
  ${hero('Research &amp; Projects &bull; ITU MEDAR', 'Research Areas &amp; Collaborations', 'Integrating hardware engineering, biomedical signal processing, artificial intelligence, and functional nanomaterials at ITU MEDAR.')}

  <div class="mdr-stack">
    <div class="mdr-card mdr-card--flat mdr-top-blue">
      <span class="mdr-kicker">01 &bull; Hardware Engineering, MPI Scanner Prototyping &amp; Instrumentation</span>
      <h2>Medical Device Development &amp; Hardware Design</h2>
      <p>End-to-end design of next-generation diagnostic devices, PCB architectures, magnetic field generators, gradient coils, and embedded instrumentation — centered on radiation-free <strong>Magnetic Particle Imaging (MPI)</strong> scanners and <strong>MPI Relaxometer</strong> systems.</p>
      <div class="mdr-subbox">
        <div class="mdr-cols-2">
          <ul class="mdr-list" style="margin-bottom:0 !important;">
            <li>Next-generation medical device design &amp; prototyping</li>
            <li>Magnetic Particle Imaging (MPI) scanner hardware</li>
            <li>MPI Relaxometer electronics &amp; control units</li>
            <li>Portable point-of-care diagnostic stations</li>
          </ul>
          <ul class="mdr-list" style="margin-bottom:0 !important;">
            <li>Diagnostic biosensors and microfluidic platforms</li>
            <li>Hybrid biomedical imaging &amp; instrumentation</li>
            <li>Micro-electro-mechanical systems (MEMS)</li>
            <li>Embedded systems &amp; hardware miniaturization</li>
          </ul>
        </div>
      </div>
      <div class="mdr-tags mdr-tags--inline">
        <span class="mdr-tag mdr-tag--blue">Medical Devices</span>
        <span class="mdr-tag mdr-tag--blue">MPI</span>
        <span class="mdr-tag mdr-tag--blue">Diagnostics</span>
        <span class="mdr-tag mdr-tag--blue">Sensors</span>
        <span class="mdr-tag mdr-tag--blue">Embedded Systems</span>
      </div>
    </div>

    <div class="mdr-card mdr-card--flat mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">02 &bull; Signal Analytics, Machine Learning &amp; Clinical Decision Systems</span>
      <h2>Signal Processing, Software &amp; Artificial Intelligence</h2>
      <p>Filtering high-frequency signals acquired from biomedical sensors and imaging units, Fourier/wavelet modeling, rapid image reconstruction, and deep learning frameworks for early diagnostic decision support.</p>
      <div class="mdr-subbox">
        <div class="mdr-cols-2">
          <ul class="mdr-list mdr-list--green" style="margin-bottom:0 !important;">
            <li>Medical signal analysis &amp; spectral modeling</li>
            <li>Medical image processing &amp; fast reconstruction</li>
            <li>Digital signal processing (DSP) filter banks</li>
          </ul>
          <ul class="mdr-list mdr-list--green" style="margin-bottom:0 !important;">
            <li>Artificial Intelligence &amp; Machine Learning</li>
            <li>Deep learning architectures (CNN, Vision Transformers)</li>
            <li>AI-assisted clinical decision support systems</li>
          </ul>
        </div>
      </div>
      <div class="mdr-tags mdr-tags--inline">
        <span class="mdr-tag mdr-tag--green">Signal Processing</span>
        <span class="mdr-tag mdr-tag--green">Artificial Intelligence</span>
        <span class="mdr-tag mdr-tag--green">Machine Learning</span>
        <span class="mdr-tag mdr-tag--green">Deep Learning</span>
      </div>
    </div>

    <div class="mdr-card mdr-card--flat mdr-top-purple">
      <span class="mdr-kicker mdr-kicker--purple">03 &bull; Nanomaterials, Surface Chemistry &amp; Theranostics</span>
      <h2>Functional Materials &amp; Biomaterials</h2>
      <p>Chemical synthesis and biocompatible surface functionalization of superparamagnetic nanoparticles (SPION, zinc ferrite, nickel ferrite) for MPI tracers, cellular labeling, magnetic hyperthermia, and theranostic therapy.</p>
      <div class="mdr-subbox">
        <div class="mdr-cols-2">
          <ul class="mdr-list mdr-list--purple" style="margin-bottom:0 !important;">
            <li>Magnetic nanoparticle synthesis (SPION, ferrites)</li>
            <li>Surface functionalization &amp; polymer coating</li>
            <li>Cell labeling &amp; biocompatibility assays</li>
          </ul>
          <ul class="mdr-list mdr-list--purple" style="margin-bottom:0 !important;">
            <li>MPI contrast &amp; tracer agent optimization</li>
            <li>Magnetic hyperthermia &amp; targeted therapy</li>
            <li>Controlled drug delivery &amp; theranostics</li>
          </ul>
        </div>
      </div>
      <div class="mdr-tags mdr-tags--inline">
        <span class="mdr-tag mdr-tag--purple">Nanomaterials</span>
        <span class="mdr-tag mdr-tag--purple">Biomaterials</span>
        <span class="mdr-tag mdr-tag--purple">SPION</span>
        <span class="mdr-tag mdr-tag--purple">Theranostics</span>
      </div>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-card--soft mdr-left-amber">
    <span class="mdr-kicker mdr-kicker--amber">Partner Ecosystem</span>
    <h2>National &amp; International Collaborations</h2>
    <p>ITU MEDAR actively collaborates with universities, medical schools, clinical centers, and medical technology companies through TÜBİTAK, ITU BAP, Horizon Europe, and MSCA consortia.</p>
    <div class="mdr-btn-row">
      <a href="/projeler/devam-eden-projeler" class="mdr-btn mdr-btn--navy">Ongoing Projects &rarr;</a>
      <a href="/iletisim" class="mdr-btn mdr-btn--amber">Collaboration &amp; Service Inquiry &rarr;</a>
    </div>
  </div>
</div>`;

// ============================================================================
// 04. YAYINLAR / MAKALELER (/yayinlar ve /yayinlar/makaleler)
// ============================================================================
const p04_tr = `
<div class="mdr-wrap">
  ${hero('Yayınlar ve Çıktılar &bull; İTÜ MEDAR', 'Seçilmiş Akademik Yayınlar (SCI / SCI-E)', 'İTÜ MEDAR Müdürü Prof. Dr. Nurcan Doğan ile Müdür Yardımcıları Doç. Dr. Abdulhalim Kılıç ve Prof. Dr. Aytekin Uzunoğlu’nun Manyetik Parçacık Görüntüleme (MPI), nanoplasmonik biyosensörler, 2B nanomalzemeler ve elektrokimyasal sensörler alanındaki başlıca makaleleri.')}

  <div class="mdr-pub-filters" role="group" aria-label="Öğretim Üyesine Göre Filtrele">
    <button type="button" class="mdr-pub-btn is-active" data-author="all">Tüm Yönetim (12 Seçilmiş Yayın)</button>
    <button type="button" class="mdr-pub-btn" data-author="nurcan">Prof. Dr. Nurcan Doğan</button>
    <button type="button" class="mdr-pub-btn" data-author="abdulhalim">Doç. Dr. Abdulhalim Kılıç</button>
    <button type="button" class="mdr-pub-btn" data-author="aytekin">Prof. Dr. Aytekin Uzunoğlu</button>
  </div>

  <div class="mdr-stack">
    <!-- Prof. Dr. Nurcan Doğan -->
    <div class="mdr-card mdr-left-amber" data-pub-author="nurcan">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2026</span> <span class="mdr-tag mdr-tag--amber">Prof. Dr. Nurcan Doğan</span></div>
        <span class="mdr-tag mdr-tag--blue">ACS Omega</span>
      </div>
      <h2>Preparation and Characterization of Coated ZnFe₂O₄ Magnetic Nanoparticles for Potential Use as Magnetic Particle Imaging Tracers</h2>
      <div class="mdr-sub">G. Caliskan, S. Ozer, M. Irfan, <strong>N. Dogan</strong> &bull; <em>ACS Omega, Vol. 11, No. 3, pp. 3713–3727 (2026)</em></div>
      <p>Zn katkılı manyetik nanoparçacıkların farklı yüzey kaplama ajanlarıyla sentezi ve Manyetik Parçacık Görüntüleme (MPI) sistemlerinde yüksek sinyal yanıtı veren biyomedikal izleyici ajan olarak karakterizasyonu.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1021/acsomega.5c08672" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1021/acsomega.5c08672 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-amber" data-pub-author="nurcan">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2025</span> <span class="mdr-tag mdr-tag--amber">Prof. Dr. Nurcan Doğan</span></div>
        <span class="mdr-tag mdr-tag--blue">Particle &amp; Particle Systems Characterization</span>
      </div>
      <h2>Design of CTAB-Coated NiₓFe₃₋ₓO₄ Magnetic Nanoparticles as Magnetic Particle Imaging (MPI) Tracers</h2>
      <div class="mdr-sub"><strong>N. Dogan</strong>, S. Ozer, N. Diktas, C. Ersen, M. Irfan, G. Akbas, B. Mansuroglu &bull; <em>Vol. 42, No. 9, 70011 (2025)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Kaydı &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-amber" data-pub-author="nurcan">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2022</span> <span class="mdr-tag mdr-tag--amber">Prof. Dr. Nurcan Doğan</span></div>
        <span class="mdr-tag mdr-tag--blue">IEEE Access</span>
      </div>
      <h2>Comprehensive Evaluation of Magnetic Particle Imaging (MPI) Scanners for Biomedical Applications</h2>
      <div class="mdr-sub">M. Irfan, <strong>N. Dogan</strong> &bull; <em>IEEE Access, Vol. 10, pp. 86718–86732 (2022)</em></div>
      <p>Biyomedikal uygulamalar için geliştirilmiş MPI tarayıcılarının kapsamlı analizi; manyetik alan topolojileri (FFP/FFL), donanım mimarileri ve görüntü rekonstrüksiyon tekniklerinin değerlendirilmesi.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1109/ACCESS.2022.3199341" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1109/ACCESS.2022.3199341 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-amber" data-pub-author="nurcan">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2021</span> <span class="mdr-tag mdr-tag--amber">Prof. Dr. Nurcan Doğan</span></div>
        <span class="mdr-tag mdr-tag--blue">JMMM / Elsevier</span>
      </div>
      <h2>Development of MPI relaxometer for characterization of superparamagnetic nanoparticles</h2>
      <div class="mdr-sub">M. Irfan, <strong>N. Dogan</strong>, T. Sapmaz &bull; <em>Journal of Magnetism and Magnetic Materials, Vol. 536, 168082 (2021)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1016/j.jmmm.2021.168082" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1016/j.jmmm.2021.168082 &rarr;</a>
      </div>
    </div>

    <!-- Doç. Dr. Abdulhalim Kılıç -->
    <div class="mdr-card mdr-left-blue" data-pub-author="abdulhalim">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2026</span> <span class="mdr-tag mdr-tag--blue">Doç. Dr. Abdulhalim Kılıç</span></div>
        <span class="mdr-tag mdr-tag--slate">Colloids and Surfaces B: Biointerfaces</span>
      </div>
      <h2>Processing-defined organization governs plasmonic response and stability in lipid-coated gold nanoparticles</h2>
      <div class="mdr-sub">Ç. Canan, <strong>A. Kılıç</strong> &bull; <em>Colloids and Surfaces B: Biointerfaces, 115891 (2026)</em></div>
      <p>Lipid kaplı altın nanoparçacıklarda işlem kaynaklı yapısal düzenlenmenin nanoplasmonik sensör yanıtı ve kolloidal kararlılık üzerindeki mekanistik etkileri.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Kaydı &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-blue" data-pub-author="abdulhalim">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2025</span> <span class="mdr-tag mdr-tag--blue">Doç. Dr. Abdulhalim Kılıç</span></div>
        <span class="mdr-tag mdr-tag--slate">Colloids and Surfaces B: Biointerfaces</span>
      </div>
      <h2>Biointerfacial mechanical responses of supported lipid membranes to Gramicidin D revealed by QCM-D</h2>
      <div class="mdr-sub">Ş. Seherler, <strong>A. Kılıç</strong> &bull; <em>Colloids and Surfaces B: Biointerfaces, 115399 (2025)</em></div>
      <p>Desteklenmiş biyomimetik lipid membranların Gramicidin D etkileşimine bağlı mekanik biyoyüzey yanıtlarının Kuvars Kristal Mikrodenge (QCM-D) ile analizi.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Kaydı &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-blue" data-pub-author="abdulhalim">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2025</span> <span class="mdr-tag mdr-tag--blue">Doç. Dr. Abdulhalim Kılıç</span></div>
        <span class="mdr-tag mdr-tag--slate">RSC Advances</span>
      </div>
      <h2>High throughput microparticle production using microfabricated nozzle array</h2>
      <div class="mdr-sub">S. Çelik, Ü. Çelik, A. Koşar, <strong>A. Kılıç</strong> &bull; <em>RSC Advances, Vol. 15, No. 9, pp. 6823–6832 (2025)</em></div>
      <p>Mikrofabrikasyon nozul dizileri kullanılarak biyomedikal ve sentetik biyoloji uygulamaları için yüksek verimli mikroparçacık üretimi.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Kaydı &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-blue" data-pub-author="abdulhalim">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2023</span> <span class="mdr-tag mdr-tag--blue">Doç. Dr. Abdulhalim Kılıç</span></div>
        <span class="mdr-tag mdr-tag--slate">ACS Omega</span>
      </div>
      <h2>Monitoring cell adhesion on polycaprolactone–chitosan films with varying blend ratios by quartz crystal microbalance with dissipation</h2>
      <div class="mdr-sub">A. B. Özdabak Sert, E. Bittrich, P. Uhlmann, F. N. Kök, <strong>A. Kılıç</strong> &bull; <em>ACS Omega, Vol. 8, No. 19, pp. 17017–17027 (2023)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Kaydı &rarr;</a>
      </div>
    </div>

    <!-- Prof. Dr. Aytekin Uzunoğlu -->
    <div class="mdr-card mdr-left-green" data-pub-author="aytekin">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2026</span> <span class="mdr-tag mdr-tag--green">Prof. Dr. Aytekin Uzunoğlu</span></div>
        <span class="mdr-tag mdr-tag--slate">Journal of Materials Science</span>
      </div>
      <h2>Self-powered broadband photodetectors based on N,S-doped 3D V₂CTₓ MXene/Si heterojunctions</h2>
      <div class="mdr-sub">A. A. Hussaini, S. J. Aghdam, A. Toprak, H. N. Gurbuz, M. H. Çolpan, <strong>A. Uzunoglu</strong>, M. Yıldırım &bull; <em>Journal of Materials Science (2026)</em></div>
      <p>N,S katkılı 3B V₂CTₓ MXene/Si heteroeklemleri tabanlı kendi enerjisini üreten geniş bantlı fotodedektör ve algılama mimarisi.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1007/s10853-026-13580-4" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1007/s10853-026-13580-4 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-green" data-pub-author="aytekin">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2025</span> <span class="mdr-tag mdr-tag--green">Prof. Dr. Aytekin Uzunoğlu</span></div>
        <span class="mdr-tag mdr-tag--slate">FlatChem</span>
      </div>
      <h2>Development of flexible nicotine sensors by inkjet printing of heteroatom-doped 3D V₂C MXene nanoflower/holey carbon nanotube-based inks</h2>
      <div class="mdr-sub">H. N. Gurbuz, K. C. Tok, M. Gumustas, E. M. Cagil, H. H. Ipekci, <strong>A. Uzunoglu</strong> &bull; <em>FlatChem, 100811 (2025)</em></div>
      <p>Mürekkep püskürtmeli baskı tekniğiyle heteroatom katkılı 3B V₂C MXene/karbon nanotüp mürekkeplerinden esnek elektrokimyasal sensör geliştirilmesi.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1016/j.flatc.2025.100811" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1016/j.flatc.2025.100811 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-green" data-pub-author="aytekin">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2023</span> <span class="mdr-tag mdr-tag--green">Prof. Dr. Aytekin Uzunoğlu</span></div>
        <span class="mdr-tag mdr-tag--slate">Carbon</span>
      </div>
      <h2>Inkjet printing of highly dispersed, shortened, and defect-rich MWCNTs to construct flexible electrochemical sensors for the detection of bisphenol A in milk samples</h2>
      <div class="mdr-sub">S. Sarikaya, H. H. Ipekci, H. Kotan, <strong>A. Uzunoglu</strong> &bull; <em>Carbon, 118362 (2023)</em></div>
      <p>Yüksek dağılımlı çok duvarlı karbon nanotüplerin mürekkep püskürtmeli baskısı ile esnek ve yüksek hassasiyetli elektrokimyasal biyosensör platformu.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1016/j.carbon.2023.118362" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1016/j.carbon.2023.118362 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-green" data-pub-author="aytekin">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2017</span> <span class="mdr-tag mdr-tag--green">Prof. Dr. Aytekin Uzunoğlu</span></div>
        <span class="mdr-tag mdr-tag--slate">Biosensors and Bioelectronics</span>
      </div>
      <h2>Graphene-titanium dioxide nanocomposite based hypoxanthine sensor for assessment of meat freshness</h2>
      <div class="mdr-sub">J. A. V. Albelda, <strong>A. Uzunoglu</strong>, G. N. C. Santos, L. A. Stanciu &bull; <em>Biosensors and Bioelectronics, Vol. 89, pp. 518–524 (2017)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=90rZlF0AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Kaydı &rarr;</a>
      </div>
    </div>
  </div>

  <div class="mdr-cta">
    <div class="mdr-cta-body">
      <h2>Tüm Öğretim Üyelerimizin Atıf ve Akademik Profilleri</h2>
      <p>İTÜ MEDAR yönetim kadrosunun toplam 2.950'yi aşkın atıf geçmişini Google Scholar üzerinden doğrudan inceleyebilirsiniz.</p>
    </div>
    <div class="mdr-cta-actions">
      <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--amber">Prof. Dr. Nurcan Doğan &rarr;</a>
      <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--ghost">Doç. Dr. Abdulhalim Kılıç &rarr;</a>
      <a href="https://scholar.google.com/citations?user=90rZlF0AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--ghost">Prof. Dr. Aytekin Uzunoğlu &rarr;</a>
    </div>
  </div>
</div>`;

const p04_en = `
<div class="mdr-wrap">
  ${hero('Publications &amp; Outputs &bull; ITU MEDAR', 'Selected Academic Publications (SCI / SCI-E)', 'Selected peer-reviewed articles by MEDAR Director Prof. Dr. Nurcan Doğan and Deputy Directors Assoc. Prof. Abdulhalim Kılıç and Prof. Dr. Aytekin Uzunoğlu across MPI, nanoplasmonic biosensors, 2D nanomaterials, and flexible electrochemical sensors.')}

  <div class="mdr-pub-filters" role="group" aria-label="Filter by Researcher">
    <button type="button" class="mdr-pub-btn is-active" data-author="all">All Leadership (12 Selected)</button>
    <button type="button" class="mdr-pub-btn" data-author="nurcan">Prof. Dr. Nurcan Doğan</button>
    <button type="button" class="mdr-pub-btn" data-author="abdulhalim">Assoc. Prof. Abdulhalim Kılıç</button>
    <button type="button" class="mdr-pub-btn" data-author="aytekin">Prof. Dr. Aytekin Uzunoğlu</button>
  </div>

  <div class="mdr-stack">
    <div class="mdr-card mdr-left-amber" data-pub-author="nurcan">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2026</span> <span class="mdr-tag mdr-tag--amber">Prof. Dr. Nurcan Doğan</span></div>
        <span class="mdr-tag mdr-tag--blue">ACS Omega</span>
      </div>
      <h2>Preparation and Characterization of Coated ZnFe₂O₄ Magnetic Nanoparticles for Potential Use as Magnetic Particle Imaging Tracers</h2>
      <div class="mdr-sub">G. Caliskan, S. Ozer, M. Irfan, <strong>N. Dogan</strong> &bull; <em>ACS Omega, Vol. 11, No. 3, pp. 3713–3727 (2026)</em></div>
      <p>Synthesis of surface-coated zinc ferrite nanoparticles and dynamic magnetic characterization as high-sensitivity biomedical tracers for Magnetic Particle Imaging.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1021/acsomega.5c08672" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1021/acsomega.5c08672 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-amber" data-pub-author="nurcan">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2025</span> <span class="mdr-tag mdr-tag--amber">Prof. Dr. Nurcan Doğan</span></div>
        <span class="mdr-tag mdr-tag--blue">Particle &amp; Particle Systems Characterization</span>
      </div>
      <h2>Design of CTAB-Coated NiₓFe₃₋ₓO₄ Magnetic Nanoparticles as Magnetic Particle Imaging (MPI) Tracers</h2>
      <div class="mdr-sub"><strong>N. Dogan</strong>, S. Ozer, N. Diktas, C. Ersen, M. Irfan, G. Akbas, B. Mansuroglu &bull; <em>Vol. 42, No. 9, 70011 (2025)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Record &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-amber" data-pub-author="nurcan">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2022</span> <span class="mdr-tag mdr-tag--amber">Prof. Dr. Nurcan Doğan</span></div>
        <span class="mdr-tag mdr-tag--blue">IEEE Access</span>
      </div>
      <h2>Comprehensive Evaluation of Magnetic Particle Imaging (MPI) Scanners for Biomedical Applications</h2>
      <div class="mdr-sub">M. Irfan, <strong>N. Dogan</strong> &bull; <em>IEEE Access, Vol. 10, pp. 86718–86732 (2022)</em></div>
      <p>Comprehensive architectural review of biomedical MPI scanners, covering FFP/FFL magnetic topologies, coil hardware, and image reconstruction techniques.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1109/ACCESS.2022.3199341" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1109/ACCESS.2022.3199341 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-amber" data-pub-author="nurcan">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2021</span> <span class="mdr-tag mdr-tag--amber">Prof. Dr. Nurcan Doğan</span></div>
        <span class="mdr-tag mdr-tag--blue">JMMM / Elsevier</span>
      </div>
      <h2>Development of MPI relaxometer for characterization of superparamagnetic nanoparticles</h2>
      <div class="mdr-sub">M. Irfan, <strong>N. Dogan</strong>, T. Sapmaz &bull; <em>Journal of Magnetism and Magnetic Materials, Vol. 536, 168082 (2021)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1016/j.jmmm.2021.168082" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1016/j.jmmm.2021.168082 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-blue" data-pub-author="abdulhalim">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2026</span> <span class="mdr-tag mdr-tag--blue">Assoc. Prof. Abdulhalim Kılıç</span></div>
        <span class="mdr-tag mdr-tag--slate">Colloids and Surfaces B: Biointerfaces</span>
      </div>
      <h2>Processing-defined organization governs plasmonic response and stability in lipid-coated gold nanoparticles</h2>
      <div class="mdr-sub">Ç. Canan, <strong>A. Kılıç</strong> &bull; <em>Colloids and Surfaces B: Biointerfaces, 115891 (2026)</em></div>
      <p>Mechanistic study on how processing-defined structural organization governs plasmonic biosensing sensitivity and stability in lipid-coated gold nanoparticles.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Record &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-blue" data-pub-author="abdulhalim">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2025</span> <span class="mdr-tag mdr-tag--blue">Assoc. Prof. Abdulhalim Kılıç</span></div>
        <span class="mdr-tag mdr-tag--slate">Colloids and Surfaces B: Biointerfaces</span>
      </div>
      <h2>Biointerfacial mechanical responses of supported lipid membranes to Gramicidin D revealed by QCM-D</h2>
      <div class="mdr-sub">Ş. Seherler, <strong>A. Kılıç</strong> &bull; <em>Colloids and Surfaces B: Biointerfaces, 115399 (2025)</em></div>
      <p>Quartz Crystal Microbalance with Dissipation (QCM-D) characterization of biointerfacial mechanical responses in biomimetic supported lipid bilayers.</p>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Record &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-blue" data-pub-author="abdulhalim">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2025</span> <span class="mdr-tag mdr-tag--blue">Assoc. Prof. Abdulhalim Kılıç</span></div>
        <span class="mdr-tag mdr-tag--slate">RSC Advances</span>
      </div>
      <h2>High throughput microparticle production using microfabricated nozzle array</h2>
      <div class="mdr-sub">S. Çelik, Ü. Çelik, A. Koşar, <strong>A. Kılıç</strong> &bull; <em>RSC Advances, Vol. 15, No. 9, pp. 6823–6832 (2025)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Record &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-blue" data-pub-author="abdulhalim">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2023</span> <span class="mdr-tag mdr-tag--blue">Assoc. Prof. Abdulhalim Kılıç</span></div>
        <span class="mdr-tag mdr-tag--slate">ACS Omega</span>
      </div>
      <h2>Monitoring cell adhesion on polycaprolactone–chitosan films with varying blend ratios by quartz crystal microbalance with dissipation</h2>
      <div class="mdr-sub">A. B. Özdabak Sert, E. Bittrich, P. Uhlmann, F. N. Kök, <strong>A. Kılıç</strong> &bull; <em>ACS Omega, Vol. 8, No. 19, pp. 17017–17027 (2023)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Record &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-green" data-pub-author="aytekin">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2026</span> <span class="mdr-tag mdr-tag--green">Prof. Dr. Aytekin Uzunoğlu</span></div>
        <span class="mdr-tag mdr-tag--slate">Journal of Materials Science</span>
      </div>
      <h2>Self-powered broadband photodetectors based on N,S-doped 3D V₂CTₓ MXene/Si heterojunctions</h2>
      <div class="mdr-sub">A. A. Hussaini, S. J. Aghdam, A. Toprak, H. N. Gurbuz, M. H. Çolpan, <strong>A. Uzunoglu</strong>, M. Yıldırım &bull; <em>Journal of Materials Science (2026)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1007/s10853-026-13580-4" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1007/s10853-026-13580-4 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-green" data-pub-author="aytekin">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2025</span> <span class="mdr-tag mdr-tag--green">Prof. Dr. Aytekin Uzunoğlu</span></div>
        <span class="mdr-tag mdr-tag--slate">FlatChem</span>
      </div>
      <h2>Development of flexible nicotine sensors by inkjet printing of heteroatom-doped 3D V₂C MXene nanoflower/holey carbon nanotube-based inks</h2>
      <div class="mdr-sub">H. N. Gurbuz, K. C. Tok, M. Gumustas, E. M. Cagil, H. H. Ipekci, <strong>A. Uzunoglu</strong> &bull; <em>FlatChem, 100811 (2025)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1016/j.flatc.2025.100811" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1016/j.flatc.2025.100811 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-green" data-pub-author="aytekin">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2023</span> <span class="mdr-tag mdr-tag--green">Prof. Dr. Aytekin Uzunoğlu</span></div>
        <span class="mdr-tag mdr-tag--slate">Carbon</span>
      </div>
      <h2>Inkjet printing of highly dispersed, shortened, and defect-rich MWCNTs to construct flexible electrochemical sensors for the detection of bisphenol A in milk samples</h2>
      <div class="mdr-sub">S. Sarikaya, H. H. Ipekci, H. Kotan, <strong>A. Uzunoglu</strong> &bull; <em>Carbon, 118362 (2023)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://doi.org/10.1016/j.carbon.2023.118362" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">DOI: 10.1016/j.carbon.2023.118362 &rarr;</a>
      </div>
    </div>

    <div class="mdr-card mdr-left-green" data-pub-author="aytekin">
      <div class="mdr-meta-row">
        <div><span class="mdr-tag mdr-tag--navy">2017</span> <span class="mdr-tag mdr-tag--green">Prof. Dr. Aytekin Uzunoğlu</span></div>
        <span class="mdr-tag mdr-tag--slate">Biosensors and Bioelectronics</span>
      </div>
      <h2>Graphene-titanium dioxide nanocomposite based hypoxanthine sensor for assessment of meat freshness</h2>
      <div class="mdr-sub">J. A. V. Albelda, <strong>A. Uzunoglu</strong>, G. N. C. Santos, L. A. Stanciu &bull; <em>Biosensors and Bioelectronics, Vol. 89, pp. 518–524 (2017)</em></div>
      <div class="mdr-btn-row" style="margin-top:4px;">
        <a href="https://scholar.google.com/citations?user=90rZlF0AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar Record &rarr;</a>
      </div>
    </div>
  </div>

  <div class="mdr-cta">
    <div class="mdr-cta-body">
      <h2>Complete Citation Profiles of MEDAR Leadership</h2>
      <p>Explore over 2,950 combined citations and complete chronological publication lists on Google Scholar.</p>
    </div>
    <div class="mdr-cta-actions">
      <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--amber">Prof. Dr. Nurcan Doğan &rarr;</a>
      <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--ghost">Assoc. Prof. Abdulhalim Kılıç &rarr;</a>
      <a href="https://scholar.google.com/citations?user=90rZlF0AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--ghost">Prof. Dr. Aytekin Uzunoğlu &rarr;</a>
    </div>
  </div>
</div>`;

// ============================================================================
// 05. YÖNETİM, EKİBİMİZ VE AÇIK POZİSYONLAR (/ekibimiz)
// ============================================================================
const p05_tr = `
<div class="mdr-wrap">
  ${hero('Yönetim ve Ekip &bull; İTÜ MEDAR', 'Yönetim Organları, Ekibimiz ve Açık Pozisyonlar', 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) yönetim yapısı (30903 sayılı Resmî Gazete Yönetmeliği uyarınca), disiplinlerarası araştırma birimleri ve araştırmacı katılım çağrısı.')}

  <div class="mdr-sec-head" style="margin-top:8px;">
    <div>
      <h2>Merkez Yönetimi (Müdür ve Müdür Yardımcıları)</h2>
      <p>29 Eylül 2019 tarihli ve 30903 sayılı Resmî Gazete'de yayımlanan Merkez Yönetmeliği uyarınca görev yapan yönetim kadromuz.</p>
    </div>
    <a href="/hakkimizda/organizasyon-semasi" class="mdr-link">Organizasyon Şeması &rarr;</a>
  </div>

  <div class="mdr-stack">
    <div class="mdr-leader-card mdr-leader-card--amber">
      <img src="${PHOTOS.nurcan}" alt="Prof. Dr. Nurcan Doğan" class="mdr-leader-photo" />
      <div>
        <span class="mdr-kicker mdr-kicker--amber">MEDAR Müdürü</span>
        <h3>Prof. Dr. Nurcan Doğan</h3>
        <div class="mdr-leader-dept">İTÜ Fen-Edebiyat Fakültesi, Fizik Mühendisliği Bölümü</div>
        <p>Prof. Dr. Nurcan Doğan, İstanbul Teknik Üniversitesi'nde manyetik rezonans ve manyetik görüntüleme teknolojileri, biyomedikal enstrümantasyon ve tıbbi cihaz geliştirme alanlarında çalışan bir araştırmacıdır. Doktora çalışmaları nükleer manyetik rezonans (NMR) ve nükleer kuadrupol rezonans (NQR) üzerine odaklanmış olup araştırma birikimi manyetik rezonans görüntüleme (MRI), hiperpolarize MRI, manyetik parçacık görüntüleme (MPI) ve manyetik parçacık relaksometrisi (MPR) teknolojilerini kapsamaktadır. Çalışmaları; ileri görüntüleme ve algılama sistemlerinin geliştirilmesi, elektromanyetik sistem tasarımı, fonksiyonel manyetik nanoparçacıklar ve manyetik biyosensörlerin biyomedikal uygulamalara entegrasyonu üzerine yoğunlaşmaktadır.</p>
        <div class="mdr-tags mdr-tags--inline" style="margin-bottom:14px;">
          <span class="mdr-tag mdr-tag--amber">MPI &amp; MPR</span>
          <span class="mdr-tag mdr-tag--blue">MRI / NMR / NQR</span>
          <span class="mdr-tag mdr-tag--blue">Biyomedikal Enstrümantasyon</span>
          <span class="mdr-tag mdr-tag--purple">Manyetik Nanoparçacıklar</span>
        </div>
        <div class="mdr-btn-row" style="margin-top:0;">
          <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--navy">nurcandogan@itu.edu.tr</a>
          <a href="https://akademi.itu.edu.tr/nurcandogan/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">İTÜ Akademi &rarr;</a>
          <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
          <a href="/yayinlar/makaleler" class="mdr-btn mdr-btn--outline">Seçilmiş Makaleler &rarr;</a>
        </div>
      </div>
    </div>

    <div class="mdr-leader-card">
      <img src="${PHOTOS.abdulhalim}" alt="Doç. Dr. Abdulhalim Kılıç" class="mdr-leader-photo" />
      <div>
        <span class="mdr-kicker">MEDAR Müdür Yardımcısı</span>
        <h3>Doç. Dr. Abdulhalim Kılıç</h3>
        <div class="mdr-leader-dept">İTÜ Fen-Edebiyat Fakültesi, Moleküler Biyoloji ve Genetik Bölümü</div>
        <p>Doç. Dr. Abdulhalim Kılıç, İstanbul Teknik Üniversitesi'nde nanobiyoteknoloji, biyomimetik sistemler ve sentetik biyoloji alanlarında çalışan bir araştırmacıdır. Araştırmaları; nanoplasmonik biyosensörler, nanoparçacık–biyolojik arayüz etkileşimleri, protein immobilizasyonu, biyomimetik lipid membranlar ve aşağıdan-yukarı (bottom-up) sentetik biyoloji sistemlerine odaklanmaktadır. Çalışmalarında yüzey kimyası, biyomoleküler etkileşimler ve işlevsel biyolojik sistemlerin tasarımını bir araya getirerek biyolojik arayüzlerin mekanizmalarını ve yapay hücresel sistemlerin oluşumunu araştırmaktadır.</p>
        <div class="mdr-tags mdr-tags--inline" style="margin-bottom:14px;">
          <span class="mdr-tag mdr-tag--blue">Nanobiyoteknoloji</span>
          <span class="mdr-tag mdr-tag--blue">Nanoplasmonik Biyosensörler</span>
          <span class="mdr-tag mdr-tag--green">Biyomimetik Membranlar</span>
          <span class="mdr-tag mdr-tag--purple">Sentetik Biyoloji &amp; QCM-D</span>
        </div>
        <div class="mdr-btn-row" style="margin-top:0;">
          <a href="mailto:kilicabd@itu.edu.tr" class="mdr-btn mdr-btn--navy">kilicabd@itu.edu.tr</a>
          <a href="https://akademi.itu.edu.tr/kilicabd/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">İTÜ Akademi &rarr;</a>
          <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
          <a href="/yayinlar/makaleler" class="mdr-btn mdr-btn--outline">Seçilmiş Makaleler &rarr;</a>
        </div>
      </div>
    </div>

    <div class="mdr-leader-card mdr-leader-card--green">
      <img src="${PHOTOS.aytekin}" alt="Prof. Dr. Aytekin Uzunoğlu" class="mdr-leader-photo" />
      <div>
        <span class="mdr-kicker mdr-kicker--green">MEDAR Müdür Yardımcısı</span>
        <h3>Prof. Dr. Aytekin Uzunoğlu</h3>
        <div class="mdr-leader-dept">İTÜ Kimya-Metalurji Fakültesi, Metalurji ve Malzeme Mühendisliği Bölümü</div>
        <p>Prof. Dr. Aytekin Uzunoğlu, İstanbul Teknik Üniversitesi'nde fonksiyonel nanomalzemeler, elektrokimyasal sensörler ve esnek elektrot teknolojileri alanlarında çalışan bir araştırmacıdır. Araştırmaları; iki boyutlu nanomalzemeler, elektrokimyasal biyosensörler, nanoyapılı elektrotlar ve mürekkep püskürtmeli baskı teknikleriyle üretilen esnek sensör sistemlerine odaklanmaktadır. Çalışmalarında malzeme bilimi, elektrokimya ve ileri üretim tekniklerini bir araya getirerek sağlık ve çevre uygulamalarına yönelik yüksek hassasiyetli sensör platformlarının geliştirilmesi üzerine araştırmalar yürütmektedir.</p>
        <div class="mdr-tags mdr-tags--inline" style="margin-bottom:14px;">
          <span class="mdr-tag mdr-tag--green">Fonksiyonel Nanomalzemeler</span>
          <span class="mdr-tag mdr-tag--blue">2B Malzemeler (MXene / Grafen)</span>
          <span class="mdr-tag mdr-tag--amber">Elektrokimyasal Biyosensörler</span>
          <span class="mdr-tag mdr-tag--purple">Inkjet Esnek Elektrotlar</span>
        </div>
        <div class="mdr-btn-row" style="margin-top:0;">
          <a href="mailto:auzunoglu@itu.edu.tr" class="mdr-btn mdr-btn--navy">auzunoglu@itu.edu.tr</a>
          <a href="https://akademi.itu.edu.tr/auzunoglu/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">İTÜ Akademi &rarr;</a>
          <a href="https://scholar.google.com/citations?user=90rZlF0AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
          <a href="/yayinlar/makaleler" class="mdr-btn mdr-btn--outline">Seçilmiş Makaleler &rarr;</a>
        </div>
      </div>
    </div>
  </div>

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-card--soft mdr-top-blue">
      <span class="mdr-kicker">Yönetim Organı (Madde 8–9)</span>
      <h3>Yönetim Kurulu</h3>
      <p>Merkez Müdürü başkanlığında merkezin yıllık çalışma programlarını, AR-GE iş birliklerini ve laboratuvar kaynak planlamasını yürüten karar organıdır.</p>
    </div>
    <div class="mdr-card mdr-card--soft mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">İstişare Organı (Madde 10–11)</span>
      <h3>Danışma Kurulu</h3>
      <p>Akademi, kamu kurumları, sağlık kuruluşları ve tıbbi cihaz sanayisinden uzman temsilcilerin katılımıyla stratejik öneriler geliştiren kuruldur.</p>
    </div>
  </div>

  <div class="mdr-sec-head">
    <div>
      <h2>Açık Araştırmacı Pozisyonları</h2>
      <p>Medikal cihaz donanımı, MPI, yapay zekâ ve biyomalzeme projelerimize katılacak lisansüstü ve doktora sonrası araştırmacılar arıyoruz.</p>
    </div>
  </div>

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-top-blue">
      <span class="mdr-kicker">Lisansüstü Araştırma</span>
      <h3>Doktora Araştırmacıları (Ph.D.)</h3>
      <p>Lisansüstü tez çalışmalarını medikal cihaz donanımı, Manyetik Parçacık Görüntüleme (MPI), biyomedikal sinyal/görüntü işleme, yapay zekâ veya biyomalzeme alanında yürütmek isteyen motivasyonu yüksek adaylar.</p>
    </div>
    <div class="mdr-card mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">Bağımsız Araştırma</span>
      <h3>Doktora Sonrası Araştırmacılar (Post-Doc)</h3>
      <p>Manyetik parçacık görüntüleme (MPI), sensörler, gömülü sistemler veya biyomedikal derin öğrenme alanında bağımsız araştırma ve yüksek etki faktörlü yayın yürütecek doktoralı araştırmacılar.</p>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat" style="margin-bottom:24px;">
    <span class="mdr-kicker mdr-kicker--navy">Disiplinlerarası Katılım</span>
    <h2>Kimler Başvurabilir?</h2>
    <p>Aşağıdaki disiplinlerden yüksek lisans, doktora ve doktora sonrası (post-doc) araştırmacılar başvurabilir:</p>
    <div class="mdr-tags mdr-tags--inline" style="margin-top:8px;">
      <span class="mdr-tag mdr-tag--blue">Fizik / Fizik Mühendisliği</span>
      <span class="mdr-tag mdr-tag--blue">Biyomedikal Mühendisliği</span>
      <span class="mdr-tag mdr-tag--blue">Elektrik-Elektronik Mühendisliği</span>
      <span class="mdr-tag mdr-tag--blue">Bilgisayar Mühendisliği</span>
      <span class="mdr-tag mdr-tag--blue">Yazılım Mühendisliği</span>
      <span class="mdr-tag mdr-tag--amber">Yapay Zekâ</span>
      <span class="mdr-tag mdr-tag--amber">Veri Bilimi</span>
      <span class="mdr-tag mdr-tag--green">Biyoteknoloji</span>
      <span class="mdr-tag mdr-tag--green">Moleküler Biyoloji ve Genetik</span>
      <span class="mdr-tag mdr-tag--green">Kimya / Kimya Mühendisliği</span>
      <span class="mdr-tag mdr-tag--purple">Malzeme Bilimi ve Mühendisliği</span>
      <span class="mdr-tag mdr-tag--purple">Nanomalzeme ve Nanomühendislik</span>
      <span class="mdr-tag mdr-tag--slate">Matematik / Uygulamalı Matematik</span>
      <span class="mdr-tag mdr-tag--slate">Makine Mühendisliği</span>
    </div>
  </div>

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-card--flat mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">Lisansüstü Destekler</span>
      <h3>Doktora Destek ve Burs Programları</h3>
      <ul class="mdr-list mdr-list--green" style="margin-bottom:0 !important;">
        <li><strong>Marie Skłodowska-Curie Doctoral Networks (MSCA-DN)</strong></li>
        <li><strong>Horizon Europe</strong> Doktora Ağları</li>
        <li><strong>Türkiye Bursları (YTB)</strong> Uluslararası Araştırmacı Destekleri</li>
        <li><strong>İTÜ BAP</strong> Lisansüstü Tez ve Altyapı Destekleri</li>
        <li><strong>TÜBİTAK 2211</strong> Yurtiçi Doktora Burs Programı</li>
      </ul>
    </div>
    <div class="mdr-card mdr-card--flat mdr-top-blue">
      <span class="mdr-kicker">Post-Doc Destekler</span>
      <h3>Doktora Sonrası (Post-Doc) Programları</h3>
      <ul class="mdr-list" style="margin-bottom:0 !important;">
        <li><strong>Marie Skłodowska-Curie Postdoctoral Fellowships (MSCA-PF)</strong></li>
        <li><strong>TÜBİTAK 2236-A</strong> CoCirculation Uluslararası Araştırmacı Programı</li>
        <li><strong>TÜBİTAK 2232</strong> Uluslararası Lider Araştırmacılar Programı</li>
        <li><strong>TÜBİTAK 2221</strong> Konuk veya İntibak Eden Bilim İnsanı Desteği</li>
        <li><strong>Horizon Europe</strong> Araştırma ve İnovasyon Eylemleri</li>
      </ul>
    </div>
  </div>

  <div class="mdr-cta">
    <div class="mdr-cta-body">
      <h2>Başvuru ve İletişim</h2>
      <p>Başvuruda bulunmak isteyen adayların <strong>Güncel CV</strong>, <strong>Niyet Mektubu</strong> ve varsa <strong>Referans Bilgilerini</strong> kurumsal e-posta adresimize iletmeleri rica olunur.</p>
    </div>
    <div class="mdr-cta-actions">
      <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--amber">nurcandogan@itu.edu.tr &rarr;</a>
    </div>
    <div class="mdr-cta-note">
      <strong>KVKK Bilgilendirmesi:</strong> Başvuru kapsamında iletilen özgeçmiş ve iletişim verileri, 6698 sayılı KVKK uyarınca yalnızca araştırmacı değerlendirme süreci kapsamında veri sorumlusu İstanbul Teknik Üniversitesi adına işlenmektedir. Ayrıntılar için <a href="/iletisim#kvkk">İletişim ve KVKK Aydınlatma Metni</a> sayfasını inceleyebilirsiniz.
    </div>
  </div>
</div>`;

const p05_en = `
<div class="mdr-wrap">
  ${hero('Governance &amp; Team &bull; ITU MEDAR', 'Governance, Research Team &amp; Open Positions', 'Governing organs defined in the Center Regulation (Official Gazette No. 30903), multidisciplinary research ecosystem, and Ph.D./Postdoctoral fellowship opportunities.')}

  <div class="mdr-sec-head" style="margin-top:8px;">
    <div>
      <h2>Center Leadership (Director &amp; Deputy Directors)</h2>
      <p>Academic leadership governing ITU MEDAR under Official Gazette No. 30903 (September 29, 2019).</p>
    </div>
    <a href="/hakkimizda/organizasyon-semasi" class="mdr-link">Organization Chart &rarr;</a>
  </div>

  <div class="mdr-stack">
    <div class="mdr-leader-card mdr-leader-card--amber">
      <img src="${PHOTOS.nurcan}" alt="Prof. Dr. Nurcan Doğan" class="mdr-leader-photo" />
      <div>
        <span class="mdr-kicker mdr-kicker--amber">Center Director</span>
        <h3>Prof. Dr. Nurcan Doğan</h3>
        <div class="mdr-leader-dept">Faculty of Science and Letters, Department of Physics Engineering, ITU</div>
        <p>Prof. Dr. Nurcan Doğan is a researcher at Istanbul Technical University specializing in magnetic resonance and magnetic imaging technologies, biomedical instrumentation, and medical device development. Her doctoral work focused on NMR and NQR, with expertise spanning MRI, hyperpolarized MRI, Magnetic Particle Imaging (MPI), and Magnetic Particle Relaxometry (MPR). Her research integrates electromagnetic system design, functional magnetic nanoparticles, and magnetic biosensors for innovative diagnostic and medical device applications.</p>
        <div class="mdr-tags mdr-tags--inline" style="margin-bottom:14px;">
          <span class="mdr-tag mdr-tag--amber">MPI &amp; MPR</span>
          <span class="mdr-tag mdr-tag--blue">MRI / NMR / NQR</span>
          <span class="mdr-tag mdr-tag--blue">Biomedical Instrumentation</span>
          <span class="mdr-tag mdr-tag--purple">Magnetic Nanoparticles</span>
        </div>
        <div class="mdr-btn-row" style="margin-top:0;">
          <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--navy">nurcandogan@itu.edu.tr</a>
          <a href="https://akademi.itu.edu.tr/nurcandogan/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">ITU Akademi &rarr;</a>
          <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
          <a href="/yayinlar/makaleler" class="mdr-btn mdr-btn--outline">Publications &rarr;</a>
        </div>
      </div>
    </div>

    <div class="mdr-leader-card">
      <img src="${PHOTOS.abdulhalim}" alt="Assoc. Prof. Abdulhalim Kılıç" class="mdr-leader-photo" />
      <div>
        <span class="mdr-kicker">Deputy Center Director</span>
        <h3>Assoc. Prof. Abdulhalim Kılıç</h3>
        <div class="mdr-leader-dept">Faculty of Science and Letters, Department of Molecular Biology and Genetics, ITU</div>
        <p>Assoc. Prof. Abdulhalim Kılıç is a researcher at Istanbul Technical University working in nanobiotechnology, biomimetic systems, and synthetic biology. His research focuses on nanoplasmonic biosensors, nanoparticle–biointerface interactions, protein immobilization, biomimetic lipid membranes, and bottom-up synthetic biology. By combining surface chemistry, biomolecular interactions, and functional biological system design, he investigates biological interface mechanisms and artificial cellular systems.</p>
        <div class="mdr-tags mdr-tags--inline" style="margin-bottom:14px;">
          <span class="mdr-tag mdr-tag--blue">Nanobiotechnology</span>
          <span class="mdr-tag mdr-tag--blue">Nanoplasmonic Biosensors</span>
          <span class="mdr-tag mdr-tag--green">Biomimetic Membranes</span>
          <span class="mdr-tag mdr-tag--purple">Synthetic Biology &amp; QCM-D</span>
        </div>
        <div class="mdr-btn-row" style="margin-top:0;">
          <a href="mailto:kilicabd@itu.edu.tr" class="mdr-btn mdr-btn--navy">kilicabd@itu.edu.tr</a>
          <a href="https://akademi.itu.edu.tr/kilicabd/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">ITU Akademi &rarr;</a>
          <a href="https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
          <a href="/yayinlar/makaleler" class="mdr-btn mdr-btn--outline">Publications &rarr;</a>
        </div>
      </div>
    </div>

    <div class="mdr-leader-card mdr-leader-card--green">
      <img src="${PHOTOS.aytekin}" alt="Prof. Dr. Aytekin Uzunoğlu" class="mdr-leader-photo" />
      <div>
        <span class="mdr-kicker mdr-kicker--green">Deputy Center Director</span>
        <h3>Prof. Dr. Aytekin Uzunoğlu</h3>
        <div class="mdr-leader-dept">Faculty of Chemical and Metallurgical Engineering, Department of Metallurgical and Materials Engineering, ITU</div>
        <p>Prof. Dr. Aytekin Uzunoğlu is a researcher at Istanbul Technical University specializing in functional nanomaterials, electrochemical sensors, and flexible electrode technologies. His research centers on two-dimensional (2D) nanomaterials, electrochemical biosensors, nanostructured electrodes, and inkjet-printed flexible sensing systems. Combining materials science, electrochemistry, and additive fabrication, he develops high-sensitivity sensing platforms for healthcare and environmental diagnostics.</p>
        <div class="mdr-tags mdr-tags--inline" style="margin-bottom:14px;">
          <span class="mdr-tag mdr-tag--green">Functional Nanomaterials</span>
          <span class="mdr-tag mdr-tag--blue">2D Materials (MXene / Graphene)</span>
          <span class="mdr-tag mdr-tag--amber">Electrochemical Biosensors</span>
          <span class="mdr-tag mdr-tag--purple">Inkjet Flexible Electrodes</span>
        </div>
        <div class="mdr-btn-row" style="margin-top:0;">
          <a href="mailto:auzunoglu@itu.edu.tr" class="mdr-btn mdr-btn--navy">auzunoglu@itu.edu.tr</a>
          <a href="https://akademi.itu.edu.tr/auzunoglu/" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">ITU Akademi &rarr;</a>
          <a href="https://scholar.google.com/citations?user=90rZlF0AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
          <a href="/yayinlar/makaleler" class="mdr-btn mdr-btn--outline">Publications &rarr;</a>
        </div>
      </div>
    </div>
  </div>

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-card--soft mdr-top-blue">
      <span class="mdr-kicker">Governing Organ (Art. 8–9)</span>
      <h3>Executive Board</h3>
      <p>Chaired by the Center Director; oversees annual work programs, R&amp;D partnerships, and laboratory resource coordination.</p>
    </div>
    <div class="mdr-card mdr-card--soft mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">Consultative Organ (Art. 10–11)</span>
      <h3>Advisory Board</h3>
      <p>Academic, clinical, public, and medical device industry representatives providing strategic guidance to the Center.</p>
    </div>
  </div>

  <div class="mdr-sec-head">
    <div>
      <h2>Open Research Positions</h2>
      <p>We welcome graduate and postdoctoral candidates interested in MPI hardware, biomedical AI, biosensors, and nanomaterials.</p>
    </div>
  </div>

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-top-blue">
      <span class="mdr-kicker">Graduate Research</span>
      <h3>Ph.D. Researchers</h3>
      <p>Highly motivated doctoral candidates conducting thesis work in medical device hardware, Magnetic Particle Imaging (MPI), biomedical signal/image processing, AI, or theranostic biomaterials.</p>
    </div>
    <div class="mdr-card mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">Independent Research</span>
      <h3>Postdoctoral Researchers (Post-Doc)</h3>
      <p>Independent Ph.D. researchers advancing MPI scanner engineering, point-of-care biosensors, embedded systems, or deep learning models for high-impact international publications.</p>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat" style="margin-bottom:24px;">
    <span class="mdr-kicker mdr-kicker--navy">Multidisciplinary Fields</span>
    <h2>Eligible Disciplines</h2>
    <p>M.Sc., Ph.D., and Postdoctoral candidates from the following academic backgrounds are encouraged to apply:</p>
    <div class="mdr-tags mdr-tags--inline" style="margin-top:8px;">
      <span class="mdr-tag mdr-tag--blue">Physics / Physics Engineering</span>
      <span class="mdr-tag mdr-tag--blue">Biomedical Engineering</span>
      <span class="mdr-tag mdr-tag--blue">Electrical &amp; Electronics Engineering</span>
      <span class="mdr-tag mdr-tag--blue">Computer Engineering</span>
      <span class="mdr-tag mdr-tag--blue">Software Engineering</span>
      <span class="mdr-tag mdr-tag--amber">Artificial Intelligence</span>
      <span class="mdr-tag mdr-tag--amber">Data Science</span>
      <span class="mdr-tag mdr-tag--green">Biotechnology</span>
      <span class="mdr-tag mdr-tag--green">Molecular Biology &amp; Genetics</span>
      <span class="mdr-tag mdr-tag--green">Chemistry / Chemical Engineering</span>
      <span class="mdr-tag mdr-tag--purple">Materials Science &amp; Engineering</span>
      <span class="mdr-tag mdr-tag--purple">Nanomaterials &amp; Nanoengineering</span>
      <span class="mdr-tag mdr-tag--slate">Applied Mathematics</span>
      <span class="mdr-tag mdr-tag--slate">Mechanical Engineering</span>
    </div>
  </div>

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-card--flat mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">Doctoral Support</span>
      <h3>Ph.D. Fellowships &amp; Funding</h3>
      <ul class="mdr-list mdr-list--green" style="margin-bottom:0 !important;">
        <li><strong>Marie Skłodowska-Curie Doctoral Networks (MSCA-DN)</strong></li>
        <li><strong>Horizon Europe</strong> Doctoral Networks</li>
        <li><strong>Türkiye Scholarships (YTB)</strong> International Researcher Grants</li>
        <li><strong>ITU BAP</strong> Graduate Thesis &amp; Infrastructure Grants</li>
        <li><strong>TÜBİTAK 2211</strong> National Ph.D. Scholarship Program</li>
      </ul>
    </div>
    <div class="mdr-card mdr-card--flat mdr-top-blue">
      <span class="mdr-kicker">Postdoctoral Support</span>
      <h3>Post-Doc Fellowship Programs</h3>
      <ul class="mdr-list" style="margin-bottom:0 !important;">
        <li><strong>Marie Skłodowska-Curie Postdoctoral Fellowships (MSCA-PF)</strong></li>
        <li><strong>TÜBİTAK 2236-A</strong> CoCirculation International Fellowship</li>
        <li><strong>TÜBİTAK 2232</strong> International Fellowship for Outstanding Researchers</li>
        <li><strong>TÜBİTAK 2221</strong> Fellowships for Visiting Scientists</li>
        <li><strong>Horizon Europe</strong> Research &amp; Innovation Actions</li>
      </ul>
    </div>
  </div>

  <div class="mdr-cta">
    <div class="mdr-cta-body">
      <h2>Application &amp; Contact</h2>
      <p>Prospective candidates may submit an <strong>Updated CV</strong>, <strong>Statement of Purpose</strong>, and optional <strong>References</strong> to our institutional address.</p>
    </div>
    <div class="mdr-cta-actions">
      <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--amber">nurcandogan@itu.edu.tr &rarr;</a>
    </div>
    <div class="mdr-cta-note">
      <strong>KVKK Privacy Notice:</strong> Personal data submitted for researcher applications is processed solely for evaluation purposes by Istanbul Technical University under Law No. 6698. See our <a href="/iletisim#kvkk">Contact &amp; KVKK Notice</a> page for details.
    </div>
  </div>
</div>`;

// ============================================================================
// 06. İLETİŞİM (/iletisim)
// ============================================================================
const p06_tr = `
<div class="mdr-wrap">
  <div class="mdr-contact-shell">
    <div class="mdr-contact-head">
      <div>
        <div class="mdr-eyebrow">İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)</div>
        <h1>İletişim, Yerleşke Konumu ve KVKK Bilgilendirmesi</h1>
        <p>Akademik ve sanayi iş birlikleri, test/analiz hizmet başvuruları ile lisansüstü ve doktora sonrası araştırmacı başvuruları için kurumsal iletişim kanallarımız.</p>
      </div>
      <div>
        <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--amber">Kurumsal E-Posta Gönder &rarr;</a>
      </div>
    </div>

    <div class="mdr-contact-body">
      <div class="mdr-grid-2">
        <div class="mdr-card mdr-card--soft mdr-left-blue">
          <span class="mdr-kicker">Yerleşke Adresi</span>
          <h2>Resmî Adres ve Konum</h2>
          <p><strong>İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)</strong><br>Fen-Edebiyat Fakültesi, Fizik Mühendisliği Bölümü Zemin Kat Laboratuvarları<br>Ayazağa Yerleşkesi, 34469 Maslak, Sarıyer / İstanbul</p>
          <div class="mdr-btn-row" style="margin-top:auto;">
            <a href="https://maps.google.com/?q=41.1055,29.0252" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Haritalar'da Aç &rarr;</a>
          </div>
        </div>

        <div class="mdr-card mdr-card--soft mdr-left-amber">
          <span class="mdr-kicker mdr-kicker--amber">Doğrudan İletişim</span>
          <h2>Kurumsal E-Posta ve Telefon</h2>
          <p><strong>Kurumsal E-Posta:</strong> <a href="mailto:nurcandogan@itu.edu.tr" style="color:#002855;font-weight:700;">nurcandogan@itu.edu.tr</a><br><strong>Kurumsal Telefon (İTÜ Santral):</strong> <a href="tel:+902122853030" style="color:#002855;font-weight:700;text-decoration:none;">+90 (212) 285 30 30</a></p>
          <p style="font-size:13px;color:#64748b;">Resmî yazışmalar, hizmet talepleri ve araştırmacı başvuruları için kurumsal e-posta adresimizden doğrudan ulaşabilirsiniz.</p>
        </div>

        <div class="mdr-card mdr-card--soft mdr-left-green">
          <span class="mdr-kicker mdr-kicker--green">Yönetim ve Yönetişim</span>
          <h2>Merkez Yönetimi ve İçerik Sorumlusu</h2>
          <p><strong>Merkez Müdürü:</strong> Prof. Dr. Nurcan Doğan (<a href="mailto:nurcandogan@itu.edu.tr" style="color:#0072bc;font-weight:600;">nurcandogan@itu.edu.tr</a>)<br><strong>Müdür Yardımcıları:</strong> Doç. Dr. Abdulhalim Kılıç (<a href="mailto:kilicabd@itu.edu.tr" style="color:#0072bc;font-weight:600;">kilicabd@itu.edu.tr</a>), Prof. Dr. Aytekin Uzunoğlu (<a href="mailto:auzunoglu@itu.edu.tr" style="color:#0072bc;font-weight:600;">auzunoglu@itu.edu.tr</a>)</p>
          <p style="font-size:12.5px;color:#0369a1;font-weight:600;">İçerik Yönetişimi: İTÜ MEDAR Yönetimi &bull; Güncelleme Sıklığı: Akademik dönem bazlı / sürekli</p>
        </div>

        <div class="mdr-card mdr-card--soft mdr-left-purple">
          <span class="mdr-kicker mdr-kicker--purple">Ulaşım ve Profiller</span>
          <h2>Kampüse Ulaşım ve Akademik Profiller</h2>
          <p><strong>Metro:</strong> M2 Yenikapı–Hacıosman hattının <em>"İTÜ – Ayazağa"</em> durağından kampüse doğrudan erişilebilir. Laboratuvar ziyaretleri için önceden e-posta ile randevu alınması önerilir.</p>
          <div class="mdr-btn-row" style="margin-top:auto;">
            <a href="https://akademi.itu.edu.tr/nurcandogan" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">İTÜ Akademi &rarr;</a>
            <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
          </div>
        </div>
      </div>

      <div id="kvkk" class="mdr-card mdr-card--flat mdr-card--soft mdr-top-navy">
        <span class="mdr-kicker mdr-kicker--navy">Yasal Bilgilendirme</span>
        <h2>6698 Sayılı KVKK Aydınlatma Metni ve Çerez Bildirimi</h2>
        <p><strong>Kişisel Verilerin Korunması (KVKK):</strong> Veri sorumlusu sıfatıyla İstanbul Teknik Üniversitesi (İTÜ) adına İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) ile paylaştığınız iletişim bilgileri, hizmet talepleri, etkinlik kayıtları ve araştırmacı/bursiyer başvuru belgeleri 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında yalnızca ilgili talebin sonuçlandırılması ve yasal yükümlülüklerin yerine getirilmesi amacıyla işlenmektedir. KVKK Madde 11 kapsamındaki taleplerinizi <a href="mailto:kisiselveri@itu.edu.tr" style="color:#0072bc;font-weight:700;">kisiselveri@itu.edu.tr</a> adresine iletebilirsiniz.</p>
        <p><strong>Çerez Bildirimi:</strong> Bu kurumsal web sitesinde güvenli oturum yönetimi, erişilebilirlik ve Türkçe/İngilizce dil tercihlerinin korunması amacıyla yalnızca zorunlu teknik çerezler kullanılmaktadır; reklam veya üçüncü taraf izleme çerezleri kullanılmamaktadır.</p>
      </div>
    </div>
  </div>
</div>`;

const p06_en = `
<div class="mdr-wrap">
  <div class="mdr-contact-shell">
    <div class="mdr-contact-head">
      <div>
        <div class="mdr-eyebrow">ITU Medical Devices Application and Research Center (MEDAR)</div>
        <h1>Contact, Campus Location &amp; KVKK Notice</h1>
        <p>Institutional contact channels for academic and industrial collaborations, testing/analysis service requests, and graduate/postdoctoral applications.</p>
      </div>
      <div>
        <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--amber">Send Institutional E-Mail &rarr;</a>
      </div>
    </div>

    <div class="mdr-contact-body">
      <div class="mdr-grid-2">
        <div class="mdr-card mdr-card--soft mdr-left-blue">
          <span class="mdr-kicker">Campus Address</span>
          <h2>Official Address &amp; Location</h2>
          <p><strong>Istanbul Technical University Medical Devices Application and Research Center (MEDAR)</strong><br>Faculty of Science and Letters, Department of Physics Engineering, Ground Floor Labs<br>Ayazağa Campus, 34469 Maslak, Sarıyer / Istanbul, Türkiye</p>
          <div class="mdr-btn-row" style="margin-top:auto;">
            <a href="https://maps.google.com/?q=41.1055,29.0252" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Open in Google Maps &rarr;</a>
          </div>
        </div>

        <div class="mdr-card mdr-card--soft mdr-left-amber">
          <span class="mdr-kicker mdr-kicker--amber">Direct Channels</span>
          <h2>Institutional E-Mail &amp; Phone</h2>
          <p><strong>E-Mail:</strong> <a href="mailto:nurcandogan@itu.edu.tr" style="color:#002855;font-weight:700;">nurcandogan@itu.edu.tr</a><br><strong>Phone (ITU Switchboard):</strong> <a href="tel:+902122853030" style="color:#002855;font-weight:700;text-decoration:none;">+90 (212) 285 30 30</a></p>
          <p style="font-size:13px;color:#64748b;">Please reach out via our official institutional e-mail for formal correspondence, laboratory service requests, and researcher applications.</p>
        </div>

        <div class="mdr-card mdr-card--soft mdr-left-green">
          <span class="mdr-kicker mdr-kicker--green">Governance</span>
          <h2>Center Leadership &amp; Content Responsibility</h2>
          <p><strong>Center Director:</strong> Prof. Dr. Nurcan Doğan (<a href="mailto:nurcandogan@itu.edu.tr" style="color:#0072bc;font-weight:600;">nurcandogan@itu.edu.tr</a>)<br><strong>Deputy Directors:</strong> Assoc. Prof. Abdulhalim Kılıç (<a href="mailto:kilicabd@itu.edu.tr" style="color:#0072bc;font-weight:600;">kilicabd@itu.edu.tr</a>), Prof. Dr. Aytekin Uzunoğlu (<a href="mailto:auzunoglu@itu.edu.tr" style="color:#0072bc;font-weight:600;">auzunoglu@itu.edu.tr</a>)</p>
          <p style="font-size:12.5px;color:#0369a1;font-weight:600;">Content Governance: ITU MEDAR Administration &bull; Updated continuously per academic term</p>
        </div>

        <div class="mdr-card mdr-card--soft mdr-left-purple">
          <span class="mdr-kicker mdr-kicker--purple">Access &amp; Profiles</span>
          <h2>Campus Access &amp; Academic Profiles</h2>
          <p><strong>Metro:</strong> M2 Yenikapı–Hacıosman line, exit at <em>"İTÜ – Ayazağa"</em> station. Prior appointment via e-mail is recommended for laboratory visits.</p>
          <div class="mdr-btn-row" style="margin-top:auto;">
            <a href="https://akademi.itu.edu.tr/nurcandogan" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">ITU Akademi &rarr;</a>
            <a href="https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="mdr-btn mdr-btn--outline">Google Scholar &rarr;</a>
          </div>
        </div>
      </div>

      <div id="kvkk-en" class="mdr-card mdr-card--flat mdr-card--soft mdr-top-navy">
        <span class="mdr-kicker mdr-kicker--navy">Legal Notice</span>
        <h2>Personal Data Protection (KVKK Law No. 6698) &amp; Cookie Notice</h2>
        <p><strong>Data Protection (KVKK):</strong> Istanbul Technical University acts as Data Controller for personal data submitted through institutional correspondence, service requests, or researcher applications. Requests under KVKK Article 11 may be submitted to <a href="mailto:kisiselveri@itu.edu.tr" style="color:#0072bc;font-weight:700;">kisiselveri@itu.edu.tr</a>.</p>
        <p><strong>Cookie Notice:</strong> This institutional website uses strictly necessary technical and language-preference cookies only; no advertising or third-party tracking cookies are deployed.</p>
      </div>
    </div>
  </div>
</div>`;

// ============================================================================
// 07. TARİHÇE (/hakkimizda/tarihce)
// ============================================================================
const p07_tr = `
<div class="mdr-wrap">
  ${hero('Hakkımızda &bull; İTÜ MEDAR', 'Tarihçe ve Kuruluş', "İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)'nin kurumsal kuruluşu ve temel fizikten kliniğe uzanan bilimsel gelişim çizgisi.")}

  <div class="mdr-card mdr-card--flat">
    <span class="mdr-kicker">Kurumsal Kilometre Taşları</span>
    <h2 style="margin-bottom:14px;">İTÜ MEDAR Gelişim Çizgisi</h2>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year">2012</div>
      <div class="mdr-tl-content">
        <h3>Manyetik Nanomalzemeler ve Biyomedikal Görüntüleme Temelleri</h3>
        <p>Prof. Dr. Nurcan DOĞAN'ın doktora çalışmalarıyla başlayan süreçte süperparamanyetik nanoparçacıkların (SPION) biyomedikal görüntüleme ve tanı sistemlerindeki potansiyeli üzerine araştırmalar başlatıldı.</p>
      </div>
    </div>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year mdr-tl-year--amber">2015</div>
      <div class="mdr-tl-content mdr-tl-content--amber">
        <h3>Uluslararası Araştırmalar: UC Berkeley &amp; Lawrence Berkeley Lab</h3>
        <p>ABD'de UC Berkeley ve Lawrence Berkeley National Laboratory bünyesinde yürütülen doktora sonrası araştırmalar ile Manyetik Parçacık Görüntüleme (MPI) donanımları ve kuantum optik konularında ileri düzey uluslararası deneyim kazanıldı.</p>
      </div>
    </div>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year">2019</div>
      <div class="mdr-tl-content">
        <h3>Merkez Yönetmeliğinin Resmî Gazete'de Yayımlanması</h3>
        <p><strong>29 Eylül 2019 tarihli ve 30903 sayılı Resmî Gazete</strong>'de yayımlanan yönetmelik ile <strong>İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi</strong> resmî Uygulama ve Araştırma Merkezi (Uyg-Ar) statüsüyle kuruldu.</p>
      </div>
    </div>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year mdr-tl-year--green">2021</div>
      <div class="mdr-tl-content mdr-tl-content--green">
        <h3>Özgün MPI Relaxometre Geliştirilmesi</h3>
        <p>Süperparamanyetik nanoparçacıkların dinamik manyetik karakterizasyonu için Türkiye'deki ilk özgün Manyetik Parçacık Görüntüleme Relaxometre cihazı geliştirildi ve uluslararası literatüre kazandırıldı (JMMM).</p>
      </div>
    </div>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year mdr-tl-year--purple">2023+</div>
      <div class="mdr-tl-content mdr-tl-content--purple">
        <h3>İTÜ MEDAR ve Disiplinlerarası Ekosistemin Genişlemesi</h3>
        <p>Prof. Dr. Nurcan DOĞAN'ın İTÜ Fizik Mühendisliği Bölümü'ne katılması ve Merkez Müdürlüğü göreviyle birlikte; tıbbi cihaz donanımı, yapay zekâ algoritmaları ve fonksiyonel biyomalzemeler İTÜ MEDAR çatısı altında ulusal ve uluslararası projelerle büyütülmektedir.</p>
      </div>
    </div>
  </div>
</div>`;

const p07_en = `
<div class="mdr-wrap">
  ${hero('About Us &bull; ITU MEDAR', 'History &amp; Establishment', 'Institutional establishment and scientific evolution of Istanbul Technical University Medical Devices Application and Research Center (MEDAR).')}

  <div class="mdr-card mdr-card--flat">
    <span class="mdr-kicker">Institutional Milestones</span>
    <h2 style="margin-bottom:14px;">ITU MEDAR Development Timeline</h2>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year">2012</div>
      <div class="mdr-tl-content">
        <h3>Foundations in Magnetic Nanomaterials &amp; Biomedical Imaging</h3>
        <p>Initial doctoral research by Prof. Dr. Nurcan DOĞAN explored superparamagnetic iron oxide nanoparticles (SPION) for biomedical diagnostic and imaging applications.</p>
      </div>
    </div>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year mdr-tl-year--amber">2015</div>
      <div class="mdr-tl-content mdr-tl-content--amber">
        <h3>International Research at UC Berkeley &amp; LBNL</h3>
        <p>Postdoctoral research at University of California, Berkeley and Lawrence Berkeley National Laboratory advanced expertise in Magnetic Particle Imaging (MPI) hardware and quantum optics.</p>
      </div>
    </div>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year">2019</div>
      <div class="mdr-tl-content">
        <h3>Official Establishment Regulation (Official Gazette No. 30903)</h3>
        <p><strong>Istanbul Technical University Medical Devices Application and Research Center</strong> was formally established as an Application and Research Center (Uyg-Ar) on <strong>September 29, 2019</strong>.</p>
      </div>
    </div>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year mdr-tl-year--green">2021</div>
      <div class="mdr-tl-content mdr-tl-content--green">
        <h3>First Original MPI Relaxometer in Türkiye</h3>
        <p>Indigenous MPI Relaxometer developed for dynamic magnetic nanoparticle characterization and published in the <em>Journal of Magnetism and Magnetic Materials (JMMM)</em>.</p>
      </div>
    </div>

    <div class="mdr-timeline-item">
      <div class="mdr-tl-year mdr-tl-year--purple">2023+</div>
      <div class="mdr-tl-content mdr-tl-content--purple">
        <h3>Expansion of the ITU MEDAR Multidisciplinary Ecosystem</h3>
        <p>Under Center Director Prof. Dr. Nurcan DOĞAN at ITU Department of Physics Engineering, medical device hardware, AI algorithms, and theranostic biomaterials continue to grow through TÜBİTAK, ITU BAP, and Horizon Europe initiatives.</p>
      </div>
    </div>
  </div>
</div>`;

// ============================================================================
// 08. ORGANİZASYON ŞEMASI (/hakkimizda/organizasyon-semasi)
// ============================================================================
const p08_tr = `
<div class="mdr-wrap">
  ${hero('Yönetim ve Organizasyon &bull; İTÜ MEDAR', 'Organizasyon Şeması ve Yönetim Organları', 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) Yönetmeliği (30903 sayılı Resmî Gazete) kapsamındaki yönetim organları ve multidisipliner araştırma birimleri.')}

  <div class="mdr-card mdr-card--flat">
    <div class="mdr-org-top">
      <img src="${PHOTOS.nurcan}" alt="Prof. Dr. Nurcan Doğan" class="mdr-org-avatar" />
      <div class="mdr-eyebrow" style="margin-bottom:6px;">Merkez Müdürü</div>
      <h2>Prof. Dr. Nurcan Doğan</h2>
      <p>İTÜ Fen-Edebiyat Fakültesi, Fizik Mühendisliği Bölümü</p>
    </div>

    <div class="mdr-org-line">&nbsp;</div>

    <div class="mdr-grid-3" style="margin-bottom:0;">
      <div class="mdr-card mdr-card--soft mdr-top-blue">
        <span class="mdr-kicker">Müdür Yardımcıları</span>
        <h3>Merkez Müdür Yardımcıları</h3>
        <div class="mdr-org-mini-row">
          <img src="${PHOTOS.abdulhalim}" alt="Doç. Dr. Abdulhalim Kılıç" />
          <div><strong style="font-size:13.5px;color:#002855;">Doç. Dr. Abdulhalim Kılıç</strong><div style="font-size:12px;color:#64748b;">Moleküler Biyoloji ve Genetik</div></div>
        </div>
        <div class="mdr-org-mini-row">
          <img src="${PHOTOS.aytekin}" alt="Prof. Dr. Aytekin Uzunoğlu" />
          <div><strong style="font-size:13.5px;color:#002855;">Prof. Dr. Aytekin Uzunoğlu</strong><div style="font-size:12px;color:#64748b;">Metalurji ve Malzeme Müh.</div></div>
        </div>
      </div>
      <div class="mdr-card mdr-card--soft mdr-top-amber">
        <span class="mdr-kicker mdr-kicker--amber">Karar Organı</span>
        <h3>Yönetim Kurulu</h3>
        <p>Merkez Müdürü başkanlığında çalışma programlarını, faaliyet raporlarını ve iş birliklerini karara bağlayan organ.</p>
      </div>
      <div class="mdr-card mdr-card--soft mdr-top-green">
        <span class="mdr-kicker mdr-kicker--green">İstişare Organı</span>
        <h3>Danışma Kurulu</h3>
        <p>Akademi, kamu, sağlık kurumları ve sanayi temsilcilerinden oluşan stratejik istişare kurulu.</p>
      </div>
    </div>

    <div class="mdr-org-line">&nbsp;</div>

    <div class="mdr-grid-3" style="margin-bottom:20px;">
      <div class="mdr-card mdr-top-blue">
        <span class="mdr-kicker">Birim 01</span>
        <h3>Medikal Cihaz ve Donanım Birimi</h3>
        <p>MPI Tarayıcıları, Gömülü Sistemler, Bobin ve Sensör Tasarımı</p>
      </div>
      <div class="mdr-card mdr-top-green">
        <span class="mdr-kicker mdr-kicker--green">Birim 02</span>
        <h3>Sinyal İşleme ve Yapay Zekâ Birimi</h3>
        <p>Görüntü Rekonstrüksiyonu, SSİ Filtreleri, Derin Öğrenme Modelleri</p>
      </div>
      <div class="mdr-card mdr-top-purple">
        <span class="mdr-kicker mdr-kicker--purple">Birim 03</span>
        <h3>Fonksiyonel Biyomalzeme Birimi</h3>
        <p>Nanoparçacık Sentezi (SPION), Yüzey Mühendisliği, Teranostik</p>
      </div>
    </div>

    <div class="mdr-subbox" style="margin-bottom:0;text-align:center;">
      <span class="mdr-subbox-title">Araştırmacı Ekosistemimiz</span>
      <div class="mdr-tags mdr-tags--inline mdr-tags--center">
        <span class="mdr-tag mdr-tag--slate">Doktora Sonrası Araştırmacılar (Post-Doc)</span>
        <span class="mdr-tag mdr-tag--slate">Doktora Öğrencileri ve Araştırmacıları</span>
        <span class="mdr-tag mdr-tag--slate">Yüksek Lisans Tez Araştırmacıları</span>
        <span class="mdr-tag mdr-tag--slate">Uluslararası Konuk Araştırmacılar (TÜBİTAK 2221 / MSCA)</span>
      </div>
    </div>
  </div>
</div>`;

const p08_en = `
<div class="mdr-wrap">
  ${hero('Governance &amp; Organization &bull; ITU MEDAR', 'Organization Chart &amp; Governing Organs', 'Governing structure established per Official Gazette No. 30903 and multidisciplinary research units at ITU MEDAR.')}

  <div class="mdr-card mdr-card--flat">
    <div class="mdr-org-top">
      <img src="${PHOTOS.nurcan}" alt="Prof. Dr. Nurcan Doğan" class="mdr-org-avatar" />
      <div class="mdr-eyebrow" style="margin-bottom:6px;">Center Director</div>
      <h2>Prof. Dr. Nurcan Doğan</h2>
      <p>Faculty of Science and Letters, Department of Physics Engineering, ITU</p>
    </div>

    <div class="mdr-org-line">&nbsp;</div>

    <div class="mdr-grid-3" style="margin-bottom:0;">
      <div class="mdr-card mdr-card--soft mdr-top-blue">
        <span class="mdr-kicker">Deputy Directors</span>
        <h3>Deputy Center Directors</h3>
        <div class="mdr-org-mini-row">
          <img src="${PHOTOS.abdulhalim}" alt="Assoc. Prof. Abdulhalim Kılıç" />
          <div><strong style="font-size:13.5px;color:#002855;">Assoc. Prof. Abdulhalim Kılıç</strong><div style="font-size:12px;color:#64748b;">Molecular Biology &amp; Genetics</div></div>
        </div>
        <div class="mdr-org-mini-row">
          <img src="${PHOTOS.aytekin}" alt="Prof. Dr. Aytekin Uzunoğlu" />
          <div><strong style="font-size:13.5px;color:#002855;">Prof. Dr. Aytekin Uzunoğlu</strong><div style="font-size:12px;color:#64748b;">Metallurgical &amp; Materials Eng.</div></div>
        </div>
      </div>
      <div class="mdr-card mdr-card--soft mdr-top-amber">
        <span class="mdr-kicker mdr-kicker--amber">Decision Body</span>
        <h3>Executive Board</h3>
        <p>Determines annual work programs, reviews activity reports, and approves institutional collaborations.</p>
      </div>
      <div class="mdr-card mdr-card--soft mdr-top-green">
        <span class="mdr-kicker mdr-kicker--green">Consultative Body</span>
        <h3>Advisory Board</h3>
        <p>Strategic advisory body composed of academic, public, clinical, and medical device industry experts.</p>
      </div>
    </div>

    <div class="mdr-org-line">&nbsp;</div>

    <div class="mdr-grid-3" style="margin-bottom:20px;">
      <div class="mdr-card mdr-top-blue">
        <span class="mdr-kicker">Unit 01</span>
        <h3>Medical Device &amp; Hardware Unit</h3>
        <p>MPI Scanners, Embedded Electronics, Coil &amp; Sensor Design</p>
      </div>
      <div class="mdr-card mdr-top-green">
        <span class="mdr-kicker mdr-kicker--green">Unit 02</span>
        <h3>Signal Processing &amp; AI Unit</h3>
        <p>Image Reconstruction, DSP Filters, Deep Learning Models</p>
      </div>
      <div class="mdr-card mdr-top-purple">
        <span class="mdr-kicker mdr-kicker--purple">Unit 03</span>
        <h3>Functional Biomaterials Unit</h3>
        <p>Nanoparticle Synthesis (SPION), Surface Chemistry, Theranostics</p>
      </div>
    </div>

    <div class="mdr-subbox" style="margin-bottom:0;text-align:center;">
      <span class="mdr-subbox-title">Researcher Ecosystem</span>
      <div class="mdr-tags mdr-tags--inline mdr-tags--center">
        <span class="mdr-tag mdr-tag--slate">Postdoctoral Researchers (Post-Doc)</span>
        <span class="mdr-tag mdr-tag--slate">Ph.D. Candidates &amp; Researchers</span>
        <span class="mdr-tag mdr-tag--slate">M.Sc. Thesis Researchers</span>
        <span class="mdr-tag mdr-tag--slate">International Visiting Scientists (TÜBİTAK 2221 / MSCA)</span>
      </div>
    </div>
  </div>
</div>`;

// ============================================================================
// 09. LABORATUVARLAR (/arastirma-ve-altyapi/laboratuvarlar)
// ============================================================================
const p09_tr = `
<div class="mdr-wrap">
  ${hero('Altyapı ve Hizmetler &bull; İTÜ MEDAR', 'Araştırma Laboratuvarları, Test ve Danışmanlık Hizmetleri', 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) bünyesinde yer alan ileri düzey deneysel laboratuvar altyapımız ve teknik hizmet kabiliyetlerimiz.')}

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-top-blue">
      <span class="mdr-kicker">Laboratuvar 01 &bull; Donanım &amp; Görüntüleme</span>
      <h2>Manyetik Parçacık Görüntüleme (MPI) ve Enstrümantasyon Laboratuvarı</h2>
      <p>Manyetik Parçacık Görüntüleme tarayıcı prototipleri, seçim ve sürüş manyetik alan bobinleri, almaç bobinleri ve sinyal algılama zincirlerinin geliştirildiği ve test edildiği ana donanım laboratuvarıdır.</p>
      <div class="mdr-subbox" style="margin-top:auto;margin-bottom:0;">
        <span class="mdr-subbox-title">Öne Çıkan Kabiliyetler</span>
        <ul class="mdr-list" style="margin-bottom:0 !important;">
          <li>MPI Tarayıcı donanım tasarımı ve manyetik alan kalibrasyonu</li>
          <li>MPI Relaxometre ile nanoparçacık dinamik sinyal testleri</li>
          <li>Hibrit sensör ve analog/dijital sinyal işleme doğrulamaları</li>
        </ul>
      </div>
    </div>

    <div class="mdr-card mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">Laboratuvar 02 &bull; Malzeme &amp; Biyoteknoloji</span>
      <h2>Nanomalzeme Sentez ve Biyomalzeme Laboratuvarı</h2>
      <p>Biyomedikal amaçlı süperparamanyetik demiroksit (SPION), çinko ferrit ve nikel ferrit nanoparçacıklarının kimyasal sentezi, yüzey fonksiyonlaştırması (PEG, polimerler) ve biyouyumluluk hazırlıklarının yürütüldüğü laboratuvardır.</p>
      <div class="mdr-subbox" style="margin-top:auto;margin-bottom:0;">
        <span class="mdr-subbox-title">Öne Çıkan Kabiliyetler</span>
        <ul class="mdr-list mdr-list--green" style="margin-bottom:0 !important;">
          <li>Biyomedikal izleyici (tracer) ajan sentezi ve kaplama</li>
          <li>Hücre hedefleme ve yüzey kimyası optimizasyonu</li>
          <li>Manyetik hipertermi ve kontrollü ilaç salım denemeleri</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-left-amber">
    <span class="mdr-kicker mdr-kicker--amber">Hizmet İş Akışı</span>
    <h2>Test/Analiz, Teknik Danışmanlık ve Hizmet Başvuru Süreci</h2>
    <p>Merkezimiz; akademi, kamu ve tıbbi cihaz sanayisi paydaşlarına <strong>MPI Relaxometre karakterizasyonu</strong>, <strong>manyetik nanoparçacık değerlendirmesi</strong>, <strong>medikal donanım/bobin simülasyonu (COMSOL)</strong> ve <strong>biyomedikal sinyal işleme danışmanlığı</strong> alanlarında hizmet sunmaktadır.</p>
    <div class="mdr-steps">
      <div class="mdr-step">
        <span class="mdr-step-num">Adım 01</span>
        <h3>Ön Talep</h3>
        <p>Numune veya teknik danışmanlık kapsamının <a href="mailto:nurcandogan@itu.edu.tr" style="color:#0072bc;font-weight:700;">nurcandogan@itu.edu.tr</a> üzerinden iletilmesi.</p>
      </div>
      <div class="mdr-step">
        <span class="mdr-step-num">Adım 02</span>
        <h3>Teknik Uygunluk</h3>
        <p>Merkez uzmanlarınca ölçüm protokolü, cihaz takvimi ve güvenlik koşullarının değerlendirilmesi.</p>
      </div>
      <div class="mdr-step">
        <span class="mdr-step-num">Adım 03</span>
        <h3>Kurumsal Planlama</h3>
        <p>İTÜ Döner Sermaye / ortak AR-GE iş birliği esasları çerçevesinde test takviminin belirlenmesi.</p>
      </div>
      <div class="mdr-step">
        <span class="mdr-step-num">Adım 04</span>
        <h3>Ölçüm ve Raporlama</h3>
        <p>Doğrulanmış deneysel verilerin ve teknik değerlendirme raporunun teslim edilmesi.</p>
      </div>
    </div>
    <div class="mdr-btn-row" style="margin-top:4px;">
      <a href="/arastirma-ve-altyapi/cihaz-envanteri" class="mdr-btn mdr-btn--navy">Cihaz ve Kabiliyet Envanteri &rarr;</a>
      <a href="/iletisim" class="mdr-btn mdr-btn--amber">Hizmet Başvurusu ve İletişim &rarr;</a>
    </div>
  </div>
</div>`;

const p09_en = `
<div class="mdr-wrap">
  ${hero('Infrastructure &amp; Services &bull; ITU MEDAR', 'Research Laboratories, Testing &amp; Consultancy Services', 'Experimental laboratory infrastructure, technical capabilities, and institutional service application workflow at ITU MEDAR.')}

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-top-blue">
      <span class="mdr-kicker">Laboratory 01 &bull; Hardware &amp; Imaging</span>
      <h2>Magnetic Particle Imaging (MPI) &amp; Instrumentation Lab</h2>
      <p>Core hardware laboratory for prototyping MPI scanners, selection and drive magnetic field coils, receive coils, and high-sensitivity analog/digital biomedical signal acquisition chains.</p>
      <div class="mdr-subbox" style="margin-top:auto;margin-bottom:0;">
        <span class="mdr-subbox-title">Core Capabilities</span>
        <ul class="mdr-list" style="margin-bottom:0 !important;">
          <li>MPI scanner hardware prototyping &amp; magnetic field calibration</li>
          <li>Dynamic nanoparticle characterization via MPI Relaxometer</li>
          <li>Hybrid sensor &amp; analog/digital signal processing validation</li>
        </ul>
      </div>
    </div>

    <div class="mdr-card mdr-top-green">
      <span class="mdr-kicker mdr-kicker--green">Laboratory 02 &bull; Materials &amp; Biotechnology</span>
      <h2>Nanomaterial Synthesis &amp; Biomaterials Lab</h2>
      <p>Dedicated synthesis facility for superparamagnetic iron oxide (SPION), zinc ferrite, and nickel ferrite nanoparticles with biocompatible surface functionalization (PEG, polymers, CTAB).</p>
      <div class="mdr-subbox" style="margin-top:auto;margin-bottom:0;">
        <span class="mdr-subbox-title">Core Capabilities</span>
        <ul class="mdr-list mdr-list--green" style="margin-bottom:0 !important;">
          <li>Biomedical MPI tracer synthesis &amp; biocompatible coating</li>
          <li>Cellular targeting &amp; surface chemistry optimization</li>
          <li>Magnetic hyperthermia &amp; controlled drug release studies</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-left-amber">
    <span class="mdr-kicker mdr-kicker--amber">Service Workflow</span>
    <h2>Testing, Analysis, Consultancy &amp; Service Application Process</h2>
    <p>ITU MEDAR offers <strong>MPI Relaxometer characterization</strong>, <strong>magnetic nanoparticle evaluation</strong>, <strong>medical hardware/coil simulation (COMSOL)</strong>, and <strong>biomedical signal processing consultancy</strong> to academic, public, and industrial stakeholders.</p>
    <div class="mdr-steps">
      <div class="mdr-step">
        <span class="mdr-step-num">Step 01</span>
        <h3>Preliminary Request</h3>
        <p>Submit sample specifications or consulting scope to <a href="mailto:nurcandogan@itu.edu.tr" style="color:#0072bc;font-weight:700;">nurcandogan@itu.edu.tr</a>.</p>
      </div>
      <div class="mdr-step">
        <span class="mdr-step-num">Step 02</span>
        <h3>Technical Review</h3>
        <p>Center experts evaluate measurement protocol, instrument availability, and safety requirements.</p>
      </div>
      <div class="mdr-step">
        <span class="mdr-step-num">Step 03</span>
        <h3>Institutional Scheduling</h3>
        <p>Services are scheduled under ITU Revolving Fund or institutional R&amp;D collaboration rules.</p>
      </div>
      <div class="mdr-step">
        <span class="mdr-step-num">Step 04</span>
        <h3>Delivery &amp; Reporting</h3>
        <p>Verified experimental datasets and technical evaluation reports are delivered.</p>
      </div>
    </div>
    <div class="mdr-btn-row" style="margin-top:4px;">
      <a href="/arastirma-ve-altyapi/cihaz-envanteri" class="mdr-btn mdr-btn--navy">Equipment Inventory &rarr;</a>
      <a href="/iletisim" class="mdr-btn mdr-btn--amber">Submit Service Request &rarr;</a>
    </div>
  </div>
</div>`;

// ============================================================================
// 10. CİHAZ ENVANTERİ (/arastirma-ve-altyapi/cihaz-envanteri)
// ============================================================================
const p10_tr = `
<div class="mdr-wrap">
  ${hero('Altyapı ve Hizmetler &bull; İTÜ MEDAR', 'Cihaz ve Kabiliyet Envanteri', 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) bünyesinde geliştirilen özgün sistemler ile test, ölçüm ve analiz cihazlarımız.')}

  <div class="mdr-table-wrap">
    <table class="mdr-table" aria-label="İTÜ MEDAR Cihaz ve Kabiliyet Envanteri">
      <thead>
        <tr>
          <th scope="col">Cihaz / Sistem Adı</th>
          <th scope="col">Kullanım Amacı ve Teknik Kabiliyet</th>
          <th scope="col">Durum</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Manyetik Parçacık Görüntüleme (MPI) Relaxometresi</td>
          <td>Süperparamanyetik nanoparçacıkların dinamik manyetik relaksasyon yanıtlarının, PSF çözünürlüğünün ve MPI sinyal kalitesinin karakterizasyonu</td>
          <td><span class="mdr-tag mdr-tag--green">Merkez Tarafından Geliştirildi</span></td>
        </tr>
        <tr>
          <td>MPI Tarayıcı Prototipi ve Seçim Alanı Bobinleri</td>
          <td>Manyetik alansız nokta (FFP) ve çizgi (FFL) geometrisi ile 2B/3B radyasyonsuz biyomedikal görüntü elde etme deneyleri</td>
          <td><span class="mdr-tag mdr-tag--blue">Aktif AR-GE</span></td>
        </tr>
        <tr>
          <td>Hızlı Sinyal Ölçüm ve Osiloskop İstasyonu</td>
          <td>Yüksek frekanslı analog ve dijital sinyal analizi, RF empedans eşleme ve bobin kalibrasyonları</td>
          <td><span class="mdr-tag mdr-tag--slate">Laboratuvar Altyapısı</span></td>
        </tr>
        <tr>
          <td>Kimyasal Sentez ve Fonksiyonlaştırma Düzeneği</td>
          <td>Birlikte çöktürme (co-precipitation), hidrotermal ve termal bozunma yöntemleriyle nanopartikül üretimi ve yüzey kaplama</td>
          <td><span class="mdr-tag mdr-tag--slate">Laboratuvar Altyapısı</span></td>
        </tr>
        <tr>
          <td>Yüksek Başarımlı Hesaplama ve Rekonstrüksiyon Birimi</td>
          <td>GPU tabanlı hızlı görüntü rekonstrüksiyon algoritmaları, derin öğrenme modelleri ve elektromanyetik alan simülasyonları (COMSOL)</td>
          <td><span class="mdr-tag mdr-tag--purple">Hesaplama Altyapısı</span></td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="mdr-card mdr-card--flat mdr-card--soft mdr-left-blue">
    <span class="mdr-kicker">Hizmet Başvurusu</span>
    <h2>Cihaz Kullanımı ve Test/Analiz Hizmet Başvurusu</h2>
    <p>Envanterimizde yer alan sistemlerle ortak araştırma, nanoparçacık karakterizasyonu veya teknik danışmanlık talepleriniz için numune ve kapsam bilgilerinizi kurumsal e-posta adresimize ileterek başvuru sürecini başlatabilirsiniz.</p>
    <div class="mdr-btn-row">
      <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--navy">Başvuru E-Postası Gönder &rarr;</a>
      <a href="/arastirma-ve-altyapi/laboratuvarlar" class="mdr-btn mdr-btn--outline">Laboratuvarlar ve Süreç Detayı &rarr;</a>
    </div>
  </div>
</div>`;

const p10_en = `
<div class="mdr-wrap">
  ${hero('Infrastructure &amp; Services &bull; ITU MEDAR', 'Equipment &amp; Capability Inventory', 'In-house developed hardware platforms and core measurement, synthesis, and computing instruments at ITU MEDAR.')}

  <div class="mdr-table-wrap">
    <table class="mdr-table" aria-label="ITU MEDAR Equipment and Capability Inventory">
      <thead>
        <tr>
          <th scope="col">Instrument / System</th>
          <th scope="col">Technical Purpose &amp; Capabilities</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Magnetic Particle Imaging (MPI) Relaxometer</td>
          <td>Dynamic magnetic relaxation response, Point Spread Function (PSF) resolution, and MPI tracer signal quality characterization</td>
          <td><span class="mdr-tag mdr-tag--green">In-House Developed</span></td>
        </tr>
        <tr>
          <td>MPI Scanner Prototype &amp; Selection Field Coils</td>
          <td>Radiation-free 2D/3D biomedical imaging experiments using Field-Free Point (FFP) and Field-Free Line (FFL) geometries</td>
          <td><span class="mdr-tag mdr-tag--blue">Active R&amp;D</span></td>
        </tr>
        <tr>
          <td>High-Speed Signal Acquisition &amp; Oscilloscope Station</td>
          <td>High-frequency analog/digital signal analytics, RF impedance matching, and precision coil calibration</td>
          <td><span class="mdr-tag mdr-tag--slate">Lab Infrastructure</span></td>
        </tr>
        <tr>
          <td>Chemical Synthesis &amp; Surface Functionalization Setup</td>
          <td>Nanoparticle synthesis via co-precipitation, hydrothermal, and thermal decomposition methods with biocompatible coating</td>
          <td><span class="mdr-tag mdr-tag--slate">Lab Infrastructure</span></td>
        </tr>
        <tr>
          <td>High-Performance Computing &amp; Reconstruction Unit</td>
          <td>GPU-accelerated MPI image reconstruction, deep learning training, and COMSOL electromagnetic field simulations</td>
          <td><span class="mdr-tag mdr-tag--purple">Computing Infrastructure</span></td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="mdr-card mdr-card--flat mdr-card--soft mdr-left-blue">
    <span class="mdr-kicker">Service Requests</span>
    <h2>Instrument Access &amp; Testing/Analysis Applications</h2>
    <p>To initiate joint research, nanoparticle characterization, or technical consultancy using our equipment inventory, please send sample details and project scope to our institutional e-mail.</p>
    <div class="mdr-btn-row">
      <a href="mailto:nurcandogan@itu.edu.tr" class="mdr-btn mdr-btn--navy">Send Application E-Mail &rarr;</a>
      <a href="/arastirma-ve-altyapi/laboratuvarlar" class="mdr-btn mdr-btn--outline">Laboratories &amp; Workflow &rarr;</a>
    </div>
  </div>
</div>`;

// ============================================================================
// 11. DEVAM EDEN PROJELER (/projeler ve /projeler/devam-eden-projeler)
// ============================================================================
const p11_tr = `
<div class="mdr-wrap">
  ${hero('Araştırma ve Projeler &bull; İTÜ MEDAR', 'Devam Eden Araştırma Projeleri ve İş Birlikleri', 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) bünyesinde ulusal ve uluslararası fonlar tarafından desteklenen güncel AR-GE çalışmalarımız.')}

  <div class="mdr-stack">
    <div class="mdr-card mdr-left-blue">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--blue">TÜBİTAK 1001 Projesi &bull; Devam Ediyor</span>
        <span class="mdr-year">2024 – 2027</span>
      </div>
      <h2>Manyetik Parçacık Görüntüleme (MPI) İçin Yüksek Duyarlılıklı Çinko ve Nikel Katkılı Ferrit Nanopartikül İzleyicilerin Geliştirilmesi</h2>
      <p>Bu projede, Manyetik Parçacık Görüntüleme sistemlerinde daha düşük konsantrasyonlarda dahi yüksek sinyal/gürültü oranı (SNR) sağlayan biyouyumlu çekirdek-kabuk nanoparçacık izleyicilerin tasarımı ve karakterizasyonu hedeflenmektedir.</p>
      <div class="mdr-meta-bar"><strong>Proje Yürütücüsü:</strong> Prof. Dr. Nurcan DOĞAN &nbsp;&bull;&nbsp; <strong>Kurum:</strong> İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)</div>
    </div>

    <div class="mdr-card mdr-left-amber">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--amber">İTÜ BAP Altyapı Desteği &bull; Devam Ediyor</span>
        <span class="mdr-year">2024 – 2026</span>
      </div>
      <h2>Yeni Nesil Medikal Tanı Cihazları ve Biyosensör Donanım Laboratuvarı Altyapısının Kurulması</h2>
      <p>İTÜ Ayazağa Yerleşkesi bünyesinde taşınabilir tanı istasyonları ve MPI almaç sistemlerinin yüksek hassasiyetle test edilmesini sağlayacak prototipleme altyapısının güçlendirilmesi.</p>
      <div class="mdr-meta-bar"><strong>Proje Yürütücüsü:</strong> Prof. Dr. Nurcan DOĞAN &nbsp;&bull;&nbsp; <strong>Kurum:</strong> İstanbul Teknik Üniversitesi</div>
    </div>

    <div class="mdr-card mdr-left-green">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--green">Uluslararası Konsorsiyum &bull; Aktif</span>
        <span class="mdr-year">2025 – Günümüz</span>
      </div>
      <h2>Horizon Europe &amp; Marie Skłodowska-Curie Actions (MSCA) Doktora Ağı İş Birliği Programı</h2>
      <p>Avrupalı ortak üniversiteler ve araştırma merkezleriyle birlikte iyonlaştırıcı olmayan radyasyon prensipli tıbbi görüntüleme sistemlerinde araştırmacı değişim ve doktora eğitimi ağı geliştirilmesi.</p>
      <div class="mdr-meta-bar"><strong>Koordinasyon:</strong> İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)</div>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-card--soft mdr-left-navy">
    <span class="mdr-kicker mdr-kicker--navy">Paydaş İş Birlikleri</span>
    <h2>Akademik, Kamu ve Sanayi İş Birlikleri</h2>
    <p>Merkezimiz; TÜBİTAK, İTÜ BAP, Horizon Europe konsorsiyumları, tıp fakülteleri ve tıbbi cihaz sanayi paydaşları ile ortak AR-GE ve teknoloji transferi projeleri yürütmektedir.</p>
    <div class="mdr-btn-row">
      <a href="/projeler/tamamlanan-projeler" class="mdr-btn mdr-btn--navy">Tamamlanan Projeler &rarr;</a>
      <a href="/iletisim" class="mdr-btn mdr-btn--amber">İş Birliği Başvurusu &rarr;</a>
    </div>
  </div>
</div>`;

const p11_en = `
<div class="mdr-wrap">
  ${hero('Research &amp; Projects &bull; ITU MEDAR', 'Ongoing Research Projects &amp; Collaborations', 'Active national and international R&amp;D projects conducted at Istanbul Technical University Medical Devices Application and Research Center (MEDAR).')}

  <div class="mdr-stack">
    <div class="mdr-card mdr-left-blue">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--blue">TÜBİTAK 1001 &bull; Ongoing</span>
        <span class="mdr-year">2024 – 2027</span>
      </div>
      <h2>Development of High-Sensitivity Zinc and Nickel-Doped Ferrite Nanoparticle Tracers for Magnetic Particle Imaging (MPI)</h2>
      <p>Design and dynamic magnetic characterization of biocompatible core-shell nanoparticle tracers delivering high signal-to-noise ratio (SNR) even at low concentrations for MPI scanners.</p>
      <div class="mdr-meta-bar"><strong>Principal Investigator:</strong> Prof. Dr. Nurcan DOĞAN &nbsp;&bull;&nbsp; <strong>Institution:</strong> ITU MEDAR</div>
    </div>

    <div class="mdr-card mdr-left-amber">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--amber">ITU BAP Infrastructure &bull; Ongoing</span>
        <span class="mdr-year">2024 – 2026</span>
      </div>
      <h2>Establishment of Next-Generation Medical Diagnostic Devices and Biosensor Hardware Laboratory Infrastructure</h2>
      <p>Strengthening high-precision prototyping and testing infrastructure for portable diagnostic stations and MPI receive coil systems at ITU Ayazağa Campus.</p>
      <div class="mdr-meta-bar"><strong>Principal Investigator:</strong> Prof. Dr. Nurcan DOĞAN &nbsp;&bull;&nbsp; <strong>Institution:</strong> Istanbul Technical University</div>
    </div>

    <div class="mdr-card mdr-left-green">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--green">International Consortium &bull; Active</span>
        <span class="mdr-year">2025 – Present</span>
      </div>
      <h2>Horizon Europe &amp; Marie Skłodowska-Curie Actions (MSCA) Doctoral Network Initiative</h2>
      <p>Establishing an international doctoral training and researcher exchange network in radiation-free biomedical imaging with European partner universities and research centers.</p>
      <div class="mdr-meta-bar"><strong>Coordination:</strong> ITU Medical Devices Application and Research Center (MEDAR)</div>
    </div>
  </div>

  <div class="mdr-card mdr-card--flat mdr-card--soft mdr-left-navy">
    <span class="mdr-kicker mdr-kicker--navy">Partnerships</span>
    <h2>Academic, Public &amp; Industry Collaborations</h2>
    <p>ITU MEDAR conducts joint R&amp;D and technology transfer projects with TÜBİTAK, ITU BAP, Horizon Europe consortia, medical schools, and medical device manufacturers.</p>
    <div class="mdr-btn-row">
      <a href="/projeler/tamamlanan-projeler" class="mdr-btn mdr-btn--navy">Completed Projects &rarr;</a>
      <a href="/iletisim" class="mdr-btn mdr-btn--amber">Partnership Inquiry &rarr;</a>
    </div>
  </div>
</div>`;

// ============================================================================
// 12. TAMAMLANAN PROJELER (/projeler/tamamlanan-projeler)
// ============================================================================
const p12_tr = `
<div class="mdr-wrap">
  ${hero('Araştırma ve Projeler &bull; İTÜ MEDAR', 'Tamamlanan Araştırma Projeleri', 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) bünyesinde başarıyla sonuçlandırılmış, özgün donanım ve yüksek etkili SCI yayınlara dönüşmüş projelerimiz.')}

  <div class="mdr-stack">
    <div class="mdr-card mdr-left-green">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--green">TÜBİTAK 1001 Projesi &bull; Tamamlandı</span>
        <span class="mdr-year">2018 – 2021</span>
      </div>
      <h2>Manyetik Parçacık Görüntüleme (MPI) İçin Özgün Relaxometre Tasarımı ve Nanoparçacık Karakterizasyonu</h2>
      <p>Proje kapsamında süperparamanyetik nanoparçacıkların relaksasyon sürelerini yüksek doğrulukla ölçen Türkiye'deki ilk özgün MPI Relaxometre sistemi başarıyla üretilmiş ve uluslararası dergilerde (JMMM) yayımlanmıştır.</p>
      <div class="mdr-meta-bar"><strong>Proje Yürütücüsü:</strong> Prof. Dr. Nurcan DOĞAN &nbsp;&bull;&nbsp; <strong>Çıktı:</strong> <a href="https://doi.org/10.1016/j.jmmm.2021.168082" target="_blank" rel="noopener noreferrer" style="color:#0072bc;font-weight:700;">DOI: 10.1016/j.jmmm.2021.168082</a></div>
    </div>

    <div class="mdr-card mdr-left-green">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--green">TÜBİTAK 1002 Hızlı Destek Projesi &bull; Tamamlandı</span>
        <span class="mdr-year">2021 – 2022</span>
      </div>
      <h2>Manyetik Parçacık Görüntüleme Tarayıcısı İçin Kalıcı ve Elektromıknatıslarla Seçim Alanı Üretilmesi</h2>
      <p>MPI tarayıcılarında alan-serbest nokta (FFP) oluşturmak üzere hibrit kalıcı mıknatıs ve elektromıknatıs topolojilerinin geliştirilmesi ve deneysel doğrulanması gerçekleştirilmiştir.</p>
      <div class="mdr-meta-bar"><strong>Proje Yürütücüsü:</strong> Prof. Dr. Nurcan DOĞAN &nbsp;&bull;&nbsp; <strong>Çıktı:</strong> <a href="https://doi.org/10.1109/ACCESS.2022.3199341" target="_blank" rel="noopener noreferrer" style="color:#0072bc;font-weight:700;">DOI: 10.1109/ACCESS.2022.3199341</a></div>
    </div>
  </div>
</div>`;

const p12_en = `
<div class="mdr-wrap">
  ${hero('Research &amp; Projects &bull; ITU MEDAR', 'Completed Research Projects', 'Successfully completed projects translated into indigenous hardware platforms and high-impact SCI publications.')}

  <div class="mdr-stack">
    <div class="mdr-card mdr-left-green">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--green">TÜBİTAK 1001 &bull; Completed</span>
        <span class="mdr-year">2018 – 2021</span>
      </div>
      <h2>Design of Original MPI Relaxometer and Nanoparticle Characterization</h2>
      <p>Successfully produced Türkiye's first original MPI Relaxometer measuring dynamic relaxation times of superparamagnetic nanoparticles with high precision (published in JMMM).</p>
      <div class="mdr-meta-bar"><strong>Principal Investigator:</strong> Prof. Dr. Nurcan DOĞAN &nbsp;&bull;&nbsp; <strong>Output:</strong> <a href="https://doi.org/10.1016/j.jmmm.2021.168082" target="_blank" rel="noopener noreferrer" style="color:#0072bc;font-weight:700;">DOI: 10.1016/j.jmmm.2021.168082</a></div>
    </div>

    <div class="mdr-card mdr-left-green">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--green">TÜBİTAK 1002 &bull; Completed</span>
        <span class="mdr-year">2021 – 2022</span>
      </div>
      <h2>Generation of Selection Magnetic Field Using Hybrid Permanent and Electromagnets for MPI Scanners</h2>
      <p>Development and experimental validation of hybrid permanent-magnet and electromagnet topologies for Field-Free Point (FFP) generation in MPI scanners.</p>
      <div class="mdr-meta-bar"><strong>Principal Investigator:</strong> Prof. Dr. Nurcan DOĞAN &nbsp;&bull;&nbsp; <strong>Output:</strong> <a href="https://doi.org/10.1109/ACCESS.2022.3199341" target="_blank" rel="noopener noreferrer" style="color:#0072bc;font-weight:700;">DOI: 10.1109/ACCESS.2022.3199341</a></div>
    </div>
  </div>
</div>`;

// ============================================================================
// 13. KİTAPLAR / RAPORLAR VE ÇIKTILAR (/yayinlar/kitaplar-raporlar)
// ============================================================================
const p13_tr = `
<div class="mdr-wrap">
  ${hero('Yayınlar ve Çıktılar &bull; İTÜ MEDAR', 'Bilimsel Raporlar, Patentler, Veri Setleri ve Diğer Çıktılar', 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) bünyesinde üretilen özgün donanım çıktıları, teknik inceleme raporları, izleyici veri setleri ve fikri mülkiyet çalışmaları.')}

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-left-blue">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--blue">Özgün Donanım Çıktısı</span>
        <span class="mdr-year">2021 – 2026</span>
      </div>
      <h2>Türkiye'nin İlk Özgün MPI Relaxometre Sistemi</h2>
      <p>TÜBİTAK 1001 projesi kapsamında geliştirilen, süperparamanyetik nanoparçacıkların dinamik manyetik relaksasyon yanıtlarını mikrosaniye hassasiyetle ölçen özgün laboratuvar donanımı.</p>
      <a href="https://doi.org/10.1016/j.jmmm.2021.168082" target="_blank" rel="noopener noreferrer" class="mdr-link">DOI: 10.1016/j.jmmm.2021.168082 &rarr;</a>
    </div>

    <div class="mdr-card mdr-left-green">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--green">Teknik Değerlendirme Raporu</span>
        <span class="mdr-year">2022</span>
      </div>
      <h2>Biyomedikal MPI Tarayıcı Topolojileri ve Donanım Mimarileri İncelemesi</h2>
      <p>FFP/FFL manyetik alan yapıları, sürüş/seçim bobin tasarımları ve rekonstrüksiyon yaklaşımlarını karşılaştıran açık erişimli teknik inceleme.</p>
      <a href="https://doi.org/10.1109/ACCESS.2022.3199341" target="_blank" rel="noopener noreferrer" class="mdr-link">DOI: 10.1109/ACCESS.2022.3199341 &rarr;</a>
    </div>

    <div class="mdr-card mdr-left-amber">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--amber">Karakterizasyon Veri Setleri</span>
        <span class="mdr-year">2025 – 2026</span>
      </div>
      <h2>Spinel Ferrit (ZnFe₂O₄ / NiₓFe₃₋ₓO₄) MPI İzleyici Performans Verileri</h2>
      <p>Farklı yüzey kaplama ajanlarıyla üretilen nanoparçacıkların VSM, XRD, TEM ve MPI relaxometre sinyal kalitesi çıktıları.</p>
      <a href="https://doi.org/10.1021/acsomega.5c08672" target="_blank" rel="noopener noreferrer" class="mdr-link">DOI: 10.1021/acsomega.5c08672 &rarr;</a>
    </div>

    <div class="mdr-card mdr-left-purple">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--purple">Fikri Mülkiyet ve Arşiv</span>
        <span class="mdr-year">Sürekli</span>
      </div>
      <h2>Patent Başvuruları, Tezler ve Akademik Arşiv</h2>
      <p>Merkez bünyesinde yürütülen patent süreçleri, lisansüstü tezler ve açık bilim çıktıları İTÜ TTO ve İTÜ Akademi sistemleri üzerinden kurumsal olarak yayımlanmaktadır.</p>
      <a href="https://akademi.itu.edu.tr/nurcandogan" target="_blank" rel="noopener noreferrer" class="mdr-link">İTÜ Akademi Kurumsal Arşiv &rarr;</a>
    </div>
  </div>
</div>`;

const p13_en = `
<div class="mdr-wrap">
  ${hero('Publications &amp; Outputs &bull; ITU MEDAR', 'Scientific Reports, Patents, Datasets &amp; Other Outputs', 'Original hardware prototypes, technical evaluation reports, tracer datasets, and intellectual property produced at ITU MEDAR.')}

  <div class="mdr-grid-2">
    <div class="mdr-card mdr-left-blue">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--blue">Original Hardware Output</span>
        <span class="mdr-year">2021 – 2026</span>
      </div>
      <h2>Türkiye's First Original MPI Relaxometer System</h2>
      <p>Indigenously developed relaxometry hardware measuring microsecond-resolution dynamic magnetic relaxation responses of superparamagnetic nanoparticle tracers.</p>
      <a href="https://doi.org/10.1016/j.jmmm.2021.168082" target="_blank" rel="noopener noreferrer" class="mdr-link">DOI: 10.1016/j.jmmm.2021.168082 &rarr;</a>
    </div>

    <div class="mdr-card mdr-left-green">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--green">Technical Review Report</span>
        <span class="mdr-year">2022</span>
      </div>
      <h2>Biomedical MPI Scanner Topologies &amp; Hardware Architectures Review</h2>
      <p>Open-access technical evaluation comparing FFP/FFL magnetic field geometries, drive/selection coil designs, and image reconstruction techniques.</p>
      <a href="https://doi.org/10.1109/ACCESS.2022.3199341" target="_blank" rel="noopener noreferrer" class="mdr-link">DOI: 10.1109/ACCESS.2022.3199341 &rarr;</a>
    </div>

    <div class="mdr-card mdr-left-amber">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--amber">Characterization Datasets</span>
        <span class="mdr-year">2025 – 2026</span>
      </div>
      <h2>Spinel Ferrite (ZnFe₂O₄ / NiₓFe₃₋ₓO₄) MPI Tracer Performance Data</h2>
      <p>Experimental VSM, XRD, TEM, and MPI relaxometer signal quality outputs for surface-coated spinel ferrite nanoparticles.</p>
      <a href="https://doi.org/10.1021/acsomega.5c08672" target="_blank" rel="noopener noreferrer" class="mdr-link">DOI: 10.1021/acsomega.5c08672 &rarr;</a>
    </div>

    <div class="mdr-card mdr-left-purple">
      <div class="mdr-meta-row">
        <span class="mdr-tag mdr-tag--purple">IP &amp; Institutional Archive</span>
        <span class="mdr-year">Ongoing</span>
      </div>
      <h2>Patent Applications, Theses &amp; Academic Repository</h2>
      <p>Patent filings, graduate theses, and open-science tools produced at MEDAR are archived institutionally through ITU TTO and ITU Akademi.</p>
      <a href="https://akademi.itu.edu.tr/nurcandogan" target="_blank" rel="noopener noreferrer" class="mdr-link">ITU Akademi Repository &rarr;</a>
    </div>
  </div>
</div>`;

const FILES = {
  '01_anasayfa_icerik.html': wrapBilingual(p01_tr, p01_en),
  '02_hakkimizda_misyon_vizyon.html': wrapBilingual(p02_tr, p02_en),
  '03_arastirma_calisma_alanlari.html': wrapBilingual(p03_tr, p03_en),
  '04_yayinlar_makaleler.html': wrapBilingual(p04_tr, p04_en),
  '05_ekibimiz_ve_acik_pozisyonlar.html': wrapBilingual(p05_tr, p05_en),
  '06_iletisim_card_combined.html': wrapBilingual(p06_tr, p06_en),
  '07_hakkimizda_tarihce.html': wrapBilingual(p07_tr, p07_en),
  '08_hakkimizda_organizasyon.html': wrapBilingual(p08_tr, p08_en),
  '09_arastirma_laboratuvarlar.html': wrapBilingual(p09_tr, p09_en),
  '10_arastirma_cihaz_envanteri.html': wrapBilingual(p10_tr, p10_en),
  '11_projeler_devam_eden.html': wrapBilingual(p11_tr, p11_en),
  '12_projeler_tamamlanan.html': wrapBilingual(p12_tr, p12_en),
  '13_yayinlar_kitaplar_raporlar.html': wrapBilingual(p13_tr, p13_en)
};

for (const [name, html] of Object.entries(FILES)) {
  if (html.includes('Bingölbali')) {
    throw new Error('Forbidden surname detected in ' + name);
  }
  const dest = path.join(OUT_DIR, name);
  fs.writeFileSync(dest, html, 'utf8');
  console.log(`Generated ${name} (${html.length} chars)`);
}
console.log('All 13 clean bilingual Mozaik HTML files generated successfully!');

