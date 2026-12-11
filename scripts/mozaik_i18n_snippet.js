// Reusable client-side TR | EN switcher + institutional MEDAR Design System CSS
// Injected into all Mozaik pages via Sitefinity JavaScriptEmbedControl (immune to RadEditor style stripping).
// Preserves 100% of existing ITU Mozaik colors (#001938, #033a75, #0072bc, #002855, #f59e0b, #10b981, #8b5cf6, #ffffff, #f8fafc).

const MEDAR_CSS = `
#medar-lang-switcher{position:absolute;top:29px;right:20px;z-index:50;transition:opacity 0.15s ease;}
@media(max-width:1199px){#medar-lang-switcher{top:26px;right:62px;}}
@media(max-width:767px){#medar-lang-switcher{top:18px;right:92px;transform:scale(0.86);transform-origin:right center;}}
.header__search{z-index:10050 !important;}
#medar-search-results{position:fixed;top:88px;left:50%;transform:translateX(-50%);width:min(760px,calc(100vw - 24px));max-height:70vh;overflow-y:auto;background:#ffffff;border:1px solid #cbd5e1;border-top:3px solid #f59e0b;border-radius:0 0 12px 12px;box-shadow:0 20px 50px rgba(0,25,56,0.28);z-index:10060;font-family:'Source Sans Pro',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;display:none;}
#medar-search-results .msr-head{padding:10px 16px;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:700;color:#475569;display:flex;justify-content:space-between;align-items:center;}
#medar-search-results .msr-item{display:block;padding:13px 16px;border-bottom:1px solid #f1f5f9;text-decoration:none !important;transition:background 0.14s ease;}
#medar-search-results .msr-item:hover{background:#f0f9ff;}
#medar-search-results .msr-item:last-child{border-bottom:none;}
#medar-search-results .msr-cat{display:inline-block;font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#0072bc;background:#e0f2fe;padding:2px 8px;border-radius:4px;margin-bottom:4px;}
#medar-search-results .msr-title{font-size:15px;font-weight:700;color:#002855;margin:0 0 3px;line-height:1.35;}
#medar-search-results .msr-desc{font-size:12.5px;color:#64748b;margin:0;line-height:1.45;}
#medar-search-results .msr-empty{padding:22px 16px;text-align:center;font-size:13.5px;color:#64748b;}

.mdr-wrap{font-family:'Source Sans Pro',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1e293b;width:100%;max-width:1200px;margin:0 auto;padding:8px 0 28px;box-sizing:border-box;line-height:1.6;}
.mdr-wrap *{box-sizing:border-box;}

/* Hero */
.mdr-hero{background:linear-gradient(135deg,#001938 0%,#033a75 55%,#0072bc 100%);color:#ffffff;padding:32px 34px;border-radius:12px;margin-bottom:24px;border-left:4px solid #f59e0b;box-shadow:0 8px 24px rgba(0,25,56,0.12);}
.mdr-hero--split{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(260px,1fr);gap:28px;align-items:center;}
.mdr-eyebrow{display:inline-block;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.24);color:#fbbf24;padding:4px 12px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:0.85px;text-transform:uppercase;margin-bottom:12px;}
.mdr-hero h1{font-size:27px;font-weight:800;color:#ffffff !important;margin:0 0 10px;line-height:1.25;letter-spacing:-0.01em;}
.mdr-hero p{font-size:15px;color:#e2e8f0;line-height:1.65;margin:0;max-width:780px;}
.mdr-hero-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;}
.mdr-director-box{background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.18);border-radius:10px;padding:22px 20px;text-align:left;}
.mdr-director-box .mdr-dir-role{font-size:11px;color:#fbbf24;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:6px;}
.mdr-director-box h2{color:#ffffff !important;font-size:19px;font-weight:700;margin:0 0 8px;line-height:1.3;}
.mdr-director-box p{color:#cbd5e1;font-size:13.5px;line-height:1.55;margin:0 0 12px;}
.mdr-director-box .mdr-dir-sub{display:block;font-size:12px;color:#94a3b8;margin-top:4px;}
.mdr-director-box a{color:#fbbf24;font-size:13px;font-weight:600;text-decoration:none;border-bottom:1px solid rgba(251,191,36,0.45);padding-bottom:1px;}
.mdr-director-box a:hover{color:#ffffff;border-color:#ffffff;}

/* Section Headings */
.mdr-sec-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:10px;margin:28px 0 16px;padding-bottom:10px;border-bottom:1px solid #e2e8f0;}
.mdr-sec-head h2{font-size:21px;font-weight:800;color:#002855;margin:0;line-height:1.3;}
.mdr-sec-head p{font-size:13.5px;color:#64748b;margin:4px 0 0;line-height:1.5;}

/* Quick Links Bar */
.mdr-quick-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin-bottom:26px;}
.mdr-quick-item{display:flex;align-items:center;justify-content:center;text-align:center;min-height:52px;padding:10px 12px;background:#ffffff;border:1px solid #e2e8f0;border-top:3px solid #0072bc;border-radius:8px;color:#002855 !important;font-weight:700;font-size:13px;line-height:1.3;text-decoration:none !important;box-shadow:0 2px 6px rgba(0,25,56,0.03);transition:all 0.16s ease;}
.mdr-quick-item:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(0,25,56,0.08);background:#f8fafc;color:#0072bc !important;}
.mdr-quick-item.q-amber{border-top-color:#f59e0b;}
.mdr-quick-item.q-green{border-top-color:#10b981;}
.mdr-quick-item.q-sky{border-top-color:#0284c7;}
.mdr-quick-item.q-purple{border-top-color:#8b5cf6;}
.mdr-quick-item.q-navy{border-top-color:#001938;}

/* Grids */
.mdr-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:stretch;margin-bottom:24px;}
.mdr-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;align-items:stretch;margin-bottom:24px;}
.mdr-grid-bio{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(240px,1fr);gap:28px;align-items:start;}
.mdr-stack{display:flex;flex-direction:column;gap:16px;margin-bottom:24px;}

/* Cards */
.mdr-card{background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;padding:24px;box-shadow:0 2px 10px rgba(0,25,56,0.04);display:flex;flex-direction:column;transition:transform 0.16s ease,box-shadow 0.16s ease;}
.mdr-card:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,25,56,0.08);}
.mdr-card--flat:hover{transform:none;box-shadow:0 2px 10px rgba(0,25,56,0.04);}
.mdr-card--soft{background:#f8fafc;}
.mdr-top-blue{border-top:3px solid #0072bc;}
.mdr-top-green{border-top:3px solid #10b981;}
.mdr-top-purple{border-top:3px solid #8b5cf6;}
.mdr-top-amber{border-top:3px solid #f59e0b;}
.mdr-top-navy{border-top:3px solid #001938;}
.mdr-left-blue{border-left:4px solid #0072bc;}
.mdr-left-green{border-left:4px solid #10b981;}
.mdr-left-purple{border-left:4px solid #8b5cf6;}
.mdr-left-amber{border-left:4px solid #f59e0b;}
.mdr-left-navy{border-left:4px solid #001938;}

.mdr-kicker{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.9px;color:#0072bc;margin-bottom:8px;display:block;}
.mdr-kicker--green{color:#15803d;}
.mdr-kicker--purple{color:#7e22ce;}
.mdr-kicker--amber{color:#b45309;}
.mdr-kicker--navy{color:#002855;}

.mdr-card h2,.mdr-card h3{font-size:17.5px;font-weight:700;color:#002855;margin:0 0 10px;line-height:1.35;}
.mdr-card .mdr-sub{font-size:13px;color:#64748b;font-weight:600;margin:-4px 0 12px;}
.mdr-card p{font-size:14px;color:#475569;line-height:1.68;margin:0 0 12px;}
.mdr-card p:last-child{margin-bottom:0;}

/* Clean Lists */
.mdr-list{list-style:none !important;padding:0 !important;margin:0 0 16px !important;flex:1;}
.mdr-list li{position:relative;padding-left:15px !important;margin-bottom:7px !important;font-size:13.5px;color:#475569;line-height:1.55;background:none !important;list-style:none !important;}
.mdr-list li:last-child{margin-bottom:0;}
.mdr-list li::before{content:"";position:absolute;left:0;top:8px;width:5px;height:5px;border-radius:50%;background:#0072bc;}
.mdr-list--green li::before{background:#10b981;}
.mdr-list--purple li::before{background:#8b5cf6;}
.mdr-list--amber li::before{background:#f59e0b;}

.mdr-subbox{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px 18px;margin:10px 0 16px;}
.mdr-subbox-title{font-size:13px;font-weight:700;color:#002855;margin-bottom:8px;display:block;}
.mdr-cols-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;}

/* Tags & Badges */
.mdr-tags{margin-top:auto;padding-top:14px;border-top:1px solid #f1f5f9;display:flex;flex-wrap:wrap;gap:6px;}
.mdr-tags--inline{margin-top:0;padding-top:0;border-top:none;}
.mdr-tags--center{justify-content:center;}
.mdr-tag{display:inline-block;font-size:11.5px;font-weight:600;padding:4px 10px;border-radius:5px;line-height:1.3;}
.mdr-tag--blue{background:#e0f2fe;color:#0369a1;}
.mdr-tag--green{background:#dcfce7;color:#15803d;}
.mdr-tag--purple{background:#f3e8ff;color:#7e22ce;}
.mdr-tag--amber{background:#fef3c7;color:#b45309;}
.mdr-tag--slate{background:#f1f5f9;color:#334155;border:1px solid #e2e8f0;}
.mdr-tag--navy{background:#001938;color:#ffffff;}

.mdr-meta-row{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;}
.mdr-year{font-size:12.5px;font-weight:700;color:#64748b;}
.mdr-meta-bar{font-size:13px;color:#334155;background:#f8fafc;border:1px solid #e2e8f0;padding:9px 14px;border-radius:6px;margin-top:4px;line-height:1.5;}

/* Buttons */
.mdr-btn-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;}
.mdr-btn{display:inline-flex;align-items:center;gap:6px;padding:9px 18px;border-radius:6px;font-size:13px;font-weight:700;text-decoration:none !important;line-height:1.3;transition:all 0.15s ease;cursor:pointer;}
.mdr-btn--amber{background:#f59e0b;color:#001938 !important;border:1px solid #d97706;}
.mdr-btn--amber:hover{background:#d97706;color:#ffffff !important;}
.mdr-btn--navy{background:#002855;color:#ffffff !important;border:1px solid #002855;}
.mdr-btn--navy:hover{background:#0072bc;border-color:#0072bc;}
.mdr-btn--ghost{background:rgba(255,255,255,0.14);color:#ffffff !important;border:1px solid rgba(255,255,255,0.36);}
.mdr-btn--ghost:hover{background:rgba(255,255,255,0.24);}
.mdr-btn--outline{background:#ffffff;color:#002855 !important;border:1px solid #cbd5e1;}
.mdr-btn--outline:hover{border-color:#0072bc;color:#0072bc !important;background:#f8fafc;}
.mdr-link{color:#0072bc !important;font-weight:700;font-size:13px;text-decoration:none !important;display:inline-block;margin-top:auto;padding-top:6px;}
.mdr-link:hover{text-decoration:underline !important;}

/* CTA Banner */
.mdr-cta{background:linear-gradient(135deg,#001938 0%,#033a75 100%);color:#ffffff;border-radius:12px;padding:26px 30px;border-left:4px solid #f59e0b;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:20px;margin-top:8px;}
.mdr-cta-body{flex:1 1 420px;}
.mdr-cta h2{font-size:20px;font-weight:800;color:#ffffff !important;margin:0 0 6px;line-height:1.3;}
.mdr-cta p{font-size:14px;color:#cbd5e1;margin:0;line-height:1.6;}
.mdr-cta-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;}
.mdr-cta-note{width:100%;font-size:12px;color:#cbd5e1;border-top:1px solid rgba(255,255,255,0.14);padding-top:12px;margin-top:4px;line-height:1.55;}
.mdr-cta-note a{color:#fbbf24;text-decoration:underline;}

/* Timeline */
.mdr-timeline-item{display:grid;grid-template-columns:92px minmax(0,1fr);gap:20px;padding:18px 0;border-bottom:1px solid #f1f5f9;align-items:start;}
.mdr-timeline-item:first-child{padding-top:4px;}
.mdr-timeline-item:last-child{border-bottom:none;padding-bottom:4px;}
.mdr-tl-year{font-size:20px;font-weight:800;color:#0072bc;line-height:1.25;padding-top:2px;}
.mdr-tl-year--amber{color:#d97706;}
.mdr-tl-year--green{color:#10b981;}
.mdr-tl-year--purple{color:#8b5cf6;}
.mdr-tl-content{border-left:3px solid #0072bc;padding-left:18px;}
.mdr-tl-content--amber{border-left-color:#f59e0b;}
.mdr-tl-content--green{border-left-color:#10b981;}
.mdr-tl-content--purple{border-left-color:#8b5cf6;}
.mdr-tl-content h3{font-size:16.5px;font-weight:700;color:#002855;margin:0 0 6px;line-height:1.35;}
.mdr-tl-content p{font-size:14px;color:#475569;margin:0;line-height:1.65;}

/* Career Mini Timeline */
.mdr-career-col{border-left:1px solid #e2e8f0;padding-left:24px;}
.mdr-career-item{border-left:3px solid #0072bc;padding-left:12px;margin-bottom:14px;}
.mdr-career-item:last-child{margin-bottom:0;}
.mdr-career-item.c-amber{border-left-color:#f59e0b;}
.mdr-career-item.c-green{border-left-color:#10b981;}
.mdr-career-item.c-purple{border-left-color:#8b5cf6;}
.mdr-career-date{font-size:11.5px;font-weight:700;color:#002855;text-transform:uppercase;letter-spacing:0.4px;}
.mdr-career-role{font-size:13px;color:#475569;line-height:1.5;margin-top:2px;}

/* Org Chart */
.mdr-org-top{max-width:440px;margin:0 auto;background:#001938;color:#ffffff;border-top:4px solid #f59e0b;border-radius:10px;padding:20px 26px;text-align:center;box-shadow:0 6px 20px rgba(0,25,56,0.14);}
.mdr-org-top h2{color:#ffffff !important;font-size:20px;font-weight:800;margin:4px 0 6px;}
.mdr-org-top p{color:#cbd5e1;font-size:13px;margin:0;}
.mdr-org-line{width:2px;height:22px;background:#cbd5e1;margin:0 auto;}

/* Table */
.mdr-table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #e2e8f0;border-radius:10px;background:#ffffff;box-shadow:0 2px 10px rgba(0,25,56,0.04);margin-bottom:24px;}
.mdr-table{width:100%;min-width:640px;border-collapse:collapse;margin:0;}
.mdr-table thead tr{background:#001938;color:#ffffff;}
.mdr-table th{padding:14px 18px;font-size:13px;font-weight:700;text-align:left;letter-spacing:0.3px;border:none;}
.mdr-table td{padding:15px 18px;font-size:13.5px;color:#475569;border-bottom:1px solid #e2e8f0;vertical-align:middle;line-height:1.55;}
.mdr-table tbody tr:nth-child(even){background:#f8fafc;}
.mdr-table tbody tr:last-child td{border-bottom:none;}
.mdr-table td:first-child{font-weight:700;color:#002855;}
.mdr-table td:last-child{white-space:nowrap;}

/* Numbered Steps */
.mdr-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:16px 0 18px;}
.mdr-step{background:#f8fafc;border:1px solid #e2e8f0;border-top:3px solid #0072bc;border-radius:8px;padding:16px;}
.mdr-step-num{font-size:11px;font-weight:800;color:#0072bc;letter-spacing:0.8px;text-transform:uppercase;margin-bottom:6px;display:block;}
.mdr-step h3{font-size:14px;font-weight:700;color:#002855;margin:0 0 6px;}
.mdr-step p{font-size:12.5px;color:#475569;margin:0;line-height:1.55;}

/* Contact Shell & Mozaik Contact Page Full-Width Fix */
.contact{position:relative !important;top:auto !important;width:100% !important;min-height:auto !important;height:auto !important;padding:118px 0 48px !important;background:#f8fafc !important;}
.contact .container{width:100% !important;max-width:1240px !important;padding-left:20px !important;padding-right:20px !important;margin:0 auto !important;}
.contact .row{margin-left:0 !important;margin-right:0 !important;}
.contact [class*="col-"]{width:100% !important;margin-left:0 !important;float:none !important;padding:0 !important;}
.contact .contact__info{position:relative !important;top:auto !important;left:auto !important;right:auto !important;width:100% !important;max-width:100% !important;background:transparent !important;box-shadow:none !important;padding:0 !important;margin:0 !important;}
@media(max-width:767px){.contact{padding:88px 0 36px !important;}}
.mdr-contact-shell{background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 12px 32px rgba(0,25,56,0.12);overflow:hidden;margin:10px auto;}
.mdr-contact-head{background:linear-gradient(135deg,#001938 0%,#033a75 55%,#0072bc 100%);color:#ffffff;padding:28px 30px;border-bottom:4px solid #f59e0b;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;}
.mdr-contact-head h1{font-size:25px;font-weight:800;color:#ffffff !important;margin:0 0 6px;line-height:1.25;}
.mdr-contact-head p{font-size:14px;color:#e2e8f0;margin:0;max-width:680px;line-height:1.6;}
.mdr-contact-body{padding:26px 28px;}

/* Footer Map Overlay Fix (prevents overlap with Google Maps top-left card) */
.footer__middle .map-container{position:relative !important;}
.footer__middle .map-container > .container{position:absolute !important;top:auto !important;bottom:28px !important;left:0 !important;right:0 !important;z-index:10 !important;pointer-events:none !important;}
.footer__middle .map-container .text-container{position:relative !important;top:auto !important;bottom:auto !important;left:auto !important;transform:none !important;margin:0 !important;max-width:440px !important;pointer-events:auto !important;border-radius:8px !important;box-shadow:0 10px 26px rgba(0,25,56,0.28) !important;}

/* Mail Action Modal */
#medar-mail-backdrop{position:fixed;inset:0;background:rgba(0,25,56,0.62);z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;}
#medar-mail-modal{background:#ffffff;color:#1e293b;width:100%;max-width:440px;border-radius:12px;overflow:hidden;box-shadow:0 20px 50px rgba(0,25,56,0.35);font-family:'Source Sans Pro',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}
#medar-mail-modal .mm-head{background:linear-gradient(135deg,#001938 0%,#033a75 100%);color:#ffffff;padding:18px 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid #f59e0b;}
#medar-mail-modal .mm-head h3{margin:0;font-size:17px;font-weight:700;color:#ffffff !important;}
#medar-mail-modal .mm-close{background:transparent;border:none;color:#cbd5e1;font-size:22px;line-height:1;cursor:pointer;padding:0 4px;}
#medar-mail-modal .mm-close:hover{color:#ffffff;}
#medar-mail-modal .mm-body{padding:22px;}
#medar-mail-modal .mm-addr{background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:12px 14px;font-size:15px;font-weight:700;color:#002855;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;word-break:break-all;}
#medar-mail-modal .mm-copy{background:#002855;color:#ffffff;border:none;border-radius:6px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;}
#medar-mail-modal .mm-copy.copied{background:#10b981;}
#medar-mail-modal .mm-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;}
#medar-mail-modal .mm-btn{display:flex;align-items:center;justify-content:center;padding:10px 14px;border-radius:7px;font-size:13px;font-weight:700;text-decoration:none !important;text-align:center;transition:all 0.15s ease;}
#medar-mail-modal .mm-btn--gmail{background:#f59e0b;color:#001938 !important;}
#medar-mail-modal .mm-btn--gmail:hover{background:#d97706;color:#ffffff !important;}
#medar-mail-modal .mm-btn--outlook{background:#0072bc;color:#ffffff !important;}
#medar-mail-modal .mm-btn--outlook:hover{background:#002855;}
#medar-mail-modal .mm-native{display:block;text-align:center;font-size:12.5px;color:#475569 !important;text-decoration:underline !important;padding-top:4px;}

/* Leadership Profile Cards & Portraits */
.mdr-leader-card{background:#ffffff;border:1px solid #e2e8f0;border-left:4px solid #0072bc;border-radius:10px;padding:24px;box-shadow:0 2px 12px rgba(0,25,56,0.05);display:grid;grid-template-columns:164px minmax(0,1fr);gap:24px;align-items:start;transition:transform 0.16s ease,box-shadow 0.16s ease;}
.mdr-leader-card:hover{transform:translateY(-2px);box-shadow:0 10px 26px rgba(0,25,56,0.09);}
.mdr-leader-card--amber{border-left-color:#f59e0b;}
.mdr-leader-card--green{border-left-color:#10b981;}
.mdr-leader-photo{width:164px;height:164px;border-radius:10px;object-fit:cover;object-position:top center;border:2px solid #e2e8f0;box-shadow:0 4px 14px rgba(0,25,56,0.1);display:block;}
.mdr-leader-card h3{font-size:20px;font-weight:800;color:#002855;margin:0 0 4px;line-height:1.3;}
.mdr-leader-dept{font-size:13px;font-weight:600;color:#0072bc;margin:0 0 10px;}
.mdr-leader-card p{font-size:14px;color:#475569;line-height:1.7;margin:0 0 12px;}

.mdr-mini-leader{background:#ffffff;border:1px solid #e2e8f0;border-top:3px solid #0072bc;border-radius:10px;padding:20px;box-shadow:0 2px 10px rgba(0,25,56,0.04);display:flex;flex-direction:column;gap:12px;transition:transform 0.16s ease,box-shadow 0.16s ease;}
.mdr-mini-leader:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,25,56,0.08);}
.mdr-mini-leader--amber{border-top-color:#f59e0b;}
.mdr-mini-leader--green{border-top-color:#10b981;}
.mdr-mini-head{display:flex;align-items:center;gap:14px;}
.mdr-mini-photo{width:68px;height:68px;border-radius:50%;object-fit:cover;object-position:top center;border:2px solid #e2e8f0;flex-shrink:0;display:block;}
.mdr-mini-leader h3{font-size:16px;font-weight:800;color:#002855;margin:2px 0;line-height:1.25;}
.mdr-mini-leader .mdr-mini-dept{font-size:12px;color:#64748b;line-height:1.4;}
.mdr-mini-leader p{font-size:13px;color:#475569;line-height:1.6;margin:0;flex:1;}

.mdr-org-avatar{width:76px;height:76px;border-radius:50%;object-fit:cover;object-position:top center;border:2px solid #f59e0b;margin:0 auto 10px;display:block;}
.mdr-org-mini-row{display:flex;align-items:center;gap:10px;text-align:left;margin-top:10px;padding-top:10px;border-top:1px solid #e2e8f0;}
.mdr-org-mini-row img{width:42px;height:42px;border-radius:50%;object-fit:cover;object-position:top center;border:1px solid #cbd5e1;flex-shrink:0;}

/* Publication Researcher Filter Tabs */
.mdr-pub-filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;}
.mdr-pub-btn{background:#ffffff;border:1px solid #cbd5e1;color:#002855;font-size:13px;font-weight:700;padding:8px 15px;border-radius:8px;cursor:pointer;transition:all 0.15s ease;}
.mdr-pub-btn:hover{border-color:#0072bc;color:#0072bc;background:#f8fafc;}
.mdr-pub-btn.is-active{background:#001938;color:#ffffff;border-color:#001938;}

/* Sitefinity Online Application Form Styling */
[data-sf-role="form-container"]{font-family:'Source Sans Pro',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:1200px;margin:10px auto 38px;padding:30px 34px;background:#ffffff;border:1px solid #e2e8f0;border-top:4px solid #f59e0b;border-radius:12px;box-shadow:0 8px 26px rgba(0,25,56,0.06);box-sizing:border-box;}
[data-sf-role="form-container"] *{box-sizing:border-box;}
.mdr-form-head{margin-bottom:22px;padding-bottom:16px;border-bottom:1px solid #e2e8f0;}
.mdr-form-head h2{font-size:21px;font-weight:800;color:#002855;margin:0 0 6px;line-height:1.3;}
.mdr-form-head p{font-size:13.5px;color:#64748b;margin:0;line-height:1.55;}
[data-sf-role="form-container"] [data-sf-role="fields-container"]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 22px;}
[data-sf-role="form-container"] .sf-fieldWrp,[data-sf-role="form-container"] .form-group{margin:0 !important;}
[data-sf-role="form-container"] [data-sf-role="fields-container"] > :nth-child(3),[data-sf-role="form-container"] [data-sf-role="paragraph-text-field-container"],[data-sf-role="form-container"] [data-sf-role="file-field-container"],[data-sf-role="form-container"] [data-sf-role="checkboxes-field-container"],[data-sf-role="form-container"] .sf-fieldWrp:has(button[type="submit"]),[data-sf-role="form-container"] .form-group:has(button[type="submit"]),[data-sf-role="form-container"] .sf-fieldWrp:last-child{grid-column:1 / -1;}
[data-sf-role="form-container"] label{display:block;font-size:13.5px;font-weight:700;color:#002855;margin-bottom:7px;line-height:1.4;}
[data-sf-role="form-container"] input[type="text"],[data-sf-role="form-container"] input[type="email"],[data-sf-role="form-container"] select,[data-sf-role="form-container"] textarea{width:100% !important;max-width:100% !important;padding:11px 14px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;color:#1e293b;background:#f8fafc;transition:border-color 0.15s ease,box-shadow 0.15s ease,background 0.15s ease;font-family:inherit;}
[data-sf-role="form-container"] input[type="text"]:focus,[data-sf-role="form-container"] input[type="email"]:focus,[data-sf-role="form-container"] select:focus,[data-sf-role="form-container"] textarea:focus{outline:none;border-color:#0072bc;background:#ffffff;box-shadow:0 0 0 3px rgba(0,114,188,0.14);}
[data-sf-role="form-container"] textarea{min-height:115px;resize:vertical;}
[data-sf-role="form-container"] input[type="file"]{width:100%;padding:12px 14px;border:1px dashed #94a3b8;border-radius:8px;background:#f8fafc;font-size:13.5px;color:#334155;cursor:pointer;}
[data-sf-role="form-container"] [data-sf-role="checkboxes-field-container"] strong,[data-sf-role="form-container"] [data-sf-role="checkboxes-field-container"] > label:first-of-type{display:block;font-size:13.5px;font-weight:700;color:#002855;margin-bottom:8px;}
[data-sf-role="form-container"] [data-sf-role="checkboxes-field-container"] div label{display:flex;align-items:flex-start;gap:10px;font-weight:500;font-size:13px;color:#334155;cursor:pointer;line-height:1.5;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px 14px;margin:0;}
[data-sf-role="form-container"] [data-sf-role="checkboxes-field-container"] input[type="checkbox"]{margin-top:3px;width:16px;height:16px;flex-shrink:0;accent-color:#002855;}
[data-sf-role="form-container"] button[type="submit"],[data-sf-role="form-container"] input[type="submit"]{background:linear-gradient(135deg,#001938 0%,#033a75 100%) !important;color:#ffffff !important;border:none !important;border-bottom:3px solid #f59e0b !important;border-radius:8px !important;padding:13px 28px !important;font-size:14.5px !important;font-weight:700 !important;cursor:pointer !important;transition:all 0.16s ease !important;box-shadow:0 4px 14px rgba(0,25,56,0.16);}
[data-sf-role="form-container"] button[type="submit"]:hover,[data-sf-role="form-container"] input[type="submit"]:hover{background:#0072bc !important;transform:translateY(-1px);}
[data-sf-role="form-container"] [data-sf-role="success-message"]{display:block;background:#ecfdf5;border:1px solid #10b981;border-left:4px solid #10b981;color:#065f46;padding:16px 20px;border-radius:8px;font-size:14.5px;font-weight:600;line-height:1.6;margin:6px 0;}
[data-sf-role="form-container"] [data-sf-role="error-message"]{color:#dc2626;font-size:12.5px;font-weight:600;margin-top:5px;display:block;}
@media(max-width:767px){[data-sf-role="form-container"]{padding:20px 18px;}[data-sf-role="form-container"] [data-sf-role="fields-container"]{grid-template-columns:1fr;gap:14px;}[data-sf-role="form-container"] button[type="submit"],[data-sf-role="form-container"] input[type="submit"]{width:100%;}}

/* Dynamic MEDAR Homepage Announcement & Showcase Slider */
#medar-hero-slider{position:relative;width:100%;height:calc(100vh + 20px);min-height:660px;max-height:920px;margin:-20px 0 0 0;padding:0;overflow:hidden;background:#001938;font-family:'Source Sans Pro',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#ffffff;user-select:none;}
#medar-hero-slider *{box-sizing:border-box;}
.mhs-slides{position:relative;width:100%;height:100%;}
.mhs-slide{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity 0.65s ease,transform 0.75s ease;transform:scale(1.025);background-size:cover;background-position:center center;display:flex;align-items:center;}
.mhs-slide.is-active{opacity:1;visibility:visible;transform:scale(1);z-index:2;}
.mhs-slide::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,25,56,0.78) 0%,rgba(0,25,56,0.16) 24%,rgba(0,25,56,0.08) 72%,rgba(0,25,56,0.88) 100%),linear-gradient(90deg,rgba(0,25,56,0.92) 0%,rgba(0,25,56,0.72) 48%,rgba(0,25,56,0.16) 100%);z-index:1;}
.mhs-slide--dark::before{background:linear-gradient(180deg,rgba(0,25,56,0.75) 0%,rgba(0,25,56,0.08) 24%,rgba(0,25,56,0.05) 75%,rgba(0,25,56,0.88) 100%),linear-gradient(90deg,rgba(0,25,56,0.9) 0%,rgba(0,25,56,0.52) 52%,rgba(0,25,56,0.08) 100%);}
.mhs-inner{position:relative;z-index:2;width:100%;max-width:100%;margin:0 auto;padding:88px 80px 108px;}
.mhs-content{max-width:680px;}
.mhs-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(245,158,11,0.16);border:1px solid rgba(251,191,36,0.52);color:#fbbf24;padding:5px 14px;border-radius:999px;font-size:12px;font-weight:800;letter-spacing:0.9px;text-transform:uppercase;margin-bottom:16px;backdrop-filter:blur(4px);}
.mhs-badge-dot{width:7px;height:7px;border-radius:50%;background:#f59e0b;box-shadow:0 0 8px #f59e0b;}
.mhs-title{font-size:clamp(32px,3.2vw,46px);font-weight:800;color:#ffffff !important;margin:0 0 16px;line-height:1.18;letter-spacing:-0.015em;text-shadow:0 2px 14px rgba(0,25,56,0.45);}
.mhs-desc{font-size:17px;color:#e2e8f0;line-height:1.65;margin:0 0 20px;max-width:620px;}
.mhs-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:26px;}
.mhs-chip{background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);color:#f8fafc;font-size:12.5px;font-weight:600;padding:5px 12px;border-radius:6px;backdrop-filter:blur(4px);}
.mhs-actions{display:flex;flex-wrap:wrap;gap:12px;align-items:center;}
.mhs-cta{display:inline-flex;align-items:center;gap:8px;background:#f59e0b;color:#001938 !important;border:1px solid #f59e0b;border-radius:8px;padding:13px 26px;font-size:15px;font-weight:800;text-decoration:none !important;box-shadow:0 8px 22px rgba(245,158,11,0.28);transition:all 0.16s ease;}
.mhs-cta:hover{background:#d97706;border-color:#d97706;color:#ffffff !important;transform:translateY(-2px);}
.mhs-cta-sec{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,0.12);color:#ffffff !important;border:1px solid rgba(255,255,255,0.38);border-radius:8px;padding:13px 22px;font-size:14.5px;font-weight:700;text-decoration:none !important;backdrop-filter:blur(4px);transition:all 0.16s ease;}
.mhs-cta-sec:hover{background:rgba(255,255,255,0.24);border-color:#ffffff;}
.mhs-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:6;width:44px;height:44px;border-radius:50%;background:rgba(0,25,56,0.52);border:1px solid rgba(255,255,255,0.28);color:#ffffff;font-size:24px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(6px);transition:all 0.16s ease;padding:0 0 2px;}
.mhs-arrow:hover{background:#f59e0b;color:#001938;border-color:#f59e0b;}
.mhs-arrow--prev{left:16px;}
.mhs-arrow--next{right:16px;}
.mhs-nav-bar{position:absolute;left:0;right:0;bottom:0;z-index:6;background:linear-gradient(180deg,rgba(0,25,56,0) 0%,rgba(0,25,56,0.9) 100%);padding:16px 0 24px;}
.mhs-nav-inner{width:100%;max-width:100%;margin:0 auto;padding:0 80px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;}
.mhs-tab{position:relative;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.18);border-radius:8px;padding:12px 16px;text-align:left;cursor:pointer;color:#cbd5e1;font-size:13px;font-weight:700;overflow:hidden;transition:all 0.18s ease;backdrop-filter:blur(4px);}
.mhs-tab:hover{background:rgba(255,255,255,0.16);color:#ffffff;}
.mhs-tab.is-active{background:rgba(0,25,56,0.82);border-color:rgba(251,191,36,0.68);color:#ffffff;}
.mhs-tab-bar{position:absolute;left:0;bottom:0;height:3px;width:0;background:#f59e0b;}
.mhs-tab.is-active .mhs-tab-bar{animation:mhsProg 6s linear forwards;}
#medar-hero-slider.is-paused .mhs-tab.is-active .mhs-tab-bar{animation-play-state:paused;}
@keyframes mhsProg{from{width:0%;}to{width:100%;}}
@media(max-width:991px){#medar-hero-slider{height:100vh;min-height:580px;}.mhs-inner{padding:86px 28px 96px;}.mhs-title{font-size:29px;}.mhs-nav-inner{padding:0 28px;gap:8px;}.mhs-tab{padding:9px 10px;font-size:11.5px;}.mhs-arrow{display:none;}}
@media(max-width:767px){#medar-hero-slider{height:100svh;min-height:560px;max-height:740px;margin-top:0;}.mhs-inner{padding:76px 18px 86px;}.mhs-badge{font-size:10.5px;padding:4px 10px;margin-bottom:10px;}.mhs-title{font-size:23px;margin-bottom:10px;}.mhs-desc{font-size:13.5px;margin-bottom:14px;}.mhs-chips{gap:6px;margin-bottom:18px;}.mhs-chip{font-size:11px;padding:3px 8px;}.mhs-cta,.mhs-cta-sec{padding:10px 16px;font-size:13px;}.mhs-nav-inner{padding:0 16px;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;}.mhs-tab{padding:8px 6px;font-size:10.5px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}}

/* Responsive */
@media(max-width:991px){
  .mdr-hero--split,.mdr-grid-3,.mdr-grid-bio{grid-template-columns:1fr;}
  .mdr-quick-grid{grid-template-columns:repeat(3,minmax(0,1fr));}
  .mdr-steps{grid-template-columns:repeat(2,minmax(0,1fr));}
  .mdr-career-col{border-left:none;border-top:1px solid #e2e8f0;padding-left:0;padding-top:18px;}
}
@media(max-width:767px){
  .mdr-grid-2,.mdr-cols-2,.mdr-steps,.mdr-leader-card{grid-template-columns:1fr;}
  .mdr-leader-photo{width:132px;height:132px;}
  .mdr-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
  .mdr-hero{padding:24px 20px;}
  .mdr-hero h1{font-size:22px;}
  .mdr-timeline-item{grid-template-columns:1fr;gap:8px;}
}
`.replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim();

const I18N_CODE = `(function(){
  if (window.__medarI18nInit) return;
  window.__medarI18nInit = true;
  var STORAGE_KEY = 'medar_site_lang';
  var DESIGN_CSS = ${JSON.stringify(MEDAR_CSS)};
  var EXACT_MAP = {
    'Anasayfa': 'Home',
    'Ana Sayfa': 'Home',
    'Hakkımızda': 'About Us',
    'Tarihçe': 'History',
    'Misyon ve Vizyon': 'Mission & Vision',
    'Organizasyon Şeması': 'Organization Chart',
    'Araştırma ve Altyapı': 'Research & Infrastructure',
    'Laboratuvarlar': 'Laboratories',
    'Cihaz Envanteri': 'Equipment Inventory',
    'Çalışma Alanları': 'Research Areas',
    'Projeler': 'Projects',
    'Devam Eden Projeler': 'Ongoing Projects',
    'Tamamlanan Projeler': 'Completed Projects',
    'Yayınlar': 'Publications',
    'Makaleler': 'Articles',
    'Kitaplar / Raporlar': 'Books & Reports',
    'Kitaplar ve Raporlar': 'Books & Reports',
    'Ekibimiz': 'Governance & Team',
    'İletişim': 'Contact',
    'Haberler': 'News',
    'İTÜ Haberleri': 'ITU News',
    'Duyurular': 'Announcements',
    'Etkinlikler': 'Events',
    'İTÜ Etkinlikleri': 'ITU Events',
    'Haberler & Duyurular': 'News & Announcements',
    'Haberler ve Etkinlikler': 'News & Events',
    'Güncel Haberler': 'Latest News',
    'Son Haberler': 'Latest News',
    'Son Duyurular': 'Latest Announcements',
    'Yaklaşan Etkinlikler': 'Upcoming Events',
    'Devamı': 'Read More',
    'Devamını Oku': 'Read More',
    'Daha Fazla': 'Learn More',
    'Detaylı Bilgi': 'Learn More',
    'Tümü': 'View All',
    'Tüm Haberler': 'All News',
    'Tüm Duyurular': 'All Announcements',
    'Tüm Etkinlikler': 'All Events',
    'Araştırma Vizyonumuz': 'Our Research Vision',
    'İstanbul Teknik Üniversitesi': 'Istanbul Technical University',
    'Arama': 'Search',
    'Arşiv': 'Archive',
    'Paylaş': 'Share',
    'Geri Dön': 'Go Back',
    'Adres': 'Address',
    'Telefon': 'Phone',
    'E-Posta': 'E-Mail',
    'İletişim Bilgileri': 'Contact Information',
    'Haritada Gör': 'View on Map',
    'Etkinlik bulunmamaktadır.': 'No upcoming events at this time.',
    'Henüz etkinlik eklenmemiştir.': 'No events added yet.',
    'TÜBİTAK 1001 ve Horizon Europe Projeleri İçin Araştırmacı Çağrısı': 'Call for Researchers: TÜBİTAK 1001 & Horizon Europe Projects',
    'İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR) bünyesinde Manyetik Parçacık Görüntüleme (MPI), biyosensörler ve teranostik biyomalzeme projelerinde görev alacak Doktora ve Doktora Sonrası (Post-Doc) araştırmacılar aranmaktadır.': 'ITU Medical Devices Application and Research Center (MEDAR) invites Ph.D. and Postdoctoral researchers to join Magnetic Particle Imaging (MPI), biosensor, and theranostic biomaterial projects.'
  };
  var SUB_MAP = [
    ['İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi - Telefon', 'ITU Medical Devices Application and Research Center - Phone'],
    ['İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi - E-Posta', 'ITU Medical Devices Application and Research Center - E-Mail'],
    ['İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi - Adres', 'ITU Medical Devices Application and Research Center - Address'],
    ['İstanbul Teknik Üniversitesi, Ayazağa Kampüsü, 34469 Maslak, Sarıyer / İstanbul', 'Istanbul Technical University, Ayazağa Campus, 34469 Maslak, Sarıyer / Istanbul'],
    ['İTÜ Ayazağa Kampüsü, Maslak, Sarıyer, İstanbul', 'ITU Ayazağa Campus, Maslak, Sarıyer, Istanbul'],
    ['İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)', 'ITU Medical Devices Application and Research Center (MEDAR)'],
    ['İTÜ Tıbbi Cihazlar Uygulama ve Araştırma Merkezi', 'ITU Medical Devices Application and Research Center'],
    ['Tıbbi Cihazlar Uygulama ve Araştırma Merkezi', 'Medical Devices Application and Research Center'],
    ['KVKK Aydınlatma Metni ve Çerez Bildirimi', 'KVKK Privacy & Cookie Notice'],
    ['İTÜ | Tıbbi Cihazlar Uygulama ve Araştırma Merkezi', 'ITU | Medical Devices Application and Research Center (MEDAR)'],
    ['İstanbul Teknik Üniversitesi', 'Istanbul Technical University'],
    ['TÜBİTAK 1001 ve Horizon Europe Projeleri İçin Araştırmacı Çağrısı', 'Call for Researchers: TÜBİTAK 1001 & Horizon Europe Projects'],
    ['Doktora ve Doktora Sonrası (Post-Doc) araştırmacılar aranmaktadır.', 'Ph.D. and Postdoctoral researchers are invited to apply.'],
    ['Ocak', 'January'], ['Şubat', 'February'], ['Mart', 'March'], ['Nisan', 'April'],
    ['Mayıs', 'May'], ['Haziran', 'June'], ['Temmuz', 'July'], ['Ağustos', 'August'],
    ['Eylül', 'September'], ['Ekim', 'October'], ['Kasım', 'November'], ['Aralık', 'December']
  ];

  function getLang(){
    try{
      var p = new URLSearchParams(window.location.search).get('lang');
      if (p === 'en' || p === 'tr') return p;
      return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'tr';
    }catch(e){ return 'tr'; }
  }

  function injectDesignSystem(){
    if (document.getElementById('medar-design-system')) return;
    var st = document.createElement('style');
    st.id = 'medar-design-system';
    st.textContent = DESIGN_CSS;
    document.head.appendChild(st);
  }

  function buildToggleHtml(){
    return '<div role="group" aria-label="Language / Dil" style="display:inline-flex;align-items:center;gap:3px;background:rgba(0,25,56,0.9);border:1px solid rgba(255,255,255,0.42);border-radius:6px;padding:3px 6px;line-height:1;box-shadow:0 2px 8px rgba(0,0,0,0.2);">' +
      '<button type="button" data-medar-lang="tr" aria-label="Türkçe" style="background:transparent;border:none;color:#ffffff;font-weight:800;font-size:12px;padding:4px 8px;border-radius:4px;cursor:pointer;letter-spacing:0.4px;transition:all 0.15s;">TR</button>' +
      '<span style="color:rgba(255,255,255,0.45);font-size:11px;user-select:none;">|</span>' +
      '<button type="button" data-medar-lang="en" aria-label="English" style="background:transparent;border:none;color:#ffffff;font-weight:800;font-size:12px;padding:4px 8px;border-radius:4px;cursor:pointer;letter-spacing:0.4px;transition:all 0.15s;">EN</button>' +
      '</div>';
  }

  function injectToggle(){
    if (document.getElementById('medar-lang-switcher')) return;
    var header = document.querySelector('header, .header, .site-header');
    var d = document.createElement('div');
    d.id = 'medar-lang-switcher';
    d.innerHTML = buildToggleHtml();
    if (header) {
      if (window.getComputedStyle(header).position === 'static') {
        header.style.position = 'relative';
      }
      header.appendChild(d);
    } else {
      d.style.cssText = 'position:fixed;top:29px;right:20px;z-index:99999;';
      document.body.appendChild(d);
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-medar-lang]'), function(btn){
      btn.addEventListener('click', function(e){
        e.preventDefault();
        e.stopPropagation();
        window.setMedarLang(btn.getAttribute('data-medar-lang'));
      });
    });
  }

  function translateText(orig){
    var trimmed = orig.trim();
    if (!trimmed) return orig;
    if (EXACT_MAP[trimmed]) {
      return orig.replace(trimmed, EXACT_MAP[trimmed]);
    }
    var rep = orig;
    for (var i = 0; i < SUB_MAP.length; i++) {
      if (rep.indexOf(SUB_MAP[i][0]) !== -1) {
        rep = rep.split(SUB_MAP[i][0]).join(SUB_MAP[i][1]);
      }
    }
    return rep;
  }

  function translateChrome(lang){
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p) continue;
      var tag = p.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') continue;
      if (p.closest && (p.closest('.medar-tr') || p.closest('.medar-en') || p.closest('#medar-lang-switcher'))) continue;
      if (n.nodeValue && n.nodeValue.trim().length > 0) nodes.push(n);
    }
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (typeof node.__medarOrig === 'undefined') {
        node.__medarOrig = node.nodeValue;
      }
      node.nodeValue = (lang === 'en') ? translateText(node.__medarOrig) : node.__medarOrig;
    }
  }

  function applyLang(lang){
    document.documentElement.lang = lang;
    try{ localStorage.setItem(STORAGE_KEY, lang); }catch(e){}
    Array.prototype.forEach.call(document.querySelectorAll('.medar-tr'), function(el){
      el.style.display = (lang === 'tr') ? '' : 'none';
    });
    Array.prototype.forEach.call(document.querySelectorAll('.medar-en'), function(el){
      el.style.display = (lang === 'en') ? '' : 'none';
    });
    translateChrome(lang);
    if (!window.__medarOrigTitle) window.__medarOrigTitle = document.title;
    document.title = (lang === 'en') ? translateText(window.__medarOrigTitle) : window.__medarOrigTitle;

    Array.prototype.forEach.call(document.querySelectorAll('[data-medar-lang]'), function(btn){
      var act = btn.getAttribute('data-medar-lang') === lang;
      btn.style.background = act ? '#f59e0b' : 'transparent';
      btn.style.color = act ? '#001938' : '#ffffff';
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });
  }

  function escHtml(s){
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function openMailModal(email){
    if (!/^[^\s@<>'"]+@[^\s@<>'"]+\.[^\s@<>'"]+$/.test(email)) return;
    var safeEmail = escHtml(email);
    var old = document.getElementById('medar-mail-backdrop');
    if (old) old.remove();
    var isEn = (document.documentElement.lang === 'en');
    var subject = encodeURIComponent(isEn ? 'ITU MEDAR Inquiry / Application' : 'İTÜ MEDAR İletişim / Başvuru');
    var gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(email) + '&su=' + subject;
    var outlookUrl = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + encodeURIComponent(email) + '&subject=' + subject;

    var wrap = document.createElement('div');
    wrap.id = 'medar-mail-backdrop';
    wrap.innerHTML =
      '<div id="medar-mail-modal" role="dialog" aria-modal="true" aria-label="' + (isEn ? 'Send E-Mail' : 'E-Posta Gönder') + '">' +
        '<div class="mm-head">' +
          '<h3>' + (isEn ? 'Send Institutional E-Mail' : 'Kurumsal E-Posta Gönder') + '</h3>' +
          '<button type="button" class="mm-close" aria-label="Close">&times;</button>' +
        '</div>' +
        '<div class="mm-body">' +
          '<div class="mm-addr">' +
            '<span>' + safeEmail + '</span>' +
            '<button type="button" class="mm-copy" id="medar-mail-copy">' + (isEn ? 'Copy' : 'Kopyala') + '</button>' +
          '</div>' +
          '<div class="mm-actions">' +
            '<a href="' + gmailUrl + '" target="_blank" rel="noopener noreferrer" class="mm-btn mm-btn--gmail">' + (isEn ? 'Open in Gmail' : 'Gmail ile Gönder') + '</a>' +
            '<a href="' + outlookUrl + '" target="_blank" rel="noopener noreferrer" class="mm-btn mm-btn--outlook">' + (isEn ? 'Outlook Web' : 'Outlook Web') + '</a>' +
          '</div>' +
          '<a href="mailto:' + encodeURIComponent(email) + '" id="medar-mail-native" class="mm-native">' + (isEn ? 'Open in Default Desktop Mail App' : 'Varsayılan Masaüstü E-Posta Uygulamasında Aç') + '</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);
    function close(){ if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap); }
    wrap.addEventListener('click', function(ev){ if (ev.target === wrap) close(); });
    wrap.querySelector('.mm-close').addEventListener('click', close);
    var copyBtn = wrap.querySelector('#medar-mail-copy');
    copyBtn.addEventListener('click', function(){
      var done = function(){
        copyBtn.textContent = isEn ? 'Copied' : 'Kopyalandı';
        copyBtn.className = 'mm-copy copied';
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch(e){}
        ta.remove();
        done();
      }
    });
  }

  function bindMailLinks(){
    document.addEventListener('click', function(e){
      var a = e.target && e.target.closest ? e.target.closest('a[href^="mailto:"]') : null;
      if (!a || a.id === 'medar-mail-native') return;
      var href = a.getAttribute('href') || '';
      var email = href.replace(/^mailto:/i, '').split('?')[0].trim();
      if (!email) return;
      e.preventDefault();
      openMailModal(email);
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape') {
        var b = document.getElementById('medar-mail-backdrop');
        if (b) b.remove();
      }
    });
  }

  function bindPubFilters(){
    document.addEventListener('click', function(e){
      var btn = e.target && e.target.closest ? e.target.closest('.mdr-pub-btn') : null;
      if (!btn) return;
      var wrap = btn.closest('.mdr-wrap');
      if (!wrap) return;
      var target = btn.getAttribute('data-author') || 'all';
      Array.prototype.forEach.call(wrap.querySelectorAll('.mdr-pub-btn'), function(b){
        b.classList.toggle('is-active', b === btn);
      });
      Array.prototype.forEach.call(wrap.querySelectorAll('[data-pub-author]'), function(card){
        var a = card.getAttribute('data-pub-author');
        card.style.display = (target === 'all' || a === target) ? '' : 'none';
      });
    });
  }

  function normTr(s){
    return (s || '').toLowerCase()
      .replace(/ı/g,'i').replace(/İ/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u')
      .replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c');
  }

  function bindSiteSearch(){
    var SEARCH_INDEX = [
      { url: '/ekibimiz', catTr: 'Yönetim', catEn: 'Leadership', tTr: 'Prof. Dr. Nurcan Doğan — MEDAR Müdürü', tEn: 'Prof. Dr. Nurcan Doğan — Center Director', dTr: 'Fizik Mühendisliği Bölümü; NMR, NQR, MRI, hiperpolarize MRI, MPI, MPR, manyetik nanoparçacıklar ve manyetik biyosensörler.', dEn: 'Physics Engineering; NMR, NQR, MRI, hyperpolarized MRI, MPI, MPR, magnetic nanoparticles and magnetic biosensors.', k: 'nurcan dogan mudur director mpi mpr nmr nqr mri spion fizik muhendisligi nurcanlab berkeley lbnl nurcandogan' },
      { url: '/ekibimiz', catTr: 'Yönetim', catEn: 'Leadership', tTr: 'Doç. Dr. Abdulhalim Kılıç — MEDAR Müdür Yardımcısı', tEn: 'Assoc. Prof. Abdulhalim Kılıç — Deputy Director', dTr: 'Moleküler Biyoloji ve Genetik Bölümü; nanobiyoteknoloji, nanoplasmonik biyosensörler, biyomimetik lipid membranlar, QCM-D ve sentetik biyoloji.', dEn: 'Molecular Biology & Genetics; nanobiotechnology, nanoplasmonic biosensors, biomimetic lipid membranes, QCM-D, synthetic biology.', k: 'abdulhalim kilic mudur yardimcisi deputy nanobiyoteknoloji nanoplasmonik biyosensor lipid membran qcm-d sentetik biyoloji kilicabd' },
      { url: '/ekibimiz', catTr: 'Yönetim', catEn: 'Leadership', tTr: 'Prof. Dr. Aytekin Uzunoğlu — MEDAR Müdür Yardımcısı', tEn: 'Prof. Dr. Aytekin Uzunoğlu — Deputy Director', dTr: 'Metalurji ve Malzeme Mühendisliği Bölümü; 2B nanomalzemeler (MXene, grafen), elektrokimyasal biyosensörler ve mürekkep püskürtmeli esnek elektrotlar.', dEn: 'Metallurgical & Materials Engineering; 2D nanomaterials (MXenes, graphene), electrochemical biosensors and inkjet-printed flexible electrodes.', k: 'aytekin uzunoglu mudur yardimcisi deputy mxene grafen graphene elektrokimyasal biyosensor inkjet esnek elektrot metalurji malzeme auzunoglu' },
      { url: '/yayinlar/makaleler', catTr: 'Yayınlar', catEn: 'Publications', tTr: 'Seçilmiş Akademik Yayınlar (SCI / SCI-E)', tEn: 'Selected Academic Publications (SCI / SCI-E)', dTr: 'Prof. Dr. Nurcan Doğan, Doç. Dr. Abdulhalim Kılıç ve Prof. Dr. Aytekin Uzunoğlu’nun DOI bağlantılı makaleleri (ACS Omega, IEEE Access, JMMM, Carbon, FlatChem, Colloids and Surfaces B).', dEn: 'Peer-reviewed SCI/SCI-E journal articles with DOIs across MPI, nanoplasmonic biosensors, QCM-D, MXene, and inkjet sensors.', k: 'makale yayin publication paper doi scholar acs omega ieee jmmm carbon flatchem colloids znfe2o4 nife2o4 relaxometer nurcan abdulhalim aytekin' },
      { url: '/yayinlar/kitaplar-raporlar', catTr: 'Çıktılar', catEn: 'Outputs', tTr: 'Bilimsel Raporlar, Patentler, Veri Setleri ve Çıktılar', tEn: 'Scientific Reports, Patents, Datasets & Outputs', dTr: 'Özgün MPI Relaxometre donanımı, MPI tarayıcı mimarileri incelemesi, spinel ferrit veri setleri ve patent/tez arşivi.', dEn: 'Original MPI relaxometer hardware, scanner topology reviews, ferrite tracer datasets, and IP archive.', k: 'rapor kitap patent veri seti tez cikti hardware relaxometre' },
      { url: '/hakkimizda/misyon-ve-vizyon', catTr: 'Hakkımızda', catEn: 'About Us', tTr: 'Hakkımızda, Misyon, Vizyon ve Merkez Yönetmeliği (30903)', tEn: 'About Us, Mission, Vision & Regulation (No. 30903)', dTr: '29 Eylül 2019 tarihli ve 30903 sayılı Resmî Gazete yönetmeliği, Uyg-Ar statüsü, misyon, vizyon ve kurumsal odak alanları.', dEn: 'Official Gazette No. 30903 regulation, Uyg-Ar center status, mission, vision, and institutional research pillars.', k: 'hakkimizda misyon vizyon mevzuat yonetmelik 30903 resmi gazete uyg-ar' },
      { url: '/hakkimizda/tarihce', catTr: 'Hakkımızda', catEn: 'About Us', tTr: 'Tarihçe ve Kurumsal Gelişim Çizgisi', tEn: 'History & Institutional Milestones', dTr: '29 Eylül 2019 kuruluş yönetmeliği, laboratuvar altyapısı, özgün MPI/biyosensör prototipleri ve uluslararası Ar-Ge gelişimi.', dEn: '2019 official establishment regulation, laboratory infrastructure, original MPI/biosensor prototypes, and international R&D growth.', k: 'tarihce kurulus 2019 2021 2023 2024 gelisim yonetmelik' },
      { url: '/hakkimizda/organizasyon-semasi', catTr: 'Yönetim', catEn: 'Governance', tTr: 'Organizasyon Şeması ve Yönetim Organları', tEn: 'Organization Chart & Governing Organs', dTr: 'Merkez Müdürü, Müdür Yardımcıları, Yönetim Kurulu, Danışma Kurulu ve 3 multidisipliner araştırma birimi.', dEn: 'Center Director, Deputy Directors, Executive Board, Advisory Board, and 3 multidisciplinary research units.', k: 'organizasyon sema yonetim kurulu danisma kurulu birimler' },
      { url: '/arastirma-ve-altyapi/calisma-alanlari', catTr: 'Araştırma', catEn: 'Research', tTr: 'Araştırma Alanları ve İş Birlikleri', tEn: 'Research Areas & Collaborations', dTr: 'Medikal Cihaz Geliştirme & MPI, Sinyal İşleme & Yapay Zekâ (CNN/Transformers) ve Fonksiyonel Biyomalzemeler.', dEn: 'Medical Device Hardware & MPI, Signal Processing & AI, and Functional Biomaterials.', k: 'calisma alanlari arastirma yapay zeka ai derin ogrenme sinyal isleme biyomalzeme mems sensor' },
      { url: '/arastirma-ve-altyapi/laboratuvarlar', catTr: 'Altyapı', catEn: 'Infrastructure', tTr: 'Araştırma Laboratuvarları, Test ve Danışmanlık Hizmetleri', tEn: 'Research Laboratories, Testing & Consultancy', dTr: 'MPI & Enstrümantasyon Laboratuvarı, Nanomalzeme Sentez Laboratuvarı ve 4 adımlı test/analiz başvuru süreci.', dEn: 'MPI & Instrumentation Lab, Nanomaterial Synthesis Lab, and 4-step testing/consultancy workflow.', k: 'laboratuvar lab test analiz danismanlik hizmet basvuru comsol doner sermaye' },
      { url: '/arastirma-ve-altyapi/cihaz-envanteri', catTr: 'Altyapı', catEn: 'Infrastructure', tTr: 'Cihaz ve Kabiliyet Envanteri', tEn: 'Equipment & Capability Inventory', dTr: 'MPI Relaxometresi, MPI Tarayıcı Prototipi, Osiloskop İstasyonu, Kimyasal Sentez Düzeneği ve GPU Rekonstrüksiyon Birimi.', dEn: 'MPI Relaxometer, MPI Scanner Prototype, Oscilloscope Station, Chemical Synthesis Setup, and GPU Computing Unit.', k: 'cihaz envanter ekipman relaxometre tarayici osiloskop gpu' },
      { url: '/projeler/devam-eden-projeler', catTr: 'Projeler', catEn: 'Projects', tTr: 'Devam Eden Araştırma Projeleri (TÜBİTAK 1001, İTÜ BAP, Horizon Europe)', tEn: 'Ongoing Research Projects (TÜBİTAK 1001, ITU BAP, Horizon Europe)', dTr: 'Çinko/nikel ferrit MPI izleyicileri, medikal tanı donanım altyapısı ve MSCA Doktora Ağı çalışmaları.', dEn: 'Ferrite MPI nanoparticle tracers, diagnostic hardware lab infrastructure, and Horizon Europe / MSCA networks.', k: 'proje devam eden tubitak 1001 bap horizon europe msca' },
      { url: '/projeler/tamamlanan-projeler', catTr: 'Projeler', catEn: 'Projects', tTr: 'Tamamlanan Araştırma Projeleri (TÜBİTAK 1001 & 1002)', tEn: 'Completed Research Projects (TÜBİTAK 1001 & 1002)', dTr: 'Türkiye’nin ilk özgün MPI Relaxometre tasarımı ve hibrit kalıcı/elektromıknatıs seçim alanı projeleri.', dEn: 'Original MPI Relaxometer design and hybrid selection field generation for MPI scanners.', k: 'tamamlanan proje tubitak 1002 relaxometre ffp' },
      { url: '/ekibimiz#medar-basvuru-formu', catTr: 'Başvuru', catEn: 'Application Form', tTr: 'Online Proje ve Araştırmacı Başvuru Formu (Ph.D., Post-Doc, Staj)', tEn: 'Online Project & Researcher Application Form (Ph.D., Post-Doc, Intern)', dTr: 'İTÜ MEDAR bünyesindeki projelere doğrudan çevrimiçi başvuru formu, CV yükleme ve burs destekleri (MSCA, TÜBİTAK, İTÜ BAP).', dEn: 'Direct online application form with CV upload for ITU MEDAR projects, fellowships (MSCA, TÜBİTAK, ITU BAP), and open positions.', k: 'basvuru form online apply application burs doktora phd postdoc acik pozisyon cv staj' },
      { url: '/haberler', catTr: 'Haberler', catEn: 'News', tTr: 'Haberler ve Duyurular', tEn: 'News & Announcements', dTr: 'TÜBİTAK 1001 ve Horizon Europe projeleri için araştırmacı çağrısı ve merkez duyuruları.', dEn: 'Researcher calls for TÜBİTAK 1001 & Horizon Europe projects and center announcements.', k: 'haber duyuru news announcement cagri' },
      { url: '/etkinlikler', catTr: 'Etkinlikler', catEn: 'Events', tTr: 'Etkinlikler ve Çalıştaylar', tEn: 'Events & Workshops', dTr: 'İTÜ MEDAR ve İTÜ etkinlik takvimi ve arşivi.', dEn: 'ITU MEDAR and ITU events calendar and archive.', k: 'etkinlik event calistay seminer' },
      { url: '/iletisim', catTr: 'İletişim', catEn: 'Contact', tTr: 'İletişim, Ayazağa Yerleşkesi Konumu ve KVKK Aydınlatma Metni', tEn: 'Contact, Ayazağa Campus Location & KVKK Notice', dTr: 'Adres, telefon (+90 212 285 30 30), kurumsal e-posta adresleri, Google Haritalar ve 6698 sayılı KVKK bilgilendirmesi.', dEn: 'Address, phone (+90 212 285 30 30), institutional e-mails, Google Maps, and KVKK Law No. 6698 notice.', k: 'iletisim adres telefon harita ulasim metro kvkk cerez cookie mail' }
    ];

    var searchBox = document.querySelector('.header__search');
    if (!searchBox) return;
    var input = searchBox.querySelector('input');
    var resBox = document.getElementById('medar-search-results');
    if (!resBox) {
      resBox = document.createElement('div');
      resBox.id = 'medar-search-results';
      document.body.appendChild(resBox);
    }

    function syncSwitcherVisibility(){
      var sw = document.getElementById('medar-lang-switcher');
      if (!sw) return;
      var isOpen = searchBox.offsetParent !== null && window.getComputedStyle(searchBox).display !== 'none' && window.getComputedStyle(searchBox).visibility !== 'hidden' && window.getComputedStyle(searchBox).opacity !== '0';
      sw.style.opacity = isOpen ? '0' : '1';
      sw.style.pointerEvents = isOpen ? 'none' : 'auto';
      if (!isOpen) resBox.style.display = 'none';
    }

    var obs = new MutationObserver(syncSwitcherVisibility);
    obs.observe(searchBox, { attributes: true, attributeFilter: ['class', 'style'] });
    document.addEventListener('click', function(e){
      if (e.target && e.target.closest && (e.target.closest('.search') || e.target.closest('.icon-search') || e.target.closest('.close-search'))) {
        setTimeout(syncSwitcherVisibility, 60);
        setTimeout(syncSwitcherVisibility, 260);
      } else if (resBox.style.display === 'block' && !e.target.closest('#medar-search-results') && !e.target.closest('.header__search')) {
        resBox.style.display = 'none';
      }
    });

    function renderResults(rawQ){
      var q = normTr(rawQ).trim();
      var isEn = (document.documentElement.lang === 'en');
      if (!q) { resBox.style.display = 'none'; return []; }
      var terms = q.split(/\s+/).filter(Boolean);
      var matches = SEARCH_INDEX.filter(function(item){
        var hay = normTr(item.tTr + ' ' + item.tEn + ' ' + item.dTr + ' ' + item.dEn + ' ' + item.k);
        return terms.every(function(t){ return hay.indexOf(t) !== -1; });
      });

      var safeQ = escHtml(rawQ);
      var html = '<div class="msr-head"><span>' + (isEn ? 'Search Results (' + matches.length + ')' : 'Arama Sonuçları (' + matches.length + ')') + '</span><span style="font-weight:600;color:#64748b;">' + (isEn ? 'ESC to close' : 'Kapatmak için ESC') + '</span></div>';
      if (matches.length === 0) {
        html += '<div class="msr-empty">' + (isEn ? 'No matching results found for "' + safeQ + '". Try searching for Nurcan, Abdulhalim, Aytekin, MPI, Biosensor, Projects, or Contact.' : '"' + safeQ + '" için sonuç bulunamadı. Örnek: Nurcan, Abdulhalim, Aytekin, MPI, Biyosensör, Projeler, İletişim.') + '</div>';
      } else {
        matches.slice(0, 8).forEach(function(m){
          html += '<a class="msr-item" href="' + m.url + '">' +
            '<span class="msr-cat">' + (isEn ? m.catEn : m.catTr) + '</span>' +
            '<div class="msr-title">' + (isEn ? m.tEn : m.tTr) + '</div>' +
            '<p class="msr-desc">' + (isEn ? m.dEn : m.dTr) + '</p>' +
          '</a>';
        });
      }
      resBox.innerHTML = html;
      var rect = searchBox.getBoundingClientRect();
      if (rect && rect.bottom > 40) resBox.style.top = Math.round(rect.bottom) + 'px';
      resBox.style.display = 'block';
      return matches;
    }

    if (input) {
      input.setAttribute('autocomplete', 'off');
      function detachLegacySearchRedirect(){
        try { if (window.jQuery) window.jQuery(input).off('keyup'); } catch(e){}
      }
      detachLegacySearchRedirect();
      window.addEventListener('load', detachLegacySearchRedirect);
      setTimeout(detachLegacySearchRedirect, 500);
      input.addEventListener('keyup', function(e){
        if (e.key === 'Enter' || e.keyCode === 13 || e.which === 13) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          return false;
        }
      }, true);
      input.addEventListener('input', function(){
        syncSwitcherVisibility();
        renderResults(input.value);
      });
      input.addEventListener('keydown', function(e){
        if (e.key === 'Enter' || e.keyCode === 13) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          var wasShown = (resBox.style.display === 'block');
          var matches = renderResults(input.value);
          if (wasShown && matches.length === 1) {
            window.location.href = matches[0].url;
          }
        } else if (e.key === 'Escape') {
          resBox.style.display = 'none';
          var closeBtn = searchBox.querySelector('.close-search');
          if (closeBtn) closeBtn.click();
          setTimeout(syncSwitcherVisibility, 100);
        }
      }, true);
    }
  }

  function enhanceSitefinityForms(){
    var fc = document.querySelector('[data-sf-role="form-container"]');
    if (!fc || fc.getAttribute('data-medar-enhanced')) return;
    fc.setAttribute('data-medar-enhanced', '1');
    fc.id = 'medar-basvuru-formu';
    var head = document.createElement('div');
    head.className = 'mdr-form-head';
    head.innerHTML =
      '<div class="medar-tr">' +
        '<span class="mdr-kicker mdr-kicker--amber">ÇEVRİMİÇİ BAŞVURU • İTÜ MEDAR</span>' +
        '<h2>Proje ve Araştırmacı Başvuru Formu</h2>' +
        '<p>Araştırma projelerimize veya açık lisansüstü/post-doc pozisyonlarımıza doğrudan çevrimiçi başvurabilirsiniz. Başvurunuz İTÜ MEDAR yönetim portalına kaydedilerek değerlendirilir.</p>' +
      '</div>' +
      '<div class="medar-en" style="display:none;">' +
        '<span class="mdr-kicker mdr-kicker--amber">ONLINE APPLICATION • ITU MEDAR</span>' +
        '<h2>Project &amp; Researcher Application Form</h2>' +
        '<p>Apply directly online for our research projects, graduate/postdoctoral positions, or collaborations. Submissions are logged directly in the ITU MEDAR management portal for review.</p>' +
      '</div>';
    fc.insertBefore(head, fc.firstChild);
    applyLang(getLang());
  }

  function initHomeHeroSlider(){
    var oldSlider = document.querySelector('.slider.owl-carousel, .slider');
    if (!oldSlider || document.getElementById('medar-hero-slider')) return;
    var pathName = (window.location.pathname || '/').toLowerCase();
    if (pathName !== '/' && pathName.indexOf('/anasayfa') === -1) return;

    var SLIDES = [
      {
        img: '/images/librariesprovider191/default-album/itu-giris-slider.jpg',
        dark: false,
        badgeTr: 'İSTANBUL TEKNİK ÜNİVERSİTESİ • UYG-AR MERKEZİ',
        badgeEn: 'ISTANBUL TECHNICAL UNIVERSITY • RESEARCH CENTER',
        titleTr: 'Tıbbi Cihazlar Uygulama ve Araştırma Merkezi (MEDAR)',
        titleEn: 'Medical Devices Application and Research Center (MEDAR)',
        descTr: 'Manyetik Parçacık Görüntüleme (MPI), yüksek duyarlıklı biyosensörler, yapay zekâ destekli medikal sinyal işleme ve fonksiyonel biyomalzemelerde disiplinlerarası Ar-Ge.',
        descEn: 'Interdisciplinary R&D in Magnetic Particle Imaging (MPI), high-sensitivity biosensors, AI-powered medical signal processing, and functional biomaterials.',
        chipsTr: ['Medikal Cihaz & MPI', 'Biyosensörler', 'Yapay Zekâ', '30903 Yönetmelik'],
        chipsEn: ['Medical Devices & MPI', 'Biosensors', 'AI & Signal Processing', 'Est. 2019'],
        ctaTr: 'Araştırma Alanlarını İncele →',
        ctaEn: 'Explore Research Areas →',
        ctaUrl: '/arastirma-ve-altyapi/calisma-alanlari',
        secTr: 'Merkez Hakkında',
        secEn: 'About Center',
        secUrl: '/hakkimizda/misyon-ve-vizyon',
        tabTr: '01 · İTÜ MEDAR',
        tabEn: '01 · ITU MEDAR'
      },
      {
        img: '/images/librariesprovider191/default-album/medar-slide-researchers.jpg',
        dark: true,
        badgeTr: 'AÇIK ÇAĞRI • TÜBİTAK 1001 & HORIZON EUROPE',
        badgeEn: 'OPEN CALL • TÜBİTAK 1001 & HORIZON EUROPE',
        titleTr: 'Doktora (Ph.D.) ve Post-Doc Araştırmacı Başvuruları Başladı',
        titleEn: 'Call for Ph.D. & Postdoctoral Researchers Now Open',
        descTr: 'MPI tarayıcı donanımı, nanoplasmonik ve elektrokimyasal biyosensörler ile teranostik biyomalzeme projelerimizde görev alacak yüksek motivasyonlu araştırmacılar arıyoruz.',
        descEn: 'Join our interdisciplinary projects on MPI scanner hardware, nanoplasmonic & electrochemical biosensors, and theranostic biomaterials.',
        chipsTr: ['Doktora (Ph.D.)', 'Doktora Sonrası (Post-Doc)', 'MSCA & TÜBİTAK Bursları', 'Çevrimiçi Başvuru'],
        chipsEn: ['Ph.D. Positions', 'Post-Doc Fellowships', 'MSCA & TÜBİTAK Grants', 'Online Application'],
        ctaTr: 'Başvuru İçin Tıklayınız →',
        ctaEn: 'Click Here to Apply →',
        ctaUrl: '/ekibimiz#medar-basvuru-formu',
        secTr: 'Açık Pozisyonlar & Ekip',
        secEn: 'Open Positions & Team',
        secUrl: '/ekibimiz',
        tabTr: '02 · Araştırmacı Çağrısı',
        tabEn: '02 · Researcher Call'
      },
      {
        img: '/images/librariesprovider191/default-album/medar-slide-mpi.jpg',
        dark: true,
        badgeTr: 'AR-GE PROJELERİ VE ALTYAPI',
        badgeEn: 'R&D PROJECTS & INFRASTRUCTURE',
        titleTr: 'Özgün MPI Relaxometre, Biyosensör ve Laboratuvar Altyapımız',
        titleEn: 'Original MPI Relaxometer, Biosensor & Laboratory Infrastructure',
        descTr: 'TÜBİTAK 1001/1002, İTÜ BAP ve uluslararası iş birlikleriyle geliştirilen özgün tıbbi görüntüleme donanımları, karakterizasyon testleri ve danışmanlık hizmetleri.',
        descEn: 'Original medical imaging hardware, nanoparticle characterization, and industry consultancy supported by TÜBİTAK, ITU BAP, and international grants.',
        chipsTr: ['TÜBİTAK 1001 & 1002', 'İTÜ BAP', 'Cihaz Envanteri', 'Test & Danışmanlık'],
        chipsEn: ['TÜBİTAK 1001 & 1002', 'ITU BAP', 'Equipment Inventory', 'Testing & Consultancy'],
        ctaTr: 'Projeleri İncelemek İçin Tıklayınız →',
        ctaEn: 'Explore Ongoing Projects →',
        ctaUrl: '/projeler/devam-eden-projeler',
        secTr: 'Laboratuvarlar & Cihazlar',
        secEn: 'Labs & Equipment',
        secUrl: '/arastirma-ve-altyapi/laboratuvarlar',
        tabTr: '03 · Projeler & Altyapı',
        tabEn: '03 · Projects & Labs'
      },
      {
        img: '/images/librariesprovider191/default-album/medar-slide-publications.jpg',
        dark: true,
        badgeTr: 'BİLİMSEL YAYINLAR VE ÇIKTILAR',
        badgeEn: 'SCIENTIFIC PUBLICATIONS & OUTPUTS',
        titleTr: 'İTÜ MEDAR Seçilmiş SCI / SCI-E Yayınları ve Bilimsel Çıktıları',
        titleEn: 'ITU MEDAR Selected Peer-Reviewed SCI / SCI-E Publications',
        descTr: 'ACS Omega, IEEE Access, Carbon, FlatChem ve Journal of Magnetism and Magnetic Materials gibi uluslararası hakemli dergilerde yayımlanan güncel merkez çalışmaları.',
        descEn: 'Recent center publications in international peer-reviewed journals including ACS Omega, IEEE Access, Carbon, FlatChem, and JMMM.',
        chipsTr: ['SCI / SCI-E Makaleler', 'MPI & Görüntüleme', 'Biyosensörler', '2B Nanomalzemeler'],
        chipsEn: ['SCI / SCI-E Journals', 'MPI & Imaging', 'Biosensors', '2D Nanomaterials'],
        ctaTr: 'Yayınları İncelemek İçin Tıklayınız →',
        ctaEn: 'View Publications →',
        ctaUrl: '/yayinlar/makaleler',
        secTr: 'Raporlar & Çıktılar',
        secEn: 'Reports & Outputs',
        secUrl: '/yayinlar/kitaplar-raporlar',
        tabTr: '04 · Bilimsel Yayınlar',
        tabEn: '04 · Publications'
      }
    ];

    var root = document.createElement('section');
    root.id = 'medar-hero-slider';
    root.setAttribute('aria-label', 'İTÜ MEDAR Öne Çıkan Duyurular ve Projeler');

    var slidesHtml = '<div class="mhs-slides">';
    var tabsHtml = '';
    SLIDES.forEach(function(s, i){
      var chipsTrHtml = s.chipsTr.map(function(c){ return '<span class="mhs-chip">' + c + '</span>'; }).join('');
      var chipsEnHtml = s.chipsEn.map(function(c){ return '<span class="mhs-chip">' + c + '</span>'; }).join('');
      slidesHtml +=
        '<div class="mhs-slide' + (s.dark ? ' mhs-slide--dark' : '') + (i === 0 ? ' is-active' : '') + '" data-slide="' + i + '" style="background-image:url(' + s.img + ');">' +
          '<div class="mhs-inner">' +
            '<div class="mhs-content medar-tr">' +
              '<span class="mhs-badge"><span class="mhs-badge-dot"></span>' + s.badgeTr + '</span>' +
              '<h1 class="mhs-title">' + s.titleTr + '</h1>' +
              '<p class="mhs-desc">' + s.descTr + '</p>' +
              '<div class="mhs-chips">' + chipsTrHtml + '</div>' +
              '<div class="mhs-actions">' +
                '<a href="' + s.ctaUrl + '" class="mhs-cta">' + s.ctaTr + '</a>' +
                '<a href="' + s.secUrl + '" class="mhs-cta-sec">' + s.secTr + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="mhs-content medar-en" style="display:none;">' +
              '<span class="mhs-badge"><span class="mhs-badge-dot"></span>' + s.badgeEn + '</span>' +
              '<h1 class="mhs-title">' + s.titleEn + '</h1>' +
              '<p class="mhs-desc">' + s.descEn + '</p>' +
              '<div class="mhs-chips">' + chipsEnHtml + '</div>' +
              '<div class="mhs-actions">' +
                '<a href="' + s.ctaUrl + '" class="mhs-cta">' + s.ctaEn + '</a>' +
                '<a href="' + s.secUrl + '" class="mhs-cta-sec">' + s.secEn + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      tabsHtml +=
        '<button type="button" class="mhs-tab' + (i === 0 ? ' is-active' : '') + '" data-goto="' + i + '">' +
          '<span class="medar-tr">' + s.tabTr + '</span>' +
          '<span class="medar-en" style="display:none;">' + s.tabEn + '</span>' +
          '<span class="mhs-tab-bar"></span>' +
        '</button>';
    });
    slidesHtml += '</div>';

    root.innerHTML =
      slidesHtml +
      '<button type="button" class="mhs-arrow mhs-arrow--prev" aria-label="Önceki slayt">&#8249;</button>' +
      '<button type="button" class="mhs-arrow mhs-arrow--next" aria-label="Sonraki slayt">&#8250;</button>' +
      '<div class="mhs-nav-bar"><div class="mhs-nav-inner">' + tabsHtml + '</div></div>';

    oldSlider.style.display = 'none';
    oldSlider.parentNode.insertBefore(root, oldSlider);

    var cur = 0;
    var timer = null;
    var slideEls = root.querySelectorAll('.mhs-slide');
    var tabEls = root.querySelectorAll('.mhs-tab');

    function goTo(idx){
      cur = (idx + SLIDES.length) % SLIDES.length;
      for (var k = 0; k < slideEls.length; k++) {
        slideEls[k].classList.toggle('is-active', k === cur);
        tabEls[k].classList.remove('is-active');
        void tabEls[k].offsetWidth;
        if (k === cur) tabEls[k].classList.add('is-active');
      }
    }

    function startTimer(){
      stopTimer();
      timer = setInterval(function(){ goTo(cur + 1); }, 6000);
    }
    function stopTimer(){
      if (timer) { clearInterval(timer); timer = null; }
    }

    root.querySelector('.mhs-arrow--prev').addEventListener('click', function(){ goTo(cur - 1); startTimer(); });
    root.querySelector('.mhs-arrow--next').addEventListener('click', function(){ goTo(cur + 1); startTimer(); });
    Array.prototype.forEach.call(tabEls, function(t){
      t.addEventListener('click', function(){
        goTo(parseInt(t.getAttribute('data-goto'), 10) || 0);
        startTimer();
      });
    });

    root.addEventListener('mouseenter', function(){ root.classList.add('is-paused'); stopTimer(); });
    root.addEventListener('mouseleave', function(){ root.classList.remove('is-paused'); startTimer(); });

    var touchX = null;
    root.addEventListener('touchstart', function(ev){ if (ev.touches && ev.touches[0]) touchX = ev.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', function(ev){
      if (touchX === null || !ev.changedTouches || !ev.changedTouches[0]) return;
      var dx = ev.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 45) { goTo(dx < 0 ? cur + 1 : cur - 1); startTimer(); }
    }, { passive: true });

    applyLang(getLang());
    startTimer();
  }

  window.setMedarLang = applyLang;
  function init(){ injectDesignSystem(); injectToggle(); initHomeHeroSlider(); enhanceSitefinityForms(); applyLang(getLang()); bindMailLinks(); bindPubFilters(); bindSiteSearch(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();`;

module.exports = { I18N_CODE, MEDAR_CSS };
