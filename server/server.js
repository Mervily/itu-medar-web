const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;
const AUTH_SECRET = process.env.AUTH_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 saat

app.disable('x-powered-by');

// Güvenlik HTTP başlıkları
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
});

// CORS (üretimde ALLOWED_ORIGINS env ile sınırlandırılabilir)
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
app.use(cors({
    origin: (origin, cb) => {
        if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
            return cb(null, true);
        }
        if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
            return cb(null, true);
        }
        return cb(new Error('CORS policy violation'));
    }
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Basit bellek içi Rate Limiter (brute-force ve form spam koruması)
function createRateLimiter(maxHits, windowMs, message) {
    const store = new Map();
    return (req, res, next) => {
        const ip = req.ip || req.socket?.remoteAddress || 'unknown';
        const now = Date.now();
        const entry = store.get(ip);
        if (!entry || now > entry.resetAt) {
            store.set(ip, { count: 1, resetAt: now + windowMs });
            return next();
        }
        if (entry.count >= maxHits) {
            return res.status(429).json({ success: false, error: message, message });
        }
        entry.count += 1;
        return next();
    };
}

const loginLimiter = createRateLimiter(15, 15 * 60 * 1000, 'Çok fazla giriş denemesi. Lütfen 15 dakika sonra tekrar deneyiniz.');
const publicFormLimiter = createRateLimiter(20, 15 * 60 * 1000, 'Çok fazla gönderim yapıldı. Lütfen daha sonra tekrar deneyiniz.');

// HMAC-SHA256 İmzalı Oturum Token Yardımcıları
function safeEqualStr(a, b) {
    const bufA = Buffer.from(String(a || ''), 'utf8');
    const bufB = Buffer.from(String(b || ''), 'utf8');
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
}

function signAuthToken(user) {
    const payload = Buffer.from(JSON.stringify({
        username: user.username,
        name: user.name,
        role: user.role,
        exp: Date.now() + TOKEN_TTL_MS
    })).toString('base64url');
    const sig = crypto.createHmac('sha256', AUTH_SECRET).update(payload).digest('base64url');
    return `${payload}.${sig}`;
}

function verifyAuthToken(token) {
    if (!token || typeof token !== 'string' || !token.includes('.')) return null;
    const [payload, sig] = token.split('.');
    const expected = crypto.createHmac('sha256', AUTH_SECRET).update(payload).digest('base64url');
    if (!safeEqualStr(sig, expected)) return null;
    try {
        const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
        if (!parsed.exp || Date.now() > parsed.exp) return null;
        return parsed;
    } catch {
        return null;
    }
}

function requireAdmin(req, res, next) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const user = verifyAuthToken(token);
    if (!user) {
        return res.status(401).json({ success: false, error: 'Yetkisiz erişim. Lütfen yönetici paneline giriş yapınız.' });
    }
    req.adminUser = user;
    return next();
}

// Uploads dizinini hazırla
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

function safeUnlinkUpload(relUrl) {
    if (!relUrl || typeof relUrl !== 'string' || !relUrl.startsWith('/uploads/')) return;
    const resolved = path.resolve(uploadsDir, path.basename(relUrl));
    if (resolved.startsWith(path.resolve(uploadsDir)) && fs.existsSync(resolved)) {
        try { fs.unlinkSync(resolved); } catch (e) {}
    }
}

// Örnek boş PDF oluştur (seed verileri için 404 vermemesi amacıyla)
['sample_cv_ahmet_yilmaz.pdf', 'sample_cv_zeynep_kaya.pdf', 'sample_cv_can_demir.pdf'].forEach(file => {
    const filePath = path.join(uploadsDir, file);
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj\n3 0 obj<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R/Resources<<>>>>endobj\nxref\n0 4\n0000000000 65535 f \n0000000010 00000 n \n0000000060 00000 n \n0000000115 00000 n \ntrailer<</Size 4/Root 1 0 R>>\nstartxref\n200\n%%EOF');
    }
});

// Statik Uploads (sandbox CSP ile aktif betik çalıştırılmasını engeller) ve Team Images servisi
app.use('/uploads', (req, res, next) => {
    res.setHeader('Content-Security-Policy', 'sandbox');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
}, express.static(uploadsDir));
app.use('/images', express.static(path.join(__dirname, '..', 'public', 'images')));

// Multer Storage Yapılandırması
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname).toLowerCase();
        const baseName = path.basename(file.originalname, path.extname(file.originalname)).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 60);
        cb(null, `${baseName}-${uniqueSuffix}${ext}`);
    }
});

const ALLOWED_EXTS = new Set(['jpeg', 'jpg', 'png', 'gif', 'webp', 'mp4', 'webm', 'pdf', 'doc', 'docx']);
const ALLOWED_MIMES = new Set([
    'image/jpeg', 'image/png', 'image/gif', 'image/webp',
    'video/mp4', 'video/webm',
    'application/pdf', 'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
]);

const upload = multer({
    storage,
    limits: { fileSize: 15 * 1024 * 1024 }, // 15 MB limit
    fileFilter: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
        const mime = (file.mimetype || '').toLowerCase();
        if (ALLOWED_EXTS.has(ext) && ALLOWED_MIMES.has(mime)) {
            cb(null, true);
        } else {
            cb(new Error('Desteklenmeyen dosya formatı! Yalnızca geçerli resim, video, PDF veya DOCX yükleyebilirsiniz.'));
        }
    }
});

// ==========================================
// 1. AUTH / GİRİŞ ROTASI
// ==========================================
app.post('/api/auth/login', loginLimiter, (req, res) => {
    const { username, password } = req.body || {};

    // Desteklenen yetkili hesaplar (üretimde .env üzerinden yapılandırılır)
    const validUsers = [
        {
            u: process.env.ADMIN_USERNAME || 'admin',
            p: process.env.ADMIN_PASSWORD || 'admin123',
            name: 'Sistem Yöneticisi',
            role: 'SuperAdmin'
        }
    ];
    if (process.env.DIRECTOR_EMAIL && process.env.DIRECTOR_PASSWORD) {
        validUsers.push({
            u: process.env.DIRECTOR_EMAIL,
            p: process.env.DIRECTOR_PASSWORD,
            name: 'Prof. Dr. Nurcan DOĞAN',
            role: 'Merkez Müdürü'
        });
    }

    const matched = validUsers.find(user =>
        (user.u.toLowerCase() === String(username || '').toLowerCase().trim()) &&
        safeEqualStr(user.p, password)
    );

    if (matched) {
        const userObj = {
            username: matched.u,
            name: matched.name,
            role: matched.role
        };
        const token = signAuthToken(userObj);
        return res.json({
            success: true,
            token,
            user: userObj,
            message: 'Giriş başarılı.'
        });
    } else {
        return res.status(401).json({
            success: false,
            message: 'Kullanıcı adı veya şifre hatalı! Lütfen bilgilerinizi kontrol edin.'
        });
    }
});

// ==========================================
// 2. DASHBOARD İSTATİSTİKLERİ
// ==========================================
app.get('/api/stats', (req, res) => {
    const query = `
        SELECT 
            (SELECT COUNT(*) FROM posts) AS total_posts,
            (SELECT COUNT(*) FROM posts WHERE type = 'announcement') AS total_announcements,
            (SELECT COUNT(*) FROM posts WHERE type = 'news') AS total_news,
            (SELECT COUNT(*) FROM posts WHERE type = 'event') AS total_events,
            (SELECT COUNT(*) FROM projects) AS total_projects,
            (SELECT COUNT(*) FROM projects WHERE status = 'active') AS active_projects,
            (SELECT COUNT(*) FROM projects WHERE status = 'completed') AS completed_projects,
            (SELECT COUNT(*) FROM applications) AS total_applications,
            (SELECT COUNT(*) FROM team_members) AS total_team
    `;

    db.get(query, [], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ success: true, stats: row });
    });
});

// ==========================================
// 3. POSTS API (Haber, Duyuru & Etkinlik)
// ==========================================
// GET /api/posts (Filtreleme ve Arama Destekli)
app.get('/api/posts', (req, res) => {
    const { type, search } = req.query;
    let sql = 'SELECT * FROM posts WHERE 1=1';
    const params = [];

    if (type && type !== 'all') {
        sql += ' AND type = ?';
        params.push(type);
    }

    if (search && search.trim() !== '') {
        sql += ' AND (title LIKE ? OR content LIKE ? OR location LIKE ?)';
        const term = `%${search.trim()}%`;
        params.push(term, term, term);
    }

    sql += ' ORDER BY publish_date DESC, id DESC';

    db.all(sql, params, (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ success: true, posts: rows });
    });
});

// POST /api/posts (Yeni Paylaşım + Medya Yükleme)
app.post('/api/posts', requireAdmin, upload.single('media'), (req, res) => {
    const { type, title, publish_date, event_date, location, external_link, content } = req.body;

    if (!type || !title || !publish_date || !content) {
        return res.status(400).json({ error: 'Tür, Başlık, Yayın Tarihi ve İçerik alanları zorunludur!' });
    }

    let media_url = null;
    let media_type = 'image';

    if (req.file) {
        media_url = `/uploads/${req.file.filename}`;
        if (req.file.mimetype.startsWith('video/')) {
            media_type = 'video';
        }
    }

    const sql = `
        INSERT INTO posts (type, title, publish_date, event_date, location, external_link, content, media_url, media_type)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(sql, [type, title, publish_date, event_date || null, location || null, external_link || null, content, media_url, media_type], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        db.get('SELECT * FROM posts WHERE id = ?', [this.lastID], (err, newPost) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ success: true, post: newPost, message: 'Paylaşım başarıyla eklendi.' });
        });
    });
});

// DELETE /api/posts/:id
app.delete('/api/posts/:id', requireAdmin, (req, res) => {
    const { id } = req.params;

    db.get('SELECT media_url FROM posts WHERE id = ?', [id], (err, row) => {
        if (row && row.media_url) {
            safeUnlinkUpload(row.media_url);
        }

        db.run('DELETE FROM posts WHERE id = ?', [id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) return res.status(404).json({ error: 'Paylaşım bulunamadı.' });
            res.json({ success: true, message: 'Paylaşım başarıyla silindi.' });
        });
    });
});

// ==========================================
// 4. PROJECTS API (İki Dilli Proje Yönetimi)
// ==========================================
// GET /api/projects
app.get('/api/projects', (req, res) => {
    const { status, search } = req.query;
    let sql = `
        SELECT p.*, 
               (SELECT COUNT(*) FROM applications a WHERE a.project_id = p.id) AS application_count
        FROM projects p
        WHERE 1=1
    `;
    const params = [];

    if (status && status !== 'all') {
        sql += ' AND p.status = ?';
        params.push(status);
    }

    if (search && search.trim() !== '') {
        sql += ' AND (p.code LIKE ? OR p.title_tr LIKE ? OR p.title_en LIKE ? OR p.tags_tr LIKE ? OR p.coordinator LIKE ?)';
        const term = `%${search.trim()}%`;
        params.push(term, term, term, term, term);
    }

    sql += ' ORDER BY p.id DESC';

    db.all(sql, params, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, projects: rows });
    });
});

// POST /api/projects (Yeni Proje Ekleme)
app.post('/api/projects', requireAdmin, upload.single('media'), (req, res) => {
    const {
        code, title_tr, title_en, description_tr, description_en,
        tags_tr, tags_en, coordinator, budget, start_date, end_date,
        web_link, status
    } = req.body;

    if (!code || !title_tr || !title_en) {
        return res.status(400).json({ error: 'Proje Kodu ve Başlıklar (TR & EN) zorunludur!' });
    }

    let media_url = null;
    if (req.file) {
        media_url = `/uploads/${req.file.filename}`;
    }

    const sql = `
        INSERT INTO projects (
            code, title_tr, title_en, description_tr, description_en,
            tags_tr, tags_en, coordinator, budget, start_date, end_date,
            web_link, status, media_url
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        code, title_tr, title_en, description_tr || '', description_en || '',
        tags_tr || '', tags_en || '', coordinator || 'Prof. Dr. Nurcan DOĞAN',
        budget || '', start_date || null, end_date || null,
        web_link || '', status || 'active', media_url
    ];

    db.run(sql, values, function(err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'Bu proje kodu zaten mevcut! Farklı bir kod giriniz.' });
            }
            return res.status(500).json({ error: err.message });
        }

        db.get('SELECT *, 0 AS application_count FROM projects WHERE id = ?', [this.lastID], (err, newProject) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ success: true, project: newProject, message: 'Proje başarıyla eklendi.' });
        });
    });
});

// PUT /api/projects/:id (Güncelleme & Durum Toggle)
app.put('/api/projects/:id', requireAdmin, upload.single('media'), (req, res) => {
    const { id } = req.params;
    const {
        code, title_tr, title_en, description_tr, description_en,
        tags_tr, tags_en, coordinator, budget, start_date, end_date,
        web_link, status
    } = req.body;

    // Hızlı durum değiştirme (sadece status güncelleniyorsa)
    if (status && Object.keys(req.body).length <= 2 && !req.file) {
        return db.run('UPDATE projects SET status = ? WHERE id = ?', [status, id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, message: `Proje durumu '${status}' olarak güncellendi.` });
        });
    }

    // Tam form güncellemesi
    let mediaUpdateSql = '';
    const params = [
        code, title_tr, title_en, description_tr, description_en,
        tags_tr, tags_en, coordinator, budget, start_date, end_date,
        web_link, status
    ];

    if (req.file) {
        mediaUpdateSql = ', media_url = ?';
        params.push(`/uploads/${req.file.filename}`);
    }

    params.push(id);

    const sql = `
        UPDATE projects SET 
            code = ?, title_tr = ?, title_en = ?, description_tr = ?, description_en = ?,
            tags_tr = ?, tags_en = ?, coordinator = ?, budget = ?, start_date = ?, end_date = ?,
            web_link = ?, status = ? ${mediaUpdateSql}
        WHERE id = ?
    `;

    db.run(sql, params, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: 'Proje bulunamadı.' });

        db.get(`
            SELECT p.*, (SELECT COUNT(*) FROM applications a WHERE a.project_id = p.id) AS application_count 
            FROM projects p WHERE p.id = ?
        `, [id], (err, updated) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ success: true, project: updated, message: 'Proje başarıyla güncellendi.' });
        });
    });
});

// DELETE /api/projects/:id
app.delete('/api/projects/:id', requireAdmin, (req, res) => {
    const { id } = req.params;

    db.get('SELECT media_url FROM projects WHERE id = ?', [id], (err, row) => {
        if (row && row.media_url) {
            safeUnlinkUpload(row.media_url);
        }

        db.run('DELETE FROM projects WHERE id = ?', [id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) return res.status(404).json({ error: 'Proje bulunamadı.' });
            res.json({ success: true, message: 'Proje başarıyla silindi.' });
        });
    });
});

// ==========================================
// 5. APPLICATIONS API (Başvurular & CV)
// ==========================================
// GET /api/applications
app.get('/api/applications', requireAdmin, (req, res) => {
    const { project_id, search } = req.query;
    let sql = `
        SELECT a.*, p.code AS project_code, p.title_tr AS current_project_title
        FROM applications a
        LEFT JOIN projects p ON a.project_id = p.id
        WHERE 1=1
    `;
    const params = [];

    if (project_id && project_id !== 'all') {
        sql += ' AND a.project_id = ?';
        params.push(project_id);
    }

    if (search && search.trim() !== '') {
        sql += ' AND (a.applicant_name LIKE ? OR a.applicant_surname LIKE ? OR a.email LIKE ? OR a.university LIKE ? OR a.department LIKE ?)';
        const term = `%${search.trim()}%`;
        params.push(term, term, term, term, term);
    }

    sql += ' ORDER BY a.applied_at DESC, a.id DESC';

    db.all(sql, params, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, applications: rows });
    });
});

// POST /api/applications (Yeni Başvuru Alımı)
app.post('/api/applications', publicFormLimiter, upload.single('cv'), (req, res) => {
    const { applicant_name, applicant_surname, email, university, department, project_id, project_title, notes } = req.body;

    if (!applicant_name || !applicant_surname || !email || !university || !department) {
        return res.status(400).json({ error: 'Ad, Soyad, E-posta, Üniversite ve Bölüm alanları zorunludur!' });
    }

    if (!req.file) {
        return res.status(400).json({ error: 'Lütfen CV (PDF/belge) dosyanızı yükleyiniz!' });
    }

    const cv_url = `/uploads/${req.file.filename}`;

    const sql = `
        INSERT INTO applications (applicant_name, applicant_surname, email, university, department, project_id, project_title, cv_url, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(sql, [applicant_name, applicant_surname, email, university, department, project_id || null, project_title || '', cv_url, notes || ''], function(err) {
        if (err) return res.status(500).json({ error: err.message });

        db.get('SELECT * FROM applications WHERE id = ?', [this.lastID], (err, newApp) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ success: true, application: newApp, message: 'Başvurunuz başarıyla alındı.' });
        });
    });
});

// DELETE /api/applications/:id
app.delete('/api/applications/:id', requireAdmin, (req, res) => {
    const { id } = req.params;

    db.get('SELECT cv_url FROM applications WHERE id = ?', [id], (err, row) => {
        if (row && row.cv_url) {
            safeUnlinkUpload(row.cv_url);
        }

        db.run('DELETE FROM applications WHERE id = ?', [id], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) return res.status(404).json({ error: 'Başvuru bulunamadı.' });
            res.json({ success: true, message: 'Başvuru başarıyla silindi.' });
        });
    });
});

// ==========================================
// 6. GOOGLE SCHOLAR API ENDPOINTS (Çoklu Öğretim Üyesi)
// ==========================================
const scholarService = require('./scholarService');

// GET /api/scholar/profiles: Kayıtlı öğretim üyelerinin Scholar profil özetleri
app.get('/api/scholar/profiles', (req, res) => {
    const profiles = Object.values(scholarService.SCHOLAR_PROFILES).map(p => ({
        scholarUserId: p.scholarUserId,
        authorName: p.authorName,
        roleTr: p.roleTr,
        roleEn: p.roleEn,
        affiliation: p.affiliation
    }));
    res.json({ success: true, profiles });
});

// GET /api/scholar/articles: SQLite önbelleğinden anlık döner (ALL veya tek öğretim üyesi)
app.get('/api/scholar/articles', async (req, res) => {
    try {
        const userId = req.query.user || 'ALL';
        const result = await scholarService.getOrInitArticles(userId);
        res.json(result);
    } catch (err) {
        console.error('API Scholar Get Error:', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/scholar/sync: Manuel tetikleme ile Google Scholar'dan güncel makaleleri çeker
app.post('/api/scholar/sync', requireAdmin, async (req, res) => {
    try {
        const userId = req.body.user || req.query.user || 'ALL';
        const result = await scholarService.syncScholarArticles(userId);
        res.json(result);
    } catch (err) {
        console.error('API Scholar Sync Error:', err.message);
        res.status(500).json({ success: false, error: err.message });
    }
});

// ==========================================
// 6A. TEAM MEMBERS API (Yönetim ve Ekip CRUD)
// ==========================================
app.get('/api/team', (req, res) => {
    db.all('SELECT * FROM team_members ORDER BY display_order ASC, id ASC', [], (err, rows) => {
        if (err) return res.status(500).json({ success: false, error: err.message });
        res.json({ success: true, members: rows });
    });
});

app.post('/api/team', requireAdmin, upload.single('photo'), (req, res) => {
    const {
        name, role_tr, role_en, category, department_tr, department_en,
        bio_tr, bio_en, research_tags_tr, research_tags_en,
        email, akademi_url, scholar_url, scholar_user_id, display_order
    } = req.body;

    if (!name || !role_tr) {
        return res.status(400).json({ success: false, error: 'Ad Soyad ve Görev (TR) alanları zorunludur.' });
    }

    const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const photo_url = req.file ? `/uploads/${req.file.filename}` : (req.body.photo_url || '');

    const sql = `
        INSERT INTO team_members
        (slug, name, role_tr, role_en, category, department_tr, department_en, bio_tr, bio_en, research_tags_tr, research_tags_en, email, akademi_url, scholar_url, scholar_user_id, photo_url, display_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
        slug, name.trim(), role_tr.trim(), (role_en || role_tr).trim(), category || 'leadership',
        department_tr || '', department_en || '', bio_tr || '', bio_en || '',
        research_tags_tr || '', research_tags_en || '', email || '',
        akademi_url || '', scholar_url || '', scholar_user_id || '',
        photo_url, parseInt(display_order, 10) || 10
    ];

    db.run(sql, params, function (err) {
        if (err) return res.status(500).json({ success: false, error: err.message });
        db.get('SELECT * FROM team_members WHERE id = ?', [this.lastID], (err2, row) => {
            if (err2) return res.status(500).json({ success: false, error: err2.message });
            res.status(201).json({ success: true, member: row, message: 'Ekip üyesi başarıyla eklendi.' });
        });
    });
});

app.put('/api/team/:id', requireAdmin, upload.single('photo'), (req, res) => {
    const { id } = req.params;
    const {
        name, role_tr, role_en, category, department_tr, department_en,
        bio_tr, bio_en, research_tags_tr, research_tags_en,
        email, akademi_url, scholar_url, scholar_user_id, display_order
    } = req.body;

    let photoSql = '';
    const params = [
        name, role_tr, role_en || role_tr, category || 'leadership',
        department_tr || '', department_en || '', bio_tr || '', bio_en || '',
        research_tags_tr || '', research_tags_en || '', email || '',
        akademi_url || '', scholar_url || '', scholar_user_id || '',
        parseInt(display_order, 10) || 10
    ];

    if (req.file) {
        photoSql = ', photo_url = ?';
        params.push(`/uploads/${req.file.filename}`);
    } else if (typeof req.body.photo_url === 'string' && req.body.photo_url.trim() !== '') {
        photoSql = ', photo_url = ?';
        params.push(req.body.photo_url.trim());
    }
    params.push(id);

    const sql = `
        UPDATE team_members SET
            name = ?, role_tr = ?, role_en = ?, category = ?,
            department_tr = ?, department_en = ?, bio_tr = ?, bio_en = ?,
            research_tags_tr = ?, research_tags_en = ?, email = ?,
            akademi_url = ?, scholar_url = ?, scholar_user_id = ?, display_order = ? ${photoSql}
        WHERE id = ?
    `;

    db.run(sql, params, function (err) {
        if (err) return res.status(500).json({ success: false, error: err.message });
        if (this.changes === 0) return res.status(404).json({ success: false, error: 'Üye bulunamadı.' });
        db.get('SELECT * FROM team_members WHERE id = ?', [id], (err2, row) => {
            if (err2) return res.status(500).json({ success: false, error: err2.message });
            res.json({ success: true, member: row, message: 'Ekip üyesi başarıyla güncellendi.' });
        });
    });
});

app.delete('/api/team/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    db.run('DELETE FROM team_members WHERE id = ?', [id], function (err) {
        if (err) return res.status(500).json({ success: false, error: err.message });
        if (this.changes === 0) return res.status(404).json({ success: false, error: 'Üye bulunamadı.' });
        res.json({ success: true, message: 'Ekip üyesi silindi.' });
    });
});

// ==========================================
// 6B. CONTACT FORM API (İletişim & KVKK Onayı)
// ==========================================
app.get('/api/contact', requireAdmin, (req, res) => {
    db.all('SELECT * FROM contact_messages ORDER BY created_at DESC, id DESC', [], (err, rows) => {
        if (err) return res.status(500).json({ success: false, error: 'Sunucu hatası oluştu.' });
        res.json({ success: true, messages: rows });
    });
});

app.post('/api/contact', publicFormLimiter, (req, res) => {
    const { full_name, email, phone, subject, message, kvkk_accepted } = req.body;

    if (!full_name || !email || !subject || !message) {
        return res.status(400).json({ success: false, error: 'Ad Soyad, E-posta, Konu ve Mesaj alanları zorunludur.' });
    }

    if (!kvkk_accepted) {
        return res.status(400).json({ success: false, error: 'Mesaj göndermek için KVKK Aydınlatma Metnini onaylamanız gerekmektedir.' });
    }

    const sql = `
        INSERT INTO contact_messages (full_name, email, phone, subject, message, kvkk_accepted)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(sql, [full_name.trim(), email.trim(), (phone || '').trim(), subject.trim(), message.trim(), 1], function(err) {
        if (err) return res.status(500).json({ success: false, error: err.message });
        res.status(201).json({
            success: true,
            id: this.lastID,
            message: 'Mesajınız başarıyla kaydedildi. En kısa sürede kurumsal e-posta adresiniz üzerinden dönüş yapılacaktır.'
        });
    });
});

// ==========================================
// 7. FRONTEND STATIC SERVING (Production Build & SPA Fallback)
// ==========================================
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.use((req, res, next) => {
        if (req.method === 'GET' && !req.path.startsWith('/api') && !req.path.startsWith('/uploads')) {
            return res.sendFile(path.join(distDir, 'index.html'));
        }
        next();
    });
}

// Merkezi güvenli hata yakalayıcı (iç hata detaylarını istemciye sızdırmaz)
app.use((err, req, res, next) => {
    if (!err) return next();
    if (err instanceof multer.MulterError || /Desteklenmeyen dosya formatı|CORS policy/i.test(err.message || '')) {
        return res.status(400).json({ success: false, error: err.message });
    }
    console.error('Unhandled API Error:', err.message);
    return res.status(500).json({ success: false, error: 'Sunucu tarafında beklenmeyen bir hata oluştu.' });
});

// Sunucuyu başlat
app.listen(PORT, () => {
    console.log(`🚀 MEDAR Backend & Admin Paneli ${PORT} portunda aktif!`);
    console.log(`🌐 Yönetici Paneli Arayüzü: http://localhost:${PORT}`);
    console.log(`🔗 API Test: http://localhost:${PORT}/api/stats`);
    console.log(`📁 Uploads Dizini: http://localhost:${PORT}/uploads/`);
});
