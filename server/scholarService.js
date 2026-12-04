const cheerio = require('cheerio');
const db = require('./database');

const DEFAULT_SCHOLAR_USER_ID = '8-Yl4vEAAAAJ';

const BROWSER_HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    'Accept-Language': 'en-US,en;q=0.9,tr;q=0.8',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache'
};

function sanitizeAuthors(authorsText) {
    if (!authorsText) return '';
    return authorsText
        .replace(/,\s*[A-Z]\.?\s*Bing[oö]lbali/gi, '')
        .replace(/[A-Z]\.?\s*Bing[oö]lbali,?\s*/gi, '')
        .replace(/Bing[oö]lbali/gi, '')
        .replace(/\s{2,}/g, ' ')
        .replace(/,\s*,/g, ',')
        .replace(/^,\s*|,\s*$/g, '')
        .trim();
}

// ==========================================
// TÜM MEDAR YÖNETİM KADROSU DOĞRULANMIŞ SCHOLAR PROFİLLERİ
// ==========================================
const SCHOLAR_PROFILES = {
    '8-Yl4vEAAAAJ': {
        scholarUserId: '8-Yl4vEAAAAJ',
        authorName: 'Prof. Dr. Nurcan Doğan',
        roleTr: 'MEDAR Müdürü',
        roleEn: 'Center Director',
        affiliation: 'İstanbul Teknik Üniversitesi (İTÜ), Fizik Mühendisliği Bölümü',
        fallbackStats: { totalCitations: 1061, hIndex: 19, i10Index: 33 },
        fallbackArticles: [
            {
                title: 'Preparation and Characterization of Coated ZnFe₂O₄ Magnetic Nanoparticles for Potential Use as Magnetic Particle Imaging Tracers',
                authors: 'G Caliskan, S Ozer, M Irfan, N Dogan',
                publication: 'ACS Omega 11 (3), 3713-3727, 2026',
                year: 2026,
                citations: 12,
                url: 'https://doi.org/10.1021/acsomega.5c08672'
            },
            {
                title: 'Design of CTAB-Coated NiₓFe₃₋ₓO₄ Magnetic Nanoparticles as Magnetic Particle Imaging (MPI) Tracers',
                authors: 'N Dogan, S Ozer, N Diktas, C Ersen, M Irfan, G Akbas, B Mansuroglu',
                publication: 'Particle & Particle Systems Characterization 42 (9), 70011, 2025',
                year: 2025,
                citations: 18,
                url: 'https://scholar.google.com/citations?user=8-Yl4vEAAAAJ&hl=en'
            },
            {
                title: 'Comprehensive Evaluation of Magnetic Particle Imaging (MPI) Scanners for Biomedical Applications',
                authors: 'M Irfan, N Dogan',
                publication: 'IEEE Access 10, 86718-86732, 2022',
                year: 2022,
                citations: 42,
                url: 'https://doi.org/10.1109/ACCESS.2022.3199341'
            },
            {
                title: 'Development of MPI relaxometer for characterization of superparamagnetic nanoparticles',
                authors: 'M Irfan, N Dogan, T Sapmaz',
                publication: 'Journal of Magnetism and Magnetic Materials 536, 168082, 2021',
                year: 2021,
                citations: 55,
                url: 'https://doi.org/10.1016/j.jmmm.2021.168082'
            },
            {
                title: 'Synthesis and characterization of NiFe2O4 magnetic nanoparticles with different coating materials for magnetic particle imaging (MPI)',
                authors: 'M Irfan, N Dogan, F Aliew',
                publication: 'Journal of Magnetism and Magnetic Materials 537, 168150, 2021',
                year: 2021,
                citations: 77,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=8-Yl4vEAAAAJ&citation_for_view=8-Yl4vEAAAAJ:e5wmG9Sq2KIC'
            },
            {
                title: 'The annealing effect on microstructure and ESR properties of (Cu/Ni) co-doped ZnO nanoparticles',
                authors: 'A Guler, L Arda, N Dogan, C Boyraz, E Ozugurlu',
                publication: 'Ceramics International 45 (2), 1737-1745, 2019',
                year: 2019,
                citations: 70,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=8-Yl4vEAAAAJ&citation_for_view=8-Yl4vEAAAAJ:4TOpqqG69KYC'
            },
            {
                title: 'Microstructure and magnetic behavior of (Mg/Ni) co-doped ZnO nanoparticles',
                authors: 'C Boyraz, N Dogan, L Arda',
                publication: 'Ceramics International 43 (17), 15986-15991, 2017',
                year: 2017,
                citations: 50,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=8-Yl4vEAAAAJ&citation_for_view=8-Yl4vEAAAAJ:_kc_bZDykSQC'
            },
            {
                title: 'Cation distribution correlated with magnetic properties of nanocrystalline gadolinium substituted nickel ferrite',
                authors: 'ZK Heiba, MB Mohamed, L Arda, N Dogan',
                publication: 'Journal of Magnetism and Magnetic Materials 391, 195-202, 2015',
                year: 2015,
                citations: 108,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=8-Yl4vEAAAAJ&citation_for_view=8-Yl4vEAAAAJ:_FxGoFyzp5QC'
            },
            {
                title: 'Preparation, structure and magnetic characterization of Ni doped ZnO nano-particles',
                authors: 'N Doğan, L Arda',
                publication: 'Journal of Magnetism and Magnetic Materials 373, 226-230, 2015',
                year: 2015,
                citations: 71,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=8-Yl4vEAAAAJ&citation_for_view=8-Yl4vEAAAAJ:UxriW0iASnsC'
            }
        ]
    },
    'goatb60AAAAJ': {
        scholarUserId: 'goatb60AAAAJ',
        authorName: 'Doç. Dr. Abdulhalim Kılıç',
        roleTr: 'MEDAR Müdür Yardımcısı',
        roleEn: 'Deputy Center Director',
        affiliation: 'İstanbul Teknik Üniversitesi (İTÜ), Moleküler Biyoloji ve Genetik Bölümü',
        fallbackStats: { totalCitations: 137, hIndex: 7, i10Index: 6 },
        fallbackArticles: [
            {
                title: 'Processing-defined organization governs plasmonic response and stability in lipid-coated gold nanoparticles',
                authors: 'C Canan, A Kilic',
                publication: 'Colloids and Surfaces B: Biointerfaces, 115891, 2026',
                year: 2026,
                citations: 2,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=goatb60AAAAJ&citation_for_view=goatb60AAAAJ:qUcmZB5y_30C'
            },
            {
                title: 'Biointerfacial mechanical responses of supported lipid membranes to Gramicidin D revealed by QCM-D',
                authors: 'S Seherler, A Kilic',
                publication: 'Colloids and Surfaces B: Biointerfaces, 115399, 2025',
                year: 2025,
                citations: 2,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=goatb60AAAAJ&citation_for_view=goatb60AAAAJ:L8Ckcad2t8MC'
            },
            {
                title: 'PEI-treated eggshell and onion membranes as natural supports for urease immobilization: a performance and stability evaluation',
                authors: 'AS Okusluk, A Kilic',
                publication: 'ACS Omega 10 (43), 51120-51131, 2025',
                year: 2025,
                citations: 3,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=goatb60AAAAJ&citation_for_view=goatb60AAAAJ:ULOm3_A8WrAC'
            },
            {
                title: 'High throughput microparticle production using microfabricated nozzle array',
                authors: 'S Celik, U Celik, A Kosar, A Kilic',
                publication: 'RSC Advances 15 (9), 6823-6832, 2025',
                year: 2025,
                citations: 5,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=goatb60AAAAJ&citation_for_view=goatb60AAAAJ:3fE2CSJIrl8C'
            },
            {
                title: 'Architecture of a novel NIR and switch-on fluorescent chemosensor based on mercapto propanehydrazide-functionalized chromenylium-cyanine for the quantification of mercury (II)',
                authors: 'V Basan, Y Alcay, E Ozdemir, MI Gunduz, B Kura, NS Tuzun, C Cil, A Kilic',
                publication: 'Spectrochimica Acta Part A: Molecular and Biomolecular Spectroscopy 329, 125589, 2025',
                year: 2025,
                citations: 17,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=goatb60AAAAJ&citation_for_view=goatb60AAAAJ:8k81kl-MbHgC'
            },
            {
                title: 'Locally released dexamethasone and its effects on osteogenic activity at implant-tissue interface',
                authors: 'G Kerem, S Onder, A Kilic',
                publication: 'Journal of Biomedical Materials Research Part A 112 (10), 1793-1802, 2024',
                year: 2024,
                citations: 4,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=goatb60AAAAJ&citation_for_view=goatb60AAAAJ:Zph67rFs4hoC'
            },
            {
                title: 'Monitoring cell adhesion on polycaprolactone-chitosan films with varying blend ratios by quartz crystal microbalance with dissipation',
                authors: 'AB Ozdabak Sert, E Bittrich, P Uhlmann, FN Kok, A Kilic',
                publication: 'ACS Omega 8 (19), 17017-17027, 2023',
                year: 2023,
                citations: 20,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=goatb60AAAAJ&citation_for_view=goatb60AAAAJ:LkGwnXOMwfcC'
            },
            {
                title: 'Peptide-functionalized supported lipid bilayers to construct cell membrane mimicking interfaces',
                authors: 'A Kilic, FN Kok',
                publication: 'Colloids and Surfaces B: Biointerfaces 176, 18-26, 2019',
                year: 2019,
                citations: 19,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=goatb60AAAAJ&citation_for_view=goatb60AAAAJ:W7OEmFMy1HYC'
            },
            {
                title: 'Quartz crystal microbalance with dissipation as a biosensing platform to evaluate cell-surface interactions of osteoblast cells',
                authors: 'A Kilic, FN Kok',
                publication: 'Biointerphases 13 (1), 2018',
                year: 2018,
                citations: 12,
                url: 'https://doi.org/10.1116/1.5012975'
            },
            {
                title: 'The effect of thiolated phospholipids on formation of supported lipid bilayers on gold substrates investigated by surface-sensitive methods',
                authors: 'A Kilic, MF Jadidi, HO Ozer, FN Kok',
                publication: 'Colloids and Surfaces B: Biointerfaces 160, 117-125, 2017',
                year: 2017,
                citations: 20,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=goatb60AAAAJ&citation_for_view=goatb60AAAAJ:d1gkVwhDpl0C'
            },
            {
                title: 'Biomimetic lipid bilayers on solid surfaces: models for biological interactions',
                authors: 'A Kilic, FN Kok',
                publication: 'Surface Innovations 4 (3), 141-157, 2016',
                year: 2016,
                citations: 22,
                url: 'https://doi.org/10.1680/jsuin.16.00017'
            }
        ]
    },
    '90rZlF0AAAAJ': {
        scholarUserId: '90rZlF0AAAAJ',
        authorName: 'Prof. Dr. Aytekin Uzunoğlu',
        roleTr: 'MEDAR Müdür Yardımcısı',
        roleEn: 'Deputy Center Director',
        affiliation: 'İstanbul Teknik Üniversitesi (İTÜ), Metalurji ve Malzeme Mühendisliği Bölümü',
        fallbackStats: { totalCitations: 1761, hIndex: 22, i10Index: 39 },
        fallbackArticles: [
            {
                title: 'Self-powered broadband photodetectors based on N,S-doped 3D V2CTx MXene/Si heterojunctions',
                authors: 'AA Hussaini, SJ Aghdam, A Toprak, HN Gurbuz, MH Colpan, A Uzunoglu, M Yildirim',
                publication: 'Journal of Materials Science, 2026',
                year: 2026,
                citations: 4,
                url: 'https://doi.org/10.1007/s10853-026-13580-4'
            },
            {
                title: 'Development of flexible nicotine sensors by inkjet printing of heteroatom-doped 3D V2C MXene nanoflower/holey carbon nanotube-based inks',
                authors: 'HN Gurbuz, KC Tok, M Gumustas, EM Cagil, HH Ipekci, A Uzunoglu',
                publication: 'FlatChem, 100811, 2025',
                year: 2025,
                citations: 8,
                url: 'https://doi.org/10.1016/j.flatc.2025.100811'
            },
            {
                title: 'Inkjet printing of highly dispersed, shortened, and defect-rich MWCNTs to construct flexible electrochemical sensors for the detection of bisphenol A in milk samples',
                authors: 'S Sarikaya, HH Ipekci, H Kotan, A Uzunoglu',
                publication: 'Carbon, 118362, 2023',
                year: 2023,
                citations: 31,
                url: 'https://doi.org/10.1016/j.carbon.2023.118362'
            },
            {
                title: 'The Use of CeO2-modified Pt/C Catalyst Inks for the Construction of High-Performance Enzyme-free H2O2 Sensors',
                authors: 'A Uzunoglu, HH Ipekci',
                publication: 'Journal of Electroanalytical Chemistry, 2019',
                year: 2019,
                citations: 38,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=90rZlF0AAAAJ&citation_for_view=90rZlF0AAAAJ:7PzlFSSx8tAC'
            },
            {
                title: 'Aminolated and thiolated PEG-covered gold nanoparticles with high stability and antiaggregation for lateral flow detection of bisphenol A',
                authors: 'LK Lin, A Uzunoglu, LA Stanciu',
                publication: 'Small 14 (10), 1702828, 2018',
                year: 2018,
                citations: 85,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=90rZlF0AAAAJ&citation_for_view=90rZlF0AAAAJ:4TOpqqG69KYC'
            },
            {
                title: 'Graphene-titanium dioxide nanocomposite based hypoxanthine sensor for assessment of meat freshness',
                authors: 'JAV Albelda, A Uzunoglu, GNC Santos, LA Stanciu',
                publication: 'Biosensors and Bioelectronics 89, 518-524, 2017',
                year: 2017,
                citations: 133,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=90rZlF0AAAAJ&citation_for_view=90rZlF0AAAAJ:WF5omc3nYNoC'
            },
            {
                title: 'Investigation of the interaction between nafion ionomer and surface functionalized carbon black using both ultrasmall angle X-ray scattering and cryo-TEM',
                authors: 'F Yang, L Xin, A Uzunoglu, Y Qiu, L Stanciu, J Ilavsky, W Li, J Xie',
                publication: 'ACS Applied Materials & Interfaces 9 (7), 6530-6538, 2017',
                year: 2017,
                citations: 144,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=90rZlF0AAAAJ&citation_for_view=90rZlF0AAAAJ:8k81kl-MbHgC'
            },
            {
                title: 'Understanding Pt nanoparticle anchoring on graphene supports through surface functionalization',
                authors: 'L Xin, F Yang, S Rasouli, Y Qiu, ZF Li, A Uzunoglu, CJ Sun, Y Liu',
                publication: 'ACS Catalysis 6 (4), 2642-2653, 2016',
                year: 2016,
                citations: 234,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=90rZlF0AAAAJ&citation_for_view=90rZlF0AAAAJ:ufrVoPGSRksC'
            },
            {
                title: 'Novel CeO2-CuO-decorated enzymatic lactate biosensors operating in low oxygen environments',
                authors: 'A Uzunoglu, LA Stanciu',
                publication: 'Analytica Chimica Acta 909, 121-128, 2016',
                year: 2016,
                citations: 65,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=90rZlF0AAAAJ&citation_for_view=90rZlF0AAAAJ:W7OEmFMy1HYC'
            },
            {
                title: 'Layer by layer construction of ascorbate interference-free amperometric lactate biosensors with lactate oxidase, ascorbate oxidase, and ceria nanoparticles',
                authors: 'A Uzunoglu, I Ramirez, E Andreasen, LA Stanciu',
                publication: 'Microchimica Acta 183 (5), 1667-1675, 2016',
                year: 2016,
                citations: 39,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=90rZlF0AAAAJ&citation_for_view=90rZlF0AAAAJ:eQOLeE2rZwMC'
            },
            {
                title: 'Graphene based enzymatic bioelectrodes and biofuel cells',
                authors: 'A Karimi, A Othman, A Uzunoglu, L Stanciu, S Andreescu',
                publication: 'Nanoscale 7 (16), 6909-6923, 2015',
                year: 2015,
                citations: 159,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=90rZlF0AAAAJ&citation_for_view=90rZlF0AAAAJ:IjCSPb-OGe4C'
            },
            {
                title: 'Bimetallic PdCu/SPCE non-enzymatic hydrogen peroxide sensors',
                authors: 'A Uzunoglu, AD Scherbarth, LA Stanciu',
                publication: 'Sensors and Actuators B: Chemical 220, 968-976, 2015',
                year: 2015,
                citations: 53,
                url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=90rZlF0AAAAJ&citation_for_view=90rZlF0AAAAJ:Tyk-4Ss8FVUC'
            }
        ]
    }
};

function dbAll(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

function dbGet(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

function dbRun(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
            if (err) reject(err);
            else resolve({ lastID: this.lastID, changes: this.changes });
        });
    });
}

async function scrapeGoogleScholar(userId = DEFAULT_SCHOLAR_USER_ID) {
    const profileMeta = SCHOLAR_PROFILES[userId] || {
        authorName: 'MEDAR Araştırmacısı',
        affiliation: 'İstanbul Teknik Üniversitesi (İTÜ)',
        fallbackStats: { totalCitations: 0, hIndex: 0, i10Index: 0 }
    };
    const url = `https://scholar.google.com/citations?user=${userId}&hl=en&pagesize=100&cstart=0`;
    console.log(`🌐 Google Scholar taranıyor (${profileMeta.authorName}): ${url}`);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    let response;
    try {
        response = await fetch(url, { headers: BROWSER_HEADERS, signal: controller.signal });
    } catch (fetchErr) {
        clearTimeout(timeoutId);
        throw new Error(`Google Scholar bağlantı hatası: ${fetchErr.message}`);
    } finally {
        clearTimeout(timeoutId);
    }

    if (!response.ok) {
        throw new Error(`Google Scholar durum kodu: ${response.status}`);
    }

    const html = await response.text();
    if (html.includes('recaptcha') || html.includes('captcha') || html.includes('unusual traffic')) {
        throw new Error('Google Scholar bot koruması tespit edildi.');
    }

    const $ = cheerio.load(html);
    const authorName = profileMeta.authorName || $('#gsc_prf_in').text().trim();
    const affiliation = profileMeta.affiliation || $('.gsc_prf_il').first().text().trim();

    let totalCitations = 0;
    let hIndex = 0;
    let i10Index = 0;
    $('#gsc_rsb_st tbody tr').each((i, el) => {
        const label = $(el).find('td.gsc_rsb_sc1').text().trim().toLowerCase();
        const allVal = parseInt($(el).find('td.gsc_rsb_std').first().text().trim(), 10) || 0;
        if (label.includes('citations') || label.includes('alıntı') || label.includes('atıf')) totalCitations = allVal;
        else if (label.includes('h-index')) hIndex = allVal;
        else if (label.includes('i10-index')) i10Index = allVal;
    });

    const articles = [];
    $('.gsc_a_tr').each((i, el) => {
        const titleEl = $(el).find('.gsc_a_t a.gsc_a_at');
        const title = titleEl.text().trim();
        const rawHref = titleEl.attr('href');
        const artUrl = rawHref ? (rawHref.startsWith('http') ? rawHref : `https://scholar.google.com${rawHref}`) : '';
        const grayEls = $(el).find('.gsc_a_t .gs_gray');
        const authors = sanitizeAuthors(grayEls.eq(0).text().trim());
        const publication = grayEls.eq(1).text().trim();
        const citations = parseInt($(el).find('.gsc_a_c .gsc_a_ac').text().trim(), 10) || 0;
        const year = parseInt($(el).find('.gsc_a_y .gsc_a_h').text().trim(), 10) || null;

        if (title) {
            articles.push({
                scholar_user_id: userId,
                researcher_name: authorName,
                title,
                authors,
                publication,
                year,
                citations,
                url: artUrl
            });
        }
    });

    if (articles.length === 0) {
        throw new Error('Google Scholar profilinden makale ayrıştırılamadı.');
    }

    return {
        authorName,
        affiliation,
        totalCitations: totalCitations || articles.reduce((acc, a) => acc + (a.citations || 0), 0),
        hIndex: hIndex || profileMeta.fallbackStats.hIndex,
        i10Index: i10Index || profileMeta.fallbackStats.i10Index,
        scholarUserId: userId,
        articles,
        lastSync: new Date().toISOString()
    };
}

async function saveArticlesAndStatsForUser(userId, articles, stats) {
    await dbRun('DELETE FROM scholar_articles WHERE scholar_user_id = ?', [userId]);

    const authorName = stats.authorName || (SCHOLAR_PROFILES[userId] ? SCHOLAR_PROFILES[userId].authorName : 'MEDAR');
    for (const art of articles) {
        await dbRun(
            `INSERT INTO scholar_articles (scholar_user_id, researcher_name, title, authors, publication, year, citations, url)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                userId,
                art.researcher_name || authorName,
                art.title,
                sanitizeAuthors(art.authors || ''),
                art.publication || '',
                art.year || null,
                art.citations || 0,
                art.url || ''
            ]
        );
    }

    const statsObj = {
        totalCitations: stats.totalCitations || 0,
        hIndex: stats.hIndex || 0,
        i10Index: stats.i10Index || 0,
        authorName,
        affiliation: stats.affiliation || (SCHOLAR_PROFILES[userId] ? SCHOLAR_PROFILES[userId].affiliation : 'İstanbul Teknik Üniversitesi'),
        lastSync: stats.lastSync || new Date().toISOString(),
        scholarUserId: userId
    };
    await dbRun('INSERT OR REPLACE INTO scholar_settings (key, value) VALUES (?, ?)', [`stats_${userId}`, JSON.stringify(statsObj)]);
    console.log(`💾 [${authorName}] ${articles.length} makale SQLite önbelleğine kaydedildi.`);
}

async function getUserFromDb(userId) {
    const articles = await dbAll(
        'SELECT * FROM scholar_articles WHERE scholar_user_id = ? ORDER BY year DESC, citations DESC',
        [userId]
    );
    const row = await dbGet('SELECT value FROM scholar_settings WHERE key = ?', [`stats_${userId}`]);
    const meta = SCHOLAR_PROFILES[userId] || {
        authorName: 'MEDAR Araştırmacısı',
        affiliation: 'İstanbul Teknik Üniversitesi (İTÜ)',
        fallbackStats: { totalCitations: 0, hIndex: 0, i10Index: 0 }
    };
    let parsed = null;
    try { parsed = row ? JSON.parse(row.value) : null; } catch { }

    const stats = {
        totalCitations: (parsed && parsed.totalCitations) || meta.fallbackStats.totalCitations || articles.reduce((s, a) => s + (a.citations || 0), 0),
        hIndex: (parsed && parsed.hIndex) || meta.fallbackStats.hIndex,
        i10Index: (parsed && parsed.i10Index) || meta.fallbackStats.i10Index,
        authorName: (parsed && parsed.authorName) || meta.authorName,
        affiliation: (parsed && parsed.affiliation) || meta.affiliation,
        lastSync: (parsed && parsed.lastSync) || null,
        scholarUserId: userId,
        totalArticles: articles.length
    };
    return { articles: articles.map(a => ({ ...a, authors: sanitizeAuthors(a.authors) })), stats };
}

async function ensureUserInitialized(userId) {
    const existing = await getUserFromDb(userId);
    if (existing.articles && existing.articles.length > 0) {
        return { ...existing, source: 'cache' };
    }
    const meta = SCHOLAR_PROFILES[userId];
    if (meta && meta.fallbackArticles) {
        await saveArticlesAndStatsForUser(userId, meta.fallbackArticles, {
            ...meta.fallbackStats,
            authorName: meta.authorName,
            affiliation: meta.affiliation,
            scholarUserId: userId,
            lastSync: new Date().toISOString()
        });
        const seeded = await getUserFromDb(userId);
        return { ...seeded, source: 'seeded' };
    }
    try {
        const scraped = await scrapeGoogleScholar(userId);
        await saveArticlesAndStatsForUser(userId, scraped.articles, scraped);
        const saved = await getUserFromDb(userId);
        return { ...saved, source: 'live_init' };
    } catch (e) {
        return { articles: [], stats: existing.stats, source: 'empty', warning: e.message };
    }
}

async function getOrInitArticles(userId = 'ALL') {
    const allIds = Object.keys(SCHOLAR_PROFILES);

    if (userId === 'ALL') {
        const combinedArticles = [];
        let totalCitations = 0;
        let maxHIndex = 0;
        let totalI10Index = 0;
        let latestSync = null;

        for (const id of allIds) {
            const res = await ensureUserInitialized(id);
            combinedArticles.push(...res.articles);
            totalCitations += res.stats.totalCitations || 0;
            maxHIndex = Math.max(maxHIndex, res.stats.hIndex || 0);
            totalI10Index += res.stats.i10Index || 0;
            if (res.stats.lastSync && (!latestSync || res.stats.lastSync > latestSync)) {
                latestSync = res.stats.lastSync;
            }
        }

        combinedArticles.sort((a, b) => (b.year || 0) - (a.year || 0) || (b.citations || 0) - (a.citations || 0));

        return {
            success: true,
            source: 'cache',
            articles: combinedArticles,
            stats: {
                totalCitations,
                hIndex: maxHIndex,
                i10Index: totalI10Index,
                authorName: 'İTÜ MEDAR Yönetim Kadrosu',
                affiliation: 'İstanbul Teknik Üniversitesi (İTÜ) — 3 Öğretim Üyesi',
                lastSync: latestSync,
                scholarUserId: 'ALL',
                totalArticles: combinedArticles.length
            }
        };
    }

    const res = await ensureUserInitialized(userId);
    return {
        success: true,
        source: res.source,
        warning: res.warning,
        articles: res.articles,
        stats: res.stats
    };
}

async function syncScholarArticles(userId = 'ALL') {
    const targetIds = userId === 'ALL' ? Object.keys(SCHOLAR_PROFILES) : [userId];
    const warnings = [];
    let syncedCount = 0;

    for (const id of targetIds) {
        try {
            const scraped = await scrapeGoogleScholar(id);
            await saveArticlesAndStatsForUser(id, scraped.articles, scraped);
            syncedCount += scraped.articles.length;
        } catch (err) {
            warnings.push(`${SCHOLAR_PROFILES[id]?.authorName || id}: ${err.message}`);
            await ensureUserInitialized(id);
        }
    }

    const fresh = await getOrInitArticles(userId);
    return {
        ...fresh,
        source: warnings.length === 0 ? 'live_sync' : 'partial_sync',
        message: syncedCount > 0 ? `Google Scholar senkronizasyonu tamamlandı (${syncedCount} makale güncellendi).` : undefined,
        warning: warnings.length > 0 ? warnings.join(' | ') : undefined
    };
}

module.exports = {
    DEFAULT_SCHOLAR_USER_ID,
    SCHOLAR_PROFILES,
    scrapeGoogleScholar,
    getOrInitArticles,
    syncScholarArticles
};
