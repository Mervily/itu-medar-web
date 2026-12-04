// İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)
// PDF Standart Şablonuna (İTÜ Araştırma Dekanlığı) Göre Yapılandırılmış İki Dilli (TR / EN) İçerik Verisi

export const OFFICIAL_CENTER = {
  tr: {
    fullName: 'İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi',
    shortName: 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)',
    acronym: 'MEDAR',
    typeLabel: 'Uygulama ve Araştırma Merkezi (Uyg-Ar)',
    university: 'İstanbul Teknik Üniversitesi (İTÜ)',
    directorName: 'Prof. Dr. Nurcan DOĞAN',
    directorRole: 'Merkez Müdürü',
    directorDept: 'İTÜ Fen-Edebiyat Fakültesi, Fizik Mühendisliği Bölümü Öğretim Üyesi',
    email: 'nurcandogan@itu.edu.tr',
    kvkkEmail: 'kisiselveri@itu.edu.tr',
    phone: '+90 (212) 285 30 30',
    phoneNote: 'İTÜ Ayazağa Yerleşkesi Kurumsal Santral (Fizik Mühendisliği Bölümü / MEDAR)',
    addressLine1: 'İstanbul Teknik Üniversitesi (İTÜ) Ayazağa Yerleşkesi',
    addressLine2: 'Fen-Edebiyat Fakültesi, Fizik Mühendisliği Bölümü Zemin Kat Laboratuvarları',
    addressLine3: '34469 Maslak, Sarıyer / İstanbul, Türkiye',
    regulationTitle: 'İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi Yönetmeliği',
    regulationRef: '29 Eylül 2019 tarihli ve 30903 sayılı Resmî Gazete',
    regulationBasis: '2547 sayılı Yükseköğretim Kanunu\'nun 7 nci maddesinin birinci fıkrasının (d) bendinin (2) numaralı alt bendi ile 14 üncü maddesi',
    lastUpdated: 'Kasım 2026',
    contentOwner: 'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) Yönetimi'
  },
  en: {
    fullName: 'Istanbul Technical University Medical Devices Application and Research Center',
    shortName: 'ITU Medical Devices Application and Research Center (MEDAR)',
    acronym: 'MEDAR',
    typeLabel: 'Application and Research Center (Uyg-Ar)',
    university: 'Istanbul Technical University (ITU)',
    directorName: 'Prof. Dr. Nurcan DOĞAN',
    directorRole: 'Center Director',
    directorDept: 'Faculty of Science and Letters, Department of Physics Engineering, ITU',
    email: 'nurcandogan@itu.edu.tr',
    kvkkEmail: 'kisiselveri@itu.edu.tr',
    phone: '+90 (212) 285 30 30',
    phoneNote: 'ITU Ayazağa Campus Institutional Switchboard (Physics Engineering Dept. / MEDAR)',
    addressLine1: 'Istanbul Technical University (ITU) Ayazağa Campus',
    addressLine2: 'Faculty of Science and Letters, Department of Physics Engineering, Ground Floor Labs',
    addressLine3: '34469 Maslak, Sarıyer / Istanbul, Türkiye',
    regulationTitle: 'Regulation of Istanbul Technical University Medical Devices Application and Research Center',
    regulationRef: 'Official Gazette of the Republic of Türkiye, No. 30903, dated September 29, 2019',
    regulationBasis: 'Subparagraph (2) of paragraph (d) of the first clause of Article 7 and Article 14 of Higher Education Law No. 2547',
    lastUpdated: 'November 2026',
    contentOwner: 'ITU Medical Devices Application and Research Center (MEDAR) Administration'
  }
};

export const OFFICIAL_LINKS = {
  resmiGazete: 'https://www.resmigazete.gov.tr/',
  mevzuatGov: 'https://www.mevzuat.gov.tr/',
  ituYaziIsleri: 'https://yaziisleri.itu.edu.tr/',
  ituKurumsalKimlik: 'https://ipd.itu.edu.tr/kurumsal-kimlik',
  ituArdek: 'https://ardek.itu.edu.tr/',
  akademiProfile: 'https://akademi.itu.edu.tr/nurcandogan',
  googleScholar: 'https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en',
  googleMaps: 'https://maps.google.com/?q=41.1055,29.0252',
  social: [
    { name: 'İTÜ Resmî Web Sitesi', nameEn: 'ITU Official Website', href: 'https://www.itu.edu.tr/' },
    { name: 'Facebook (İTÜ)', nameEn: 'Facebook', href: 'https://www.facebook.com/itu1773' },
    { name: 'X / Twitter (İTÜ)', nameEn: 'X / Twitter', href: 'https://twitter.com/itu1773' },
    { name: 'YouTube (İTÜ)', nameEn: 'YouTube', href: 'https://www.youtube.com/itu1773' },
    { name: 'Instagram (İTÜ)', nameEn: 'Instagram', href: 'https://www.instagram.com/itu1773/' },
    { name: 'LinkedIn (İTÜ)', nameEn: 'LinkedIn', href: 'https://www.linkedin.com/school/itu1773' }
  ]
};

export const RESEARCH_AREAS = [
  {
    id: 'devices',
    accent: '#0072bc',
    titleTr: 'Medikal Cihaz Geliştirme ve Donanım Tasarımı',
    titleEn: 'Medical Device Development & Hardware Engineering',
    subtitleTr: 'MPI Tarayıcı Prototipleme, Sensör ve Enstrümantasyon',
    subtitleEn: 'MPI Scanner Prototyping, Sensors & Instrumentation',
    descTr: 'Yeni nesil radyasyonsuz tanı ve görüntüleme sistemlerinin sıfırdan tasarımı, elektronik kart (PCB) mimarisi, manyetik alan üreteçleri, gradyan bobinleri ve gömülü sistem entegrasyonu yürütülmektedir.',
    descEn: 'End-to-end design of radiation-free diagnostic and imaging systems, PCB architecture, magnetic field generators, gradient coils, and embedded system integration.',
    bulletsTr: [
      'Manyetik Parçacık Görüntüleme (MPI) tarayıcı ve relaxometre sistemleri',
      'Taşınabilir (point-of-care) ölçüm ve biyomedikal analiz cihazları',
      'Sensör, biyosensör ve mikro-elektromekanik sistemler (MEMS)',
      'Hibrit görüntüleme, gömülü sistemler ve cihaz minyatürizasyonu'
    ],
    bulletsEn: [
      'Magnetic Particle Imaging (MPI) scanners and relaxometer hardware',
      'Portable (point-of-care) measurement and biomedical diagnostic devices',
      'Sensors, biosensors and micro-electromechanical systems (MEMS)',
      'Hybrid imaging, embedded electronics and hardware miniaturization'
    ],
    tagsTr: ['Medikal Cihazlar', 'MPI', 'Tanı Teknolojileri', 'Biyosensörler', 'Gömülü Sistemler'],
    tagsEn: ['Medical Devices', 'MPI', 'Diagnostics', 'Biosensors', 'Embedded Systems']
  },
  {
    id: 'signal-ai',
    accent: '#10b981',
    titleTr: 'Sinyal İşleme, Yazılım ve Yapay Zekâ',
    titleEn: 'Signal Processing, Software & Artificial Intelligence',
    subtitleTr: 'Biyomedikal Sinyal Analitiği, Rekonstrüksiyon ve Klinik Karar Destek',
    subtitleEn: 'Biomedical Signal Analytics, Reconstruction & Clinical Decision Support',
    descTr: 'Biyomedikal sensörlerden ve görüntüleme ünitelerinden alınan yüksek frekanslı sinyallerin filtrelenmesi, Fourier/dalgacık analizleri, görüntü rekonstrüksiyonu ve derin öğrenme tabanlı erken tanı algoritmaları geliştirilmektedir.',
    descEn: 'Filtering of high-frequency biomedical signals, spectral modeling, image reconstruction algorithms, and deep learning architectures for early clinical diagnosis.',
    bulletsTr: [
      'Medikal sinyal analizi, spektral modelleme ve sayısal sinyal işleme (SSİ)',
      'MPI ve biyomedikal görüntü işleme & hızlı rekonstrüksiyon',
      'Derin öğrenme mimarileri (CNN, Vision Transformers) ve makine öğrenmesi',
      'Yapay zekâ destekli klinik karar destek ve veri analitiği sistemleri'
    ],
    bulletsEn: [
      'Medical signal analysis, spectral modeling, and digital signal processing (DSP)',
      'MPI and biomedical image processing & fast reconstruction',
      'Deep learning architectures (CNN, Vision Transformers) and machine learning',
      'AI-assisted clinical decision support and biomedical data analytics'
    ],
    tagsTr: ['Sinyal İşleme', 'Yapay Zekâ', 'Derin Öğrenme', 'Görüntü Rekonstrüksiyonu'],
    tagsEn: ['Signal Processing', 'Artificial Intelligence', 'Deep Learning', 'Image Reconstruction']
  },
  {
    id: 'biomaterials',
    accent: '#8b5cf6',
    titleTr: 'Fonksiyonel Malzeme ve Teranostik Biyomalzemeler',
    titleEn: 'Functional Materials & Theranostic Biomaterials',
    subtitleTr: 'Süperparamanyetik Nanoparçacıklar (SPION), Yüzey Mühendisliği ve Hipertermi',
    subtitleEn: 'Superparamagnetic Nanoparticles (SPION), Surface Chemistry & Hyperthermia',
    descTr: 'Görüntüleme ve hedefe yönelik tedavi amaçlı süperparamanyetik demiroksit (SPION), çinko ferrit ve nikel ferrit nanoparçacıkların kimyasal sentezi, biyouyumlu yüzey kaplaması ve ileri karakterizasyonu gerçekleştirilmektedir.',
    descEn: 'Chemical synthesis, biocompatible surface functionalization, and advanced characterization of SPION, zinc ferrite, and nickel ferrite nanoparticles for simultaneous diagnosis and therapy.',
    bulletsTr: [
      'Süperparamanyetik nanoparçacık (SPION) ve spinel ferrit sentezi',
      'Biyouyumlu yüzey fonksiyonlaştırması (PEG, CTAB, polimer kaplamalar)',
      'MPI izleyici (tracer) kontrast geliştirme ve hücre işaretleme',
      'Manyetik hipertermi, kontrollü ilaç salımı ve ileri karakterizasyon (VSM, XRD, TEM)'
    ],
    bulletsEn: [
      'Superparamagnetic nanoparticle (SPION) and spinel ferrite synthesis',
      'Biocompatible surface functionalization (PEG, CTAB, polymer coatings)',
      'MPI tracer contrast engineering and cellular labeling',
      'Magnetic hyperthermia, targeted therapy, and characterization (VSM, XRD, TEM)'
    ],
    tagsTr: ['SPION', 'Nanomalzeme', 'Teranostik', 'Manyetik Hipertermi'],
    tagsEn: ['SPION', 'Nanomaterials', 'Theranostics', 'Magnetic Hyperthermia']
  }
];

export const HISTORY_MILESTONES = [
  {
    year: '2012',
    accent: '#0072bc',
    titleTr: 'Manyetik Nanomalzemeler ve Biyomedikal Görüntüleme Temelleri',
    titleEn: 'Foundations in Magnetic Nanomaterials & Biomedical Imaging',
    descTr: 'Prof. Dr. Nurcan DOĞAN\'ın doktora araştırmalarıyla süperparamanyetik nanoparçacıkların (SPION) biyomedikal görüntüleme ve tanı sistemlerindeki potansiyeli üzerine çalışmalar başlatıldı.',
    descEn: 'Foundational research initiated on superparamagnetic nanoparticles (SPION) and their applications in biomedical diagnostics and imaging.'
  },
  {
    year: '2015',
    accent: '#f59e0b',
    titleTr: 'Uluslararası Araştırmalar: UC Berkeley & Lawrence Berkeley National Laboratory',
    titleEn: 'International Research: UC Berkeley & Lawrence Berkeley Lab',
    descTr: 'ABD\'de UC Berkeley ve LBNL bünyesinde yürütülen doktora sonrası araştırmalarla Manyetik Parçacık Görüntüleme (MPI) donanımları ve kuantum optik alanında ileri düzey uluslararası deneyim kazanıldı.',
    descEn: 'Postdoctoral research at UC Berkeley and LBNL advanced international expertise in Magnetic Particle Imaging (MPI) hardware and quantum optics.'
  },
  {
    year: '2019',
    accent: '#38bdf8',
    titleTr: 'Merkez Yönetmeliğinin Resmî Gazete\'de Yayımlanması',
    titleEn: 'Official Establishment Regulation Published',
    descTr: '29 Eylül 2019 tarihli ve 30903 sayılı Resmî Gazete\'de yayımlanan yönetmelik ile İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (Uyg-Ar) kurumsal statü kazandı.',
    descEn: 'Istanbul Technical University Medical Devices Application and Research Center was officially established via Regulation published in Official Gazette No. 30903 on September 29, 2019.'
  },
  {
    year: '2021',
    accent: '#10b981',
    titleTr: 'Özgün MPI Relaxometre Sisteminin Geliştirilmesi',
    titleEn: 'Development of Original MPI Relaxometer System',
    descTr: 'Süperparamanyetik nanoparçacıkların dinamik manyetik karakterizasyonu için Türkiye\'deki ilk özgün MPI Relaxometre cihazı geliştirildi ve uluslararası literatüre kazandırıldı (JMMM).',
    descEn: 'First original MPI Relaxometer system in Türkiye developed for dynamic magnetic nanoparticle characterization and published in JMMM.'
  },
  {
    year: '2023+',
    accent: '#8b5cf6',
    titleTr: 'İTÜ MEDAR Ekosisteminin Genişlemesi',
    titleEn: 'Expansion of the ITU MEDAR Research Ecosystem',
    descTr: 'Prof. Dr. Nurcan DOĞAN\'ın İTÜ Fizik Mühendisliği Bölümü\'ne katılması ve Merkez Müdürlüğü göreviyle birlikte; medikal cihaz donanımı, yapay zekâ ve teranostik biyomalzemeler tek çatı altında birleştirilerek ulusal ve uluslararası projelerle büyütüldü.',
    descEn: 'Under the directorship of Prof. Dr. Nurcan DOĞAN at ITU Physics Engineering, medical hardware, AI signal processing, and theranostic biomaterials were united under a multidisciplinary research hub.'
  }
];

export const LABORATORIES = [
  {
    accent: '#0072bc',
    titleTr: 'Manyetik Parçacık Görüntüleme (MPI) ve Enstrümantasyon Laboratuvarı',
    titleEn: 'Magnetic Particle Imaging (MPI) & Instrumentation Laboratory',
    descTr: 'Manyetik Parçacık Görüntüleme tarayıcı prototipleri, seçim ve sürüş manyetik alan bobinleri, almaç bobinleri ve analog/dijital sinyal algılama zincirlerinin geliştirildiği ve kalibre edildiği ana donanım laboratuvarıdır.',
    descEn: 'Core hardware laboratory dedicated to prototyping MPI scanners, selection/drive magnetic field coils, receive coils, and analog/digital signal acquisition chains.',
    capabilitiesTr: [
      'MPI Tarayıcı donanım tasarımı, FFP/FFL bobin topolojisi ve kalibrasyon',
      'MPI Relaxometre ile nanoparçacık dinamik relaksasyon ve harmonik testleri',
      'Yüksek frekanslı biyomedikal sensör ve analog ön-uç (AFE) doğrulama deneyleri'
    ],
    capabilitiesEn: [
      'MPI scanner hardware design, FFP/FFL coil topology, and calibration',
      'Dynamic nanoparticle relaxation and harmonic spectroscopy via MPI Relaxometer',
      'High-frequency biomedical sensor and analog front-end (AFE) validation'
    ]
  },
  {
    accent: '#10b981',
    titleTr: 'Nanomalzeme Sentez ve Teranostik Biyomalzeme Laboratuvarı',
    titleEn: 'Nanomaterial Synthesis & Theranostic Biomaterials Laboratory',
    descTr: 'Biyomedikal amaçlı süperparamanyetik demiroksit (SPION), çinko ferrit ve nikel ferrit nanoparçacıklarının kimyasal sentezi, biyouyumlu yüzey fonksiyonlaştırması (PEG, CTAB, polimerler) ve karakterizasyon hazırlıklarının yürütüldüğü laboratuvardır.',
    descEn: 'Laboratory dedicated to chemical synthesis, biocompatible surface functionalization (PEG, CTAB, polymers), and characterization preparation of SPION, ZnFe2O4, and NiFe2O4 nanoparticles.',
    capabilitiesTr: [
      'Birlikte çöktürme, hidrotermal ve termal bozunma yöntemleriyle izleyici (tracer) sentezi',
      'Hücre hedefleme, yüzey kimyası ve kolloidal kararlılık optimizasyonu',
      'Manyetik hipertermi ve kontrollü ilaç salımı ön değerlendirme çalışmaları'
    ],
    capabilitiesEn: [
      'Tracer synthesis via co-precipitation, hydrothermal, and thermal decomposition',
      'Cellular targeting, surface chemistry, and colloidal stability optimization',
      'Magnetic hyperthermia and controlled drug release pre-evaluation studies'
    ]
  }
];

export const EQUIPMENT_INVENTORY = [
  {
    nameTr: 'Manyetik Parçacık Görüntüleme (MPI) Relaxometresi',
    nameEn: 'Magnetic Particle Imaging (MPI) Relaxometer',
    purposeTr: 'Süperparamanyetik nanoparçacıkların dinamik manyetik relaksasyon yanıtlarının, PSF genişliğinin ve MPI sinyal kalitesinin karakterizasyonu',
    purposeEn: 'Characterization of dynamic magnetic relaxation response, PSF FWHM, and MPI signal quality of superparamagnetic nanoparticles',
    statusTr: 'Özgün Tasarım / Aktif',
    statusEn: 'In-House Developed / Active',
    badgeColor: '#10b981'
  },
  {
    nameTr: 'MPI Tarayıcı Prototipi ve Seçim Alanı Bobinleri',
    nameEn: 'MPI Scanner Prototype & Selection Field Coils',
    purposeTr: 'Manyetik alansız nokta (FFP) ve çizgi (FFL) geometrileri ile 2B/3B radyasyonsuz biyomedikal görüntüleme prototip deneyleri',
    purposeEn: '2D/3D radiation-free biomedical imaging prototype experiments using FFP/FFL magnetic topologies',
    statusTr: 'Aktif AR-GE',
    statusEn: 'Active R&D',
    badgeColor: '#0072bc'
  },
  {
    nameTr: 'Yüksek Hızlı Sinyal Ölçüm ve Osiloskop İstasyonu',
    nameEn: 'High-Speed Signal Acquisition & Oscilloscope Station',
    purposeTr: 'Yüksek frekanslı analog/dijital sinyal analizi, RF empedans eşleme, gürültü tabanı ölçümü ve bobin kalibrasyonları',
    purposeEn: 'High-frequency analog/digital signal analysis, RF impedance matching, noise floor testing, and coil calibration',
    statusTr: 'Laboratuvar Altyapısı',
    statusEn: 'Lab Infrastructure',
    badgeColor: '#38bdf8'
  },
  {
    nameTr: 'Kimyasal Sentez ve Yüzey Fonksiyonlaştırma Düzeneği',
    nameEn: 'Chemical Synthesis & Surface Functionalization Setup',
    purposeTr: 'Kontrollü atmosfer altında çekirdek-kabuk nanopartikül üretimi, kaplama ve santrifüj/saflaştırma süreçleri',
    purposeEn: 'Controlled-atmosphere core-shell nanoparticle synthesis, coating, and purification processes',
    statusTr: 'Laboratuvar Altyapısı',
    statusEn: 'Lab Infrastructure',
    badgeColor: '#38bdf8'
  },
  {
    nameTr: 'Yüksek Başarımlı Hesaplama ve Rekonstrüksiyon Birimi',
    nameEn: 'High-Performance Computing & Reconstruction Unit',
    purposeTr: 'GPU tabanlı MPI görüntü rekonstrüksiyonu, derin öğrenme model eğitimi ve COMSOL elektromanyetik alan simülasyonları',
    purposeEn: 'GPU-accelerated MPI image reconstruction, deep learning training, and COMSOL electromagnetic simulations',
    statusTr: 'Hesaplama Altyapısı',
    statusEn: 'Computing Infrastructure',
    badgeColor: '#8b5cf6'
  }
];

export const COLLABORATIONS = [
  {
    categoryTr: 'Ulusal Fon ve Kamu Kurumları',
    categoryEn: 'National Funding & Public Institutions',
    accent: '#0072bc',
    itemsTr: [
      'TÜBİTAK (1001, 1002, 2211, 2221, 2232, 2236-A CoCirculation Programları)',
      'İstanbul Teknik Üniversitesi Bilimsel Araştırma Projeleri (İTÜ BAP)',
      'Türkiye Sağlık Enstitüleri Başkanlığı (TÜSEB) ve Tıbbi Cihaz Ekosistemi Paydaşları'
    ],
    itemsEn: [
      'TÜBİTAK (1001, 1002, 2211, 2221, 2232, 2236-A CoCirculation Programs)',
      'Istanbul Technical University Scientific Research Projects (ITU BAP)',
      'Health Institutes of Türkiye (TÜSEB) and Medical Device Ecosystem Stakeholders'
    ]
  },
  {
    categoryTr: 'Uluslararası Akademik İş Birlikleri',
    categoryEn: 'International Academic Collaborations',
    accent: '#10b981',
    itemsTr: [
      'University of California, Berkeley & Lawrence Berkeley National Laboratory (LBNL) araştırma ağı',
      'Horizon Europe ve Marie Skłodowska-Curie Actions (MSCA-DN / MSCA-PF) Avrupa konsorsiyum hazırlıkları',
      'Uluslararası çok disiplinli fizik, biyomedikal mühendisliği ve malzeme bilimi araştırma grupları'
    ],
    itemsEn: [
      'Research heritage and network with UC Berkeley & Lawrence Berkeley National Laboratory (LBNL)',
      'Horizon Europe and Marie Skłodowska-Curie Actions (MSCA-DN / MSCA-PF) European consortium initiatives',
      'International multidisciplinary physics, biomedical engineering, and materials science research groups'
    ]
  },
  {
    categoryTr: 'Üniversite–Sanayi ve Klinik İş Birlikleri',
    categoryEn: 'University–Industry & Clinical Partnerships',
    accent: '#f59e0b',
    itemsTr: [
      'Tıbbi cihaz üreticileri ve biyoteknoloji girişimleri ile ortak prototip geliştirme',
      'İTÜ ARI Teknokent ve teknoloji transfer ofisi (İTÜ TTO) üzerinden ticarileştirme ve patentleme',
      'Klinik araştırmacılar ve tıp fakülteleri ile tanısal doğrulama ve translasyonel çalışmalar'
    ],
    itemsEn: [
      'Joint prototyping with medical device manufacturers and biotech startups',
      'Commercialization and patenting via ITU ARI Teknokent and ITU Technology Transfer Office (TTO)',
      'Diagnostic validation and translational studies with clinical researchers and medical faculties'
    ]
  }
];

export const OTHER_OUTPUTS = [
  {
    typeTr: 'Özgün Donanım Çıktısı',
    typeEn: 'Original Hardware Output',
    year: '2021 – 2026',
    titleTr: 'Türkiye\'nin İlk Özgün Manyetik Parçacık Görüntüleme (MPI) Relaxometre Sistemi',
    titleEn: 'Türkiye\'s First Original Magnetic Particle Imaging (MPI) Relaxometer System',
    descTr: 'TÜBİTAK 1001 desteğiyle geliştirilen ve süperparamanyetik nanoparçacıkların dinamik relaksasyon yanıtlarını mikrosaniye çözünürlükte ölçen yerli karakterizasyon donanımı.',
    descEn: 'Indigenously designed characterization hardware supported by TÜBİTAK 1001 measuring dynamic magnetic relaxation of SPION tracers at microsecond resolution.',
    link: 'https://doi.org/10.1016/j.jmmm.2021.168082',
    linkLabel: 'DOI: 10.1016/j.jmmm.2021.168082'
  },
  {
    typeTr: 'Kapsamlı Derleme & Teknik Rapor',
    typeEn: 'Comprehensive Review & Technical Report',
    year: '2022',
    titleTr: 'Biyomedikal Uygulamalar İçin MPI Tarayıcı Topolojileri ve Donanım Mimarileri Değerlendirmesi',
    titleEn: 'Comprehensive Evaluation of Magnetic Particle Imaging (MPI) Scanners for Biomedical Applications',
    descTr: 'FFP/FFL manyetik alan geometrileri, bobin mimarileri, sinyal algılama ve görüntü rekonstrüksiyon yaklaşımlarını sistematik olarak karşılaştıran açık erişimli teknik inceleme (IEEE Access).',
    descEn: 'Open-access technical evaluation comparing FFP/FFL topologies, coil architectures, signal acquisition, and reconstruction methods (IEEE Access).',
    link: 'https://doi.org/10.1109/ACCESS.2022.3199341',
    linkLabel: 'DOI: 10.1109/ACCESS.2022.3199341'
  },
  {
    typeTr: 'Biyomalzeme & İzleyici Ajan Çıktısı',
    typeEn: 'Biomaterial & Tracer Output',
    year: '2025 – 2026',
    titleTr: 'Yüzey Kaplamalı ZnFe₂O₄ ve CTAB Kaplamalı NiₓFe₃₋ₓO₄ MPI İzleyici Ajanları',
    titleEn: 'Coated ZnFe₂O₄ and CTAB-Coated NiₓFe₃₋ₓO₄ Magnetic Nanoparticle MPI Tracers',
    descTr: 'Yüksek sinyal/gürültü oranına (SNR) sahip yeni nesil spinel ferrit nanopartikül formülasyonları ve deneysel MPI performans veri setleri (ACS Omega; Particle & Particle Systems Characterization).',
    descEn: 'High-SNR spinel ferrite nanoparticle formulations and experimental MPI performance characterization datasets (ACS Omega; Particle & Particle Systems Characterization).',
    link: 'https://doi.org/10.1021/acsomega.5c08672',
    linkLabel: 'DOI: 10.1021/acsomega.5c08672'
  },
  {
    typeTr: 'Fikri Mülkiyet & Açık Bilim',
    typeEn: 'Intellectual Property & Open Science',
    year: 'Sürekli',
    titleTr: 'Patent Başvuruları, Yazılım Araçları ve Kurumsal Akademik Arşiv',
    titleEn: 'Patent Applications, Software Tools & Institutional Repository',
    descTr: 'Merkez bünyesinde üretilen patent çalışmaları, MPI sinyal/rekonstrüksiyon yazılımları ve akademik tez çıktıları İTÜ TTO ve İTÜ Akademi üzerinden kurumsal olarak kayıt altına alınmaktadır.',
    descEn: 'Patent filings, MPI reconstruction software, and graduate theses produced at MEDAR are formally archived via ITU TTO and ITU Akademi.',
    link: 'https://akademi.itu.edu.tr/nurcandogan',
    linkLabel: 'İTÜ Akademi Kurumsal Profil'
  }
];

export const LEADERSHIP_TEAM = [
  {
    id: 1,
    slug: 'nurcan-dogan',
    name: 'Prof. Dr. Nurcan Doğan',
    role_tr: 'MEDAR Müdürü',
    role_en: 'Center Director',
    category: 'leadership',
    department_tr: 'İTÜ Fen-Edebiyat Fakültesi, Fizik Mühendisliği Bölümü',
    department_en: 'Faculty of Science and Letters, Department of Physics Engineering, ITU',
    bio_tr: "Prof. Dr. Nurcan Doğan, İstanbul Teknik Üniversitesi'nde manyetik rezonans ve manyetik görüntüleme teknolojileri, biyomedikal enstrümantasyon ve tıbbi cihaz geliştirme alanlarında çalışan bir araştırmacıdır. Doktora çalışmaları nükleer manyetik rezonans (NMR) ve nükleer kuadrupol rezonans (NQR) üzerine odaklanmış olup araştırma birikimi manyetik rezonans görüntüleme (MRI), hiperpolarize MRI, manyetik parçacık görüntüleme (MPI) ve manyetik parçacık relaksometrisi (MPR) teknolojilerini kapsamaktadır. Çalışmaları; ileri görüntüleme ve algılama sistemlerinin geliştirilmesi, elektromanyetik sistem tasarımı, fonksiyonel manyetik nanoparçacıklar ve manyetik biyosensörlerin biyomedikal uygulamalara entegrasyonu üzerine yoğunlaşmaktadır. İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (İTÜ MEDAR) Müdürü olarak yenilikçi tanı, görüntüleme ve tıbbi cihaz teknolojilerinin geliştirilmesine liderlik etmektedir.",
    bio_en: 'Prof. Dr. Nurcan Doğan is a researcher at Istanbul Technical University specializing in magnetic resonance and magnetic imaging technologies, biomedical instrumentation, and medical device development. Her doctoral research focused on NMR and NQR, with research expertise spanning MRI, hyperpolarized MRI, Magnetic Particle Imaging (MPI), and Magnetic Particle Relaxometry (MPR). Her work integrates electromagnetic system design, functional magnetic nanoparticles, and magnetic biosensors for biomedical applications. As Director of ITU MEDAR, she leads multidisciplinary R&D in innovative diagnostic, imaging, and medical device technologies.',
    research_tags_tr: 'MPI, MPR, MRI / Hiperpolarize MRI, Biyomedikal Enstrümantasyon, Manyetik Nanoparçacıklar, Manyetik Biyosensörler',
    research_tags_en: 'MPI, MPR, MRI / Hyperpolarized MRI, Biomedical Instrumentation, Magnetic Nanoparticles, Magnetic Biosensors',
    email: 'nurcandogan@itu.edu.tr',
    akademi_url: 'https://akademi.itu.edu.tr/nurcandogan/',
    scholar_url: 'https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en',
    scholar_user_id: '8-Yl4vEAAAAJ',
    photo_url: '/images/team/nurcan-dogan.jpg',
    accent: '#f59e0b'
  },
  {
    id: 2,
    slug: 'abdulhalim-kilic',
    name: 'Doç. Dr. Abdulhalim Kılıç',
    role_tr: 'MEDAR Müdür Yardımcısı',
    role_en: 'Deputy Center Director',
    category: 'leadership',
    department_tr: 'İTÜ Fen-Edebiyat Fakültesi, Moleküler Biyoloji ve Genetik Bölümü',
    department_en: 'Faculty of Science and Letters, Department of Molecular Biology and Genetics, ITU',
    bio_tr: "Doç. Dr. Abdulhalim Kılıç, İstanbul Teknik Üniversitesi'nde nanobiyoteknoloji, biyomimetik sistemler ve sentetik biyoloji alanlarında çalışan bir araştırmacıdır. Araştırmaları; nanoplasmonik biyosensörler, nanoparçacık–biyolojik arayüz etkileşimleri, protein immobilizasyonu, biyomimetik lipid membranlar ve aşağıdan-yukarı (bottom-up) sentetik biyoloji sistemlerine odaklanmaktadır. Çalışmalarında yüzey kimyası, biyomoleküler etkileşimler ve işlevsel biyolojik sistemlerin tasarımını bir araya getirerek biyolojik arayüzlerin mekanizmalarını ve yapay hücresel sistemlerin oluşumunu araştırmaktadır.",
    bio_en: 'Assoc. Prof. Dr. Abdulhalim Kılıç is a researcher at Istanbul Technical University working in nanobiotechnology, biomimetic systems, and synthetic biology. His research focuses on nanoplasmonic biosensors, nanoparticle–biointerface interactions, protein immobilization, biomimetic lipid membranes, QCM-D biosensing, and bottom-up synthetic biology. Combining surface chemistry, biomolecular interactions, and functional biological system design, he investigates biological interface mechanisms and artificial cellular architectures.',
    research_tags_tr: 'Nanobiyoteknoloji, Nanoplasmonik Biyosensörler, Biyomimetik Lipid Membranlar, Sentetik Biyoloji, QCM-D',
    research_tags_en: 'Nanobiotechnology, Nanoplasmonic Biosensors, Biomimetic Lipid Membranes, Synthetic Biology, QCM-D',
    email: 'kilicabd@itu.edu.tr',
    akademi_url: 'https://akademi.itu.edu.tr/kilicabd/',
    scholar_url: 'https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en',
    scholar_user_id: 'goatb60AAAAJ',
    photo_url: '/images/team/abdulhalim-kilic.png',
    accent: '#0072bc'
  },
  {
    id: 3,
    slug: 'aytekin-uzunoglu',
    name: 'Prof. Dr. Aytekin Uzunoğlu',
    role_tr: 'MEDAR Müdür Yardımcısı',
    role_en: 'Deputy Center Director',
    category: 'leadership',
    department_tr: 'İTÜ Kimya-Metalurji Fakültesi, Metalurji ve Malzeme Mühendisliği Bölümü',
    department_en: 'Faculty of Chemical and Metallurgical Engineering, Department of Metallurgical and Materials Engineering, ITU',
    bio_tr: "Prof. Dr. Aytekin Uzunoğlu, İstanbul Teknik Üniversitesi'nde fonksiyonel nanomalzemeler, elektrokimyasal sensörler ve esnek elektrot teknolojileri alanlarında çalışan bir araştırmacıdır. Araştırmaları; iki boyutlu nanomalzemeler, elektrokimyasal biyosensörler, nanoyapılı elektrotlar ve mürekkep püskürtmeli baskı teknikleriyle üretilen esnek sensör sistemlerine odaklanmaktadır. Çalışmalarında malzeme bilimi, elektrokimya ve ileri üretim tekniklerini bir araya getirerek sağlık ve çevre uygulamalarına yönelik yüksek hassasiyetli sensör platformlarının geliştirilmesi üzerine araştırmalar yürütmektedir.",
    bio_en: 'Prof. Dr. Aytekin Uzunoğlu is a researcher at Istanbul Technical University specializing in functional nanomaterials, electrochemical sensors, and flexible electrode technologies. His research centers on two-dimensional (2D) nanomaterials (MXenes, graphene), electrochemical biosensors, nanostructured electrodes, and inkjet-printed flexible sensing platforms. Combining materials science, electrochemistry, and additive fabrication, he develops high-sensitivity sensing platforms for healthcare and environmental diagnostics.',
    research_tags_tr: 'Fonksiyonel Nanomalzemeler, 2B Malzemeler (MXene/Grafen), Elektrokimyasal Biyosensörler, Esnek Elektrotlar, Inkjet Baskı',
    research_tags_en: 'Functional Nanomaterials, 2D Materials (MXene/Graphene), Electrochemical Biosensors, Flexible Electrodes, Inkjet Printing',
    email: 'auzunoglu@itu.edu.tr',
    akademi_url: 'https://akademi.itu.edu.tr/auzunoglu/',
    scholar_url: 'https://scholar.google.com/citations?user=90rZlF0AAAAJ&hl=en',
    scholar_user_id: '90rZlF0AAAAJ',
    photo_url: '/images/team/aytekin-uzunoglu.png',
    accent: '#10b981'
  }
];

export const DISCIPLINES = [
  'Fizik / Fizik Mühendisliği',
  'Biyomedikal Mühendisliği',
  'Elektrik - Elektronik Mühendisliği',
  'Bilgisayar Mühendisliği',
  'Yazılım Mühendisliği',
  'Yapay Zekâ ve Veri Bilimi',
  'Biyoteknoloji',
  'Moleküler Biyoloji ve Genetik',
  'Kimya / Kimya Mühendisliği',
  'Malzeme Bilimi ve Mühendisliği',
  'Nanomalzeme ve Nanomühendislik',
  'Matematik / Uygulamalı Matematik',
  'Makine Mühendisliği',
  'İlgili Temel Bilim & Mühendislik Alanları'
];

export const DISCIPLINES_EN = [
  'Physics / Physics Engineering',
  'Biomedical Engineering',
  'Electrical & Electronics Engineering',
  'Computer Engineering',
  'Software Engineering',
  'Artificial Intelligence & Data Science',
  'Biotechnology',
  'Molecular Biology & Genetics',
  'Chemistry / Chemical Engineering',
  'Materials Science & Engineering',
  'Nanomaterials & Nanoengineering',
  'Mathematics / Applied Mathematics',
  'Mechanical Engineering',
  'Related Basic Science & Engineering Fields'
];

