const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'medar_database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ SQLite bağlantı hatası:', err.message);
    } else {
        console.log('✅ SQLite veritabanına başarıyla bağlanıldı:', dbPath);
    }
});

const SEED_TEAM_MEMBERS = [
    {
        slug: 'nurcan-dogan',
        name: 'Prof. Dr. Nurcan Doğan',
        role_tr: 'MEDAR Müdürü',
        role_en: 'Center Director',
        category: 'leadership',
        department_tr: 'İTÜ Fen-Edebiyat Fakültesi, Fizik Mühendisliği Bölümü',
        department_en: 'Faculty of Science and Letters, Department of Physics Engineering, ITU',
        bio_tr: "Prof. Dr. Nurcan Doğan, İstanbul Teknik Üniversitesi'nde manyetik rezonans ve manyetik görüntüleme teknolojileri, biyomedikal enstrümantasyon ve tıbbi cihaz geliştirme alanlarında çalışan bir araştırmacıdır. Doktora çalışmaları nükleer manyetik rezonans (NMR) ve nükleer kuadrupol rezonans (NQR) üzerine odaklanmış olup araştırma birikimi manyetik rezonans görüntüleme (MRI), hiperpolarize MRI, manyetik parçacık görüntüleme (MPI) ve manyetik parçacık relaksometrisi (MPR) teknolojilerini kapsamaktadır. Çalışmaları; ileri görüntüleme ve algılama sistemlerinin geliştirilmesi, elektromanyetik sistem tasarımı, fonksiyonel manyetik nanoparçacıklar ve manyetik biyosensörlerin biyomedikal uygulamalara entegrasyonu üzerine yoğunlaşmaktadır. İstanbul Teknik Üniversitesi Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (İTÜ MEDAR) Müdürü olarak yenilikçi tanı, görüntüleme ve tıbbi cihaz teknolojilerinin geliştirilmesine liderlik etmektedir.",
        bio_en: 'Prof. Dr. Nurcan Doğan is a researcher at Istanbul Technical University specializing in magnetic resonance and magnetic imaging technologies, biomedical instrumentation, and medical device development. Her doctoral research focused on nuclear magnetic resonance (NMR) and nuclear quadrupole resonance (NQR), with extensive expertise spanning MRI, hyperpolarized MRI, Magnetic Particle Imaging (MPI), and Magnetic Particle Relaxometry (MPR). Her work integrates electromagnetic system design, functional magnetic nanoparticles, and magnetic biosensors for biomedical applications. As Director of ITU MEDAR, she leads multidisciplinary R&D in innovative diagnostic, imaging, and medical device technologies.',
        research_tags_tr: 'MPI, MPR, MRI / Hiperpolarize MRI, Biyomedikal Enstrümantasyon, Manyetik Nanoparçacıklar, Manyetik Biyosensörler',
        research_tags_en: 'MPI, MPR, MRI / Hyperpolarized MRI, Biomedical Instrumentation, Magnetic Nanoparticles, Magnetic Biosensors',
        email: 'nurcandogan@itu.edu.tr',
        akademi_url: 'https://akademi.itu.edu.tr/nurcandogan/',
        scholar_url: 'https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en',
        scholar_user_id: '8-Yl4vEAAAAJ',
        photo_url: '/images/team/nurcan-dogan.jpg',
        display_order: 1
    },
    {
        slug: 'abdulhalim-kilic',
        name: 'Doç. Dr. Abdulhalim Kılıç',
        role_tr: 'MEDAR Müdür Yardımcısı',
        role_en: 'Deputy Center Director',
        category: 'leadership',
        department_tr: 'İTÜ Fen-Edebiyat Fakültesi, Moleküler Biyoloji ve Genetik Bölümü',
        department_en: 'Faculty of Science and Letters, Department of Molecular Biology and Genetics, ITU',
        bio_tr: "Doç. Dr. Abdulhalim Kılıç, İstanbul Teknik Üniversitesi'nde nanobiyoteknoloji, biyomimetik sistemler ve sentetik biyoloji alanlarında çalışan bir araştırmacıdır. Araştırmaları; nanoplasmonik biyosensörler, nanoparçacık–biyolojik arayüz etkileşimleri, protein immobilizasyonu, biyomimetik lipid membranlar ve aşağıdan-yukarı (bottom-up) sentetik biyoloji sistemlerine odaklanmaktadır. Çalışmalarında yüzey kimyası, biyomoleküler etkileşimler ve işlevsel biyolojik sistemlerin tasarımını bir araya getirerek biyolojik arayüzlerin mekanizmalarını ve yapay hücresel sistemlerin oluşumunu araştırmaktadır.",
        bio_en: 'Assoc. Prof. Dr. Abdulhalim Kılıç is a researcher at Istanbul Technical University working in nanobiotechnology, biomimetic systems, and synthetic biology. His research focuses on nanoplasmonic biosensors, nanoparticle–biointerface interactions, protein immobilization, biomimetic lipid membranes, QCM-D biosensing, and bottom-up synthetic biology. By combining surface chemistry, biomolecular interactions, and functional biological system design, he investigates biological interface mechanisms and artificial cellular architectures.',
        research_tags_tr: 'Nanobiyoteknoloji, Nanoplasmonik Biyosensörler, Biyomimetik Lipid Membranlar, Sentetik Biyoloji, QCM-D, Protein İmmobilizasyonu',
        research_tags_en: 'Nanobiotechnology, Nanoplasmonic Biosensors, Biomimetic Lipid Membranes, Synthetic Biology, QCM-D, Protein Immobilization',
        email: 'kilicabd@itu.edu.tr',
        akademi_url: 'https://akademi.itu.edu.tr/kilicabd/',
        scholar_url: 'https://scholar.google.com/citations?user=goatb60AAAAJ&hl=en',
        scholar_user_id: 'goatb60AAAAJ',
        photo_url: '/images/team/abdulhalim-kilic.png',
        display_order: 2
    },
    {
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
        display_order: 3
    }
];

// Tabloları oluştur ve başlangıç verilerini yükle
db.serialize(() => {
    // 1. POSTS TABLOSU (Haber, Duyuru, Etkinlik)
    db.run(`
        CREATE TABLE IF NOT EXISTS posts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            type TEXT NOT NULL CHECK(type IN ('announcement', 'news', 'event')),
            title TEXT NOT NULL,
            publish_date TEXT NOT NULL,
            event_date TEXT,
            location TEXT,
            external_link TEXT,
            content TEXT NOT NULL,
            media_url TEXT,
            media_type TEXT DEFAULT 'image',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // 2. PROJECTS TABLOSU (İki Dilli Projeler)
    db.run(`
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            code TEXT NOT NULL UNIQUE,
            title_tr TEXT NOT NULL,
            title_en TEXT NOT NULL,
            description_tr TEXT NOT NULL,
            description_en TEXT NOT NULL,
            tags_tr TEXT,
            tags_en TEXT,
            coordinator TEXT NOT NULL DEFAULT 'Prof. Dr. Nurcan DOĞAN',
            budget TEXT,
            start_date TEXT,
            end_date TEXT,
            web_link TEXT,
            status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'completed')),
            media_url TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // 3. APPLICATIONS TABLOSU (Aday Başvuruları & CV)
    db.run(`
        CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            applicant_name TEXT NOT NULL,
            applicant_surname TEXT NOT NULL,
            email TEXT NOT NULL,
            university TEXT NOT NULL,
            department TEXT NOT NULL,
            project_id INTEGER,
            project_title TEXT,
            cv_url TEXT NOT NULL,
            notes TEXT,
            applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(project_id) REFERENCES projects(id) ON DELETE SET NULL
        )
    `);

    // 4. SCHOLAR ARTICLES TABLOSU (Çoklu Akademisyen Google Scholar Önbelleği)
    db.run(`
        CREATE TABLE IF NOT EXISTS scholar_articles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            scholar_user_id TEXT DEFAULT '8-Yl4vEAAAAJ',
            researcher_name TEXT DEFAULT 'Prof. Dr. Nurcan Doğan',
            title TEXT NOT NULL,
            authors TEXT,
            publication TEXT,
            year INTEGER,
            citations INTEGER DEFAULT 0,
            url TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Mevcut scholar_articles tablosunda yeni sütunlar yoksa ekle (geriye dönük uyumluluk)
    db.all('PRAGMA table_info(scholar_articles)', (err, cols) => {
        if (!err && Array.isArray(cols)) {
            const names = cols.map(c => c.name);
            if (!names.includes('scholar_user_id')) {
                db.run("ALTER TABLE scholar_articles ADD COLUMN scholar_user_id TEXT DEFAULT '8-Yl4vEAAAAJ'");
            }
            if (!names.includes('researcher_name')) {
                db.run("ALTER TABLE scholar_articles ADD COLUMN researcher_name TEXT DEFAULT 'Prof. Dr. Nurcan Doğan'");
            }
        }
    });

    // 5. SCHOLAR SETTINGS TABLOSU
    db.run(`
        CREATE TABLE IF NOT EXISTS scholar_settings (
            key TEXT PRIMARY KEY,
            value TEXT
        )
    `);

    // 6. CONTACT MESSAGES TABLOSU (İletişim Formu & KVKK Onayı)
    db.run(`
        CREATE TABLE IF NOT EXISTS contact_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT,
            subject TEXT NOT NULL,
            message TEXT NOT NULL,
            kvkk_accepted INTEGER NOT NULL DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // 7. TEAM MEMBERS TABLOSU (Yönetim Kurulu, Müdür, Müdür Yardımcıları ve Araştırmacılar)
    db.run(`
        CREATE TABLE IF NOT EXISTS team_members (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            slug TEXT UNIQUE,
            name TEXT NOT NULL,
            role_tr TEXT NOT NULL,
            role_en TEXT NOT NULL,
            category TEXT NOT NULL DEFAULT 'leadership',
            department_tr TEXT,
            department_en TEXT,
            bio_tr TEXT,
            bio_en TEXT,
            research_tags_tr TEXT,
            research_tags_en TEXT,
            email TEXT,
            akademi_url TEXT,
            scholar_url TEXT,
            scholar_user_id TEXT,
            photo_url TEXT,
            display_order INTEGER DEFAULT 10,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Team seed (eksik olan yönetim üyelerini slug bazlı ekle)
    db.get('SELECT COUNT(*) AS count FROM team_members', (err, row) => {
        if (!err && row.count === 0) {
            console.log('🌱 team_members tablosuna MEDAR yönetim kadrosu ekleniyor...');
            const stmt = db.prepare(`
                INSERT OR IGNORE INTO team_members
                (slug, name, role_tr, role_en, category, department_tr, department_en, bio_tr, bio_en, research_tags_tr, research_tags_en, email, akademi_url, scholar_url, scholar_user_id, photo_url, display_order)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);
            SEED_TEAM_MEMBERS.forEach(m => {
                stmt.run(
                    m.slug, m.name, m.role_tr, m.role_en, m.category,
                    m.department_tr, m.department_en, m.bio_tr, m.bio_en,
                    m.research_tags_tr, m.research_tags_en, m.email,
                    m.akademi_url, m.scholar_url, m.scholar_user_id,
                    m.photo_url, m.display_order
                );
            });
            stmt.finalize();
        }
    });

    // Başlangıç Seed Verileri (Posts)
    db.get('SELECT COUNT(*) AS count FROM posts', (err, row) => {
        if (!err && row.count === 0) {
            console.log('🌱 Posts tablosuna örnek veriler ekleniyor...');
            const insertPost = db.prepare(`
                INSERT INTO posts (type, title, publish_date, event_date, location, external_link, content, media_url, media_type)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);

            insertPost.run(
                'announcement',
                'TÜBİTAK 1001 Projesi Kapsamında Doktora ve Post-Doc Bursiyer Çağrısı',
                '2026-11-01',
                null,
                'İTÜ Ayazağa Kampüsü, Fizik Mühendisliği',
                'https://medar-mozaik12b-test.itu.edu.tr/ekibimiz',
                'MEDAR bünyesinde yürütülen Manyetik Parçacık Görüntüleme (MPI), nanoplasmonik ve elektrokimyasal biyosensör projelerimizde görevlendirilmek üzere Doktora ve Doktora Sonrası (Post-Doc) araştırmacılar aranmaktadır.',
                null,
                'image'
            );

            insertPost.run(
                'news',
                'MEDAR Özgün MPI Relaxometre Laboratuvar Altyapısı Yenilendi',
                '2026-10-25',
                null,
                'İTÜ MEDAR Laboratuvarı',
                'https://medar-mozaik12b-test.itu.edu.tr/arastirma-ve-altyapi/laboratuvarlar',
                'Süperparamanyetik nanoparçacıkların dinamik relaksasyon ve harmonik spektrum analizlerini mikrosaniye hassasiyetinde gerçekleştiren özgün MPI Relaxometre sistemimizin ikinci faz kurulumu tamamlanmıştır.',
                null,
                'image'
            );

            insertPost.run(
                'event',
                'Biyomedikal Görüntüleme, Biyosensörler ve Nanoteknoloji Çalıştayı 2026',
                '2026-11-04',
                '2026-12-15 14:00',
                'İTÜ SDKM Salon B / Hibrit Yayın',
                'https://medar-mozaik12b-test.itu.edu.tr/iletisim',
                'Manyetik Parçacık Görüntüleme (MPI), nanoplasmonik biyosensörler, 2B nanomalzeme tabanlı esnek elektrotlar ve yapay zekâ destekli sinyal işleme konularının tartışılacağı çalıştayımız hibrit formatta düzenlenecektir.',
                null,
                'image'
            );

            insertPost.finalize();
        }
    });

    db.get('SELECT COUNT(*) AS count FROM projects', (err, row) => {
        if (!err && row.count === 0) {
            console.log('🌱 Projects tablosuna örnek veriler ekleniyor...');
            const insertProject = db.prepare(`
                INSERT INTO projects (code, title_tr, title_en, description_tr, description_en, tags_tr, tags_en, coordinator, budget, start_date, end_date, web_link, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);

            insertProject.run(
                'TUBITAK-1001-MPI',
                'Manyetik Parçacık Görüntüleme (MPI) İçin Yüksek Duyarlılıklı Ferrit Nanopartikül İzleyicilerin Geliştirilmesi',
                'Development of High-Sensitivity Ferrite Nanoparticle Tracers for Magnetic Particle Imaging (MPI)',
                'Düşük konsantrasyonlarda dahi yüksek SNR sağlayan biyouyumlu çekirdek-kabuk süperparamanyetik nanoparçacık izleyicilerin kimyasal sentezi, fonksiyonlaştırılması ve relaksometre ile karakterizasyonu.',
                'Chemical synthesis, functionalization and characterization with relaxometer of biocompatible core-shell superparamagnetic nanoparticle tracers providing high SNR even at low concentrations.',
                'MPI, SPION, Biyomalzeme, Teranostik',
                'MPI, SPION, Biomaterials, Theranostics',
                'Prof. Dr. Nurcan Doğan',
                '2.450.000 ₺',
                '2024-03-01',
                '2027-03-01',
                'https://medar-mozaik12b-test.itu.edu.tr/projeler/devam-eden-projeler',
                'active'
            );

            insertProject.run(
                'BAP-ALTYAPI-2024',
                'Yeni Nesil Medikal Tanı Cihazları ve Biyosensör Donanım Laboratuvarı Altyapısının Kurulması',
                'Establishment of Next-Generation Medical Diagnostic Devices and Biosensor Hardware Laboratory Infrastructure',
                'Taşınabilir medikal tanı istasyonları, bobin topolojileri ve yüksek hızlı sinyal işleme donanımlarının prototiplenmesi için AR-GE altyapı kurulumu.',
                'Establishment of R&D infrastructure for prototyping portable medical diagnostic stations, coil topologies, and high-speed signal processing hardware.',
                'Donanım, Bobin Tasarımı, Sensör, BAP',
                'Hardware, Coil Design, Sensor, BAP',
                'Prof. Dr. Nurcan Doğan',
                '1.200.000 ₺',
                '2024-01-15',
                '2026-07-15',
                'https://medar-mozaik12b-test.itu.edu.tr/projeler/devam-eden-projeler',
                'active'
            );

            insertProject.run(
                'TUBITAK-1001-RELAX',
                'Manyetik Parçacık Görüntüleme (MPI) İçin Özgün Relaxometre Tasarımı ve Nanoparçacık Karakterizasyonu',
                'Design of Novel MPI Relaxometer and Nanoparticle Characterization for Magnetic Particle Imaging',
                'Süperparamanyetik nanoparçacıkların dinamik relaksasyon sürelerini yüksek hassasiyetle ölçen Türkiye’deki ilk özgün MPI relaxometre sisteminin geliştirilmesi.',
                'Development of Turkey’s first novel MPI relaxometer system measuring dynamic relaxation times of superparamagnetic nanoparticles with high precision.',
                'Relaxometre, Manyetizma, Prototip, Donanım',
                'Relaxometer, Magnetism, Prototype, Hardware',
                'Prof. Dr. Nurcan Doğan',
                '980.000 ₺',
                '2018-09-01',
                '2021-09-01',
                'https://medar-mozaik12b-test.itu.edu.tr/projeler/tamamlanan-projeler',
                'completed'
            );

            insertProject.finalize();
        }
    });

    db.get('SELECT COUNT(*) AS count FROM applications', (err, row) => {
        if (!err && row.count === 0) {
            console.log('🌱 Applications tablosuna örnek başvurular ekleniyor...');
            const insertApp = db.prepare(`
                INSERT INTO applications (applicant_name, applicant_surname, email, university, department, project_id, project_title, cv_url, notes)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);

            insertApp.run(
                'Ahmet', 'Yılmaz', 'ahmet.yilmaz@itu.edu.tr', 'İstanbul Teknik Üniversitesi',
                'Fizik Mühendisliği (Yüksek Lisans)', 1,
                'Manyetik Parçacık Görüntüleme (MPI) İçin Yüksek Duyarlılıklı Ferrit Nanopartikül İzleyicilerin Geliştirilmesi',
                '/uploads/sample_cv_ahmet_yilmaz.pdf',
                'Manyetik nanoparçacık sentezi ve SEM/TEM karakterizasyonu konusunda 2 yıllık laboratuvar tecrübem bulunmaktadır.'
            );

            insertApp.run(
                'Zeynep', 'Kaya', 'zeynep.kaya@boun.edu.tr', 'Boğaziçi Üniversitesi',
                'Biyomedikal Mühendisliği (Doktora Adayı)', 1,
                'Manyetik Parçacık Görüntüleme (MPI) İçin Yüksek Duyarlılıklı Ferrit Nanopartikül İzleyicilerin Geliştirilmesi',
                '/uploads/sample_cv_zeynep_kaya.pdf',
                'Manyetik hipertermi ve MPI almaç sistemleri simülasyonları üzerine çalışmak istiyorum.'
            );

            insertApp.run(
                'Can', 'Demir', 'can.demir@metu.edu.tr', 'Orta Doğu Teknik Üniversitesi',
                'Elektrik-Elektronik Mühendisliği (Mezun)', 2,
                'Yeni Nesil Medikal Tanı Cihazları ve Biyosensör Donanım Laboratuvarı Altyapısının Kurulması',
                '/uploads/sample_cv_can_demir.pdf',
                'RF bobin tasarımı ve FPGA tabanlı sinyal işleme konularında uzmanım.'
            );

            insertApp.finalize();
        }
    });
});

db.SEED_TEAM_MEMBERS = SEED_TEAM_MEMBERS;
module.exports = db;
