import React, { useState, useEffect, useMemo } from 'react';
import {
  Bell,
  Newspaper,
  Calendar,
  FolderKanban,
  Users,
  LogOut,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Search,
  Filter,
  UploadCloud,
  CheckCircle2,
  Clock,
  Sparkles,
  Download,
  AlertCircle,
  X,
  ChevronRight,
  Layers,
  Briefcase,
  GraduationCap,
  MapPin,
  Link as LinkIcon,
  Globe,
  Tag,
  DollarSign,
  UserCheck,
  FileCheck,
  FileText,
  RefreshCw,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import ArticlesSection from '../components/ArticlesSection.jsx';

const API_BASE = typeof window !== 'undefined' && window.location.port === '5173' ? 'http://localhost:5000/api' : '/api';
const ASSET_BASE = typeof window !== 'undefined' && window.location.port === '5173' ? 'http://localhost:5000' : '';

export default function AdminPage() {
  // ==========================================
  // 1. STATE & AUTH
  // ==========================================
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = sessionStorage.getItem('medar_admin_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active Tab: 'posts' | 'projects' | 'applications'
  const [activeTab, setActiveTab] = useState('posts');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Global Toast Alert
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Stats
  const [stats, setStats] = useState({
    total_posts: 0,
    total_projects: 0,
    active_projects: 0,
    completed_projects: 0,
    total_applications: 0
  });

  // ==========================================
  // 2. POSTS STATE (Haber, Duyuru, Etkinlik)
  // ==========================================
  const [posts, setPosts] = useState([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [postsTypeFilter, setPostsTypeFilter] = useState('all');
  const [postsSearch, setPostsSearch] = useState('');
  const [isPostFormOpen, setIsPostFormOpen] = useState(false);

  const [postFormData, setPostFormData] = useState({
    type: 'announcement',
    title: '',
    publish_date: new Date().toISOString().split('T')[0],
    event_date: '',
    location: '',
    external_link: '',
    content: ''
  });
  const [postMediaFile, setPostMediaFile] = useState(null);
  const [postMediaPreview, setPostMediaPreview] = useState(null);

  // ==========================================
  // 3. PROJECTS STATE (İki Dilli Projeler)
  // ==========================================
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [projectsStatusFilter, setProjectsStatusFilter] = useState('all');
  const [projectsSearch, setProjectsSearch] = useState('');
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState(null);

  const [projectFormData, setProjectFormData] = useState({
    code: '',
    title_tr: '',
    title_en: '',
    description_tr: '',
    description_en: '',
    tags_tr: '',
    tags_en: '',
    coordinator: 'Prof. Dr. Nurcan DOĞAN',
    budget: '',
    start_date: '',
    end_date: '',
    web_link: '',
    status: 'active'
  });
  const [projectMediaFile, setProjectMediaFile] = useState(null);
  const [projectMediaPreview, setProjectMediaPreview] = useState(null);

  // ==========================================
  // 4. APPLICATIONS STATE (Aday Başvuruları & CV)
  // ==========================================
  const [applications, setApplications] = useState([]);
  const [applicationsLoading, setApplicationsLoading] = useState(false);
  const [applicationProjectFilter, setApplicationProjectFilter] = useState('all');
  const [applicationSearch, setApplicationSearch] = useState('');

  // ==========================================
  // 4B. TEAM MEMBERS STATE (Yönetim ve Ekip)
  // ==========================================
  const [teamMembers, setTeamMembers] = useState([]);
  const [teamLoading, setTeamLoading] = useState(false);
  const [isTeamFormOpen, setIsTeamFormOpen] = useState(false);
  const [editingTeamId, setEditingTeamId] = useState(null);
  const [teamFormData, setTeamFormData] = useState({
    name: '',
    role_tr: '',
    role_en: '',
    category: 'leadership',
    department_tr: '',
    department_en: '',
    bio_tr: '',
    bio_en: '',
    research_tags_tr: '',
    research_tags_en: '',
    email: '',
    akademi_url: '',
    scholar_url: '',
    scholar_user_id: '',
    photo_url: '',
    display_order: 10
  });
  const [teamPhotoFile, setTeamPhotoFile] = useState(null);
  const [teamPhotoPreview, setTeamPhotoPreview] = useState(null);

  // ==========================================
  // 5. FETCH DATA FUNCTIONS
  // ==========================================
  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_BASE}/stats`);
      const data = await res.json();
      if (data.success && data.stats) {
        setStats(data.stats);
      }
    } catch (e) {
      console.error('Stats error:', e);
    }
  };

  const fetchPosts = async () => {
    setPostsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/posts`);
      const data = await res.json();
      if (data.success) {
        setPosts(data.posts || []);
      }
    } catch (e) {
      console.error('Fetch posts error:', e);
    } finally {
      setPostsLoading(false);
    }
  };

  const fetchProjects = async () => {
    setProjectsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/projects`);
      const data = await res.json();
      if (data.success) {
        setProjects(data.projects || []);
      }
    } catch (e) {
      console.error('Fetch projects error:', e);
    } finally {
      setProjectsLoading(false);
    }
  };

  const authHeaders = (extra = {}) => {
    const token = sessionStorage.getItem('medar_admin_token') || '';
    return token ? { Authorization: `Bearer ${token}`, ...extra } : { ...extra };
  };

  const fetchApplications = async () => {
    setApplicationsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/applications`, { headers: authHeaders() });
      const data = await res.json();
      if (data.success) {
        setApplications(data.applications || []);
      }
    } catch (e) {
      console.error('Fetch applications error:', e);
    } finally {
      setApplicationsLoading(false);
    }
  };

  const fetchTeamMembers = async () => {
    setTeamLoading(true);
    try {
      const res = await fetch(`${API_BASE}/team`);
      const data = await res.json();
      if (data.success) {
        setTeamMembers(data.members || []);
      }
    } catch (e) {
      console.error('Fetch team error:', e);
    } finally {
      setTeamLoading(false);
    }
  };

  const resetTeamForm = () => {
    setEditingTeamId(null);
    setTeamPhotoFile(null);
    setTeamPhotoPreview(null);
    setTeamFormData({
      name: '',
      role_tr: '',
      role_en: '',
      category: 'leadership',
      department_tr: '',
      department_en: '',
      bio_tr: '',
      bio_en: '',
      research_tags_tr: '',
      research_tags_en: '',
      email: '',
      akademi_url: '',
      scholar_url: '',
      scholar_user_id: '',
      photo_url: '',
      display_order: teamMembers.length + 1
    });
  };

  const handleEditTeamMember = (member) => {
    setEditingTeamId(member.id);
    setTeamFormData({
      name: member.name || '',
      role_tr: member.role_tr || '',
      role_en: member.role_en || '',
      category: member.category || 'leadership',
      department_tr: member.department_tr || '',
      department_en: member.department_en || '',
      bio_tr: member.bio_tr || '',
      bio_en: member.bio_en || '',
      research_tags_tr: member.research_tags_tr || '',
      research_tags_en: member.research_tags_en || '',
      email: member.email || '',
      akademi_url: member.akademi_url || '',
      scholar_url: member.scholar_url || '',
      scholar_user_id: member.scholar_user_id || '',
      photo_url: member.photo_url || '',
      display_order: member.display_order || 10
    });
    setTeamPhotoFile(null);
    setTeamPhotoPreview(member.photo_url ? `${ASSET_BASE}${member.photo_url}` : null);
    setIsTeamFormOpen(true);
  };

  const handleTeamSubmit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      Object.entries(teamFormData).forEach(([k, v]) => fd.append(k, v ?? ''));
      if (teamPhotoFile) fd.append('photo', teamPhotoFile);

      const url = editingTeamId ? `${API_BASE}/team/${editingTeamId}` : `${API_BASE}/team`;
      const method = editingTeamId ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: authHeaders(), body: fd });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(data.message || 'Ekip üyesi kaydedildi.');
        setIsTeamFormOpen(false);
        resetTeamForm();
        fetchTeamMembers();
        fetchStats();
      } else {
        showToast(data.error || 'Kayıt başarısız.', 'error');
      }
    } catch (err) {
      showToast('Sunucu hatası: ' + err.message, 'error');
    }
  };

  const handleDeleteTeamMember = async (id, name) => {
    if (!window.confirm(`"${name}" kaydını silmek istediğinize emin misiniz?`)) return;
    try {
      const res = await fetch(`${API_BASE}/team/${id}`, { method: 'DELETE', headers: authHeaders() });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Üye silindi.');
        fetchTeamMembers();
        fetchStats();
      } else {
        showToast(data.error || 'Silme hatası.', 'error');
      }
    } catch (err) {
      showToast('Sunucu hatası: ' + err.message, 'error');
    }
  };

  const refreshAllData = () => {
    fetchStats();
    fetchPosts();
    fetchProjects();
    fetchApplications();
    fetchTeamMembers();
  };

  useEffect(() => {
    if (currentUser) {
      refreshAllData();
    }
  }, [currentUser]);

  // ==========================================
  // 6. AUTH HANDLERS
  // ==========================================
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        sessionStorage.setItem('medar_admin_user', JSON.stringify(data.user));
        if (data.token) sessionStorage.setItem('medar_admin_token', data.token);
        setCurrentUser(data.user);
        showToast(`Hoş geldiniz, ${data.user.name}`);
      } else {
        setLoginError(data.message || 'Giriş yapılamadı. Bilgilerinizi kontrol ediniz.');
      }
    } catch (err) {
      setLoginError('Sunucuya bağlanılamadı. Backend servisinin açık olduğunu kontrol ediniz.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('medar_admin_user');
    sessionStorage.removeItem('medar_admin_token');
    setCurrentUser(null);
    showToast('Oturum kapatıldı.', 'info');
  };

  // ==========================================
  // 7. POST HANDLERS
  // ==========================================
  const handlePostMediaChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPostMediaFile(file);
      setPostMediaPreview(URL.createObjectURL(file));
    }
  };

  const removePostMedia = () => {
    setPostMediaFile(null);
    setPostMediaPreview(null);
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(postFormData).forEach((key) => {
        formData.append(key, postFormData[key]);
      });
      if (postMediaFile) {
        formData.append('media', postMediaFile);
      }

      const res = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        headers: authHeaders(),
        body: formData
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast('Yeni paylaşım başarıyla yayınlandı!');
        setIsPostFormOpen(false);
        setPostFormData({
          type: 'announcement',
          title: '',
          publish_date: new Date().toISOString().split('T')[0],
          event_date: '',
          location: '',
          external_link: '',
          content: ''
        });
        removePostMedia();
        fetchPosts();
        fetchStats();
      } else {
        showToast(data.error || 'Paylaşım eklenemedi.', 'error');
      }
    } catch (err) {
      showToast('Sunucu hatası oluştu.', 'error');
    }
  };

  const handleDeletePost = async (id, title) => {
    if (!window.confirm(`"${title}" başlıklı paylaşımı silmek istediğinize emin misiniz?`)) return;

    try {
      const res = await fetch(`${API_BASE}/posts/${id}`, { method: 'DELETE', headers: authHeaders() });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Paylaşım başarıyla silindi.');
        setPosts((prev) => prev.filter((p) => p.id !== id));
        fetchStats();
      } else {
        showToast(data.error || 'Silme işlemi başarısız.', 'error');
      }
    } catch (err) {
      showToast('Bağlantı hatası.', 'error');
    }
  };

  // ==========================================
  // 8. PROJECT HANDLERS
  // ==========================================
  const handleProjectMediaChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProjectMediaFile(file);
      setProjectMediaPreview(URL.createObjectURL(file));
    }
  };

  const removeProjectMedia = () => {
    setProjectMediaFile(null);
    setProjectMediaPreview(null);
  };

  const openNewProjectModal = () => {
    setEditingProjectId(null);
    setProjectFormData({
      code: '',
      title_tr: '',
      title_en: '',
      description_tr: '',
      description_en: '',
      tags_tr: '',
      tags_en: '',
      coordinator: 'Prof. Dr. Nurcan DOĞAN',
      budget: '',
      start_date: '',
      end_date: '',
      web_link: '',
      status: 'active'
    });
    removeProjectMedia();
    setIsProjectFormOpen(true);
  };

  const openEditProjectModal = (project) => {
    setEditingProjectId(project.id);
    setProjectFormData({
      code: project.code,
      title_tr: project.title_tr,
      title_en: project.title_en,
      description_tr: project.description_tr || '',
      description_en: project.description_en || '',
      tags_tr: project.tags_tr || '',
      tags_en: project.tags_en || '',
      coordinator: project.coordinator || 'Prof. Dr. Nurcan DOĞAN',
      budget: project.budget || '',
      start_date: project.start_date || '',
      end_date: project.end_date || '',
      web_link: project.web_link || '',
      status: project.status || 'active'
    });
    setProjectMediaPreview(project.media_url ? `http://localhost:5000${project.media_url}` : null);
    setIsProjectFormOpen(true);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(projectFormData).forEach((key) => {
        formData.append(key, projectFormData[key]);
      });
      if (projectMediaFile) {
        formData.append('media', projectMediaFile);
      }

      const url = editingProjectId ? `${API_BASE}/projects/${editingProjectId}` : `${API_BASE}/projects`;
      const method = editingProjectId ? 'PUT' : 'POST';

      const res = await fetch(url, { method, headers: authHeaders(), body: formData });
      const data = await res.json();

      if (res.ok && data.success) {
        showToast(editingProjectId ? 'Proje başarıyla güncellendi!' : 'Yeni proje başarıyla eklendi!');
        setIsProjectFormOpen(false);
        fetchProjects();
        fetchStats();
      } else {
        showToast(data.error || 'İşlem gerçekleştirilemedi.', 'error');
      }
    } catch (err) {
      showToast('Sunucu hatası.', 'error');
    }
  };

  const handleToggleProjectStatus = async (project) => {
    const newStatus = project.status === 'active' ? 'completed' : 'active';
    try {
      const res = await fetch(`${API_BASE}/projects/${project.id}`, {
        method: 'PUT',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`Proje durumu "${newStatus === 'active' ? 'Devam Ediyor' : 'Tamamlandı'}" olarak güncellendi.`);
        setProjects((prev) =>
          prev.map((p) => (p.id === project.id ? { ...p, status: newStatus } : p))
        );
        fetchStats();
      }
    } catch (e) {
      showToast('Durum güncellenirken hata oluştu.', 'error');
    }
  };

  const handleDeleteProject = async (id, title) => {
    if (!window.confirm(`"${title}" projesini silmek istediğinize emin misiniz?`)) return;

    try {
      const res = await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE', headers: authHeaders() });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Proje başarıyla silindi.');
        setProjects((prev) => prev.filter((p) => p.id !== id));
        fetchStats();
      } else {
        showToast(data.error || 'Silme işlemi başarısız.', 'error');
      }
    } catch (err) {
      showToast('Bağlantı hatası.', 'error');
    }
  };

  // ==========================================
  // 9. APPLICATION HANDLERS
  // ==========================================
  const handleDeleteApplication = async (id, applicantName) => {
    if (!window.confirm(`${applicantName} adlı adayın başvuru kaydını silmek istediğinize emin misiniz?`)) return;

    try {
      const res = await fetch(`${API_BASE}/applications/${id}`, { method: 'DELETE', headers: authHeaders() });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Başvuru kaydı silindi.');
        setApplications((prev) => prev.filter((a) => a.id !== id));
        fetchStats();
      } else {
        showToast(data.error || 'Silinemedi.', 'error');
      }
    } catch (err) {
      showToast('Bağlantı hatası.', 'error');
    }
  };

  // Jump to applications filtered by project
  const handleViewProjectApplications = (projectId) => {
    setApplicationProjectFilter(projectId.toString());
    setActiveTab('applications');
  };

  // ==========================================
  // 10. FILTERED LISTS
  // ==========================================
  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchesType = postsTypeFilter === 'all' || p.type === postsTypeFilter;
      const q = postsSearch.toLowerCase();
      const matchesSearch =
        !postsSearch ||
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        (p.location && p.location.toLowerCase().includes(q));
      return matchesType && matchesSearch;
    });
  }, [posts, postsTypeFilter, postsSearch]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesStatus = projectsStatusFilter === 'all' || p.status === projectsStatusFilter;
      const q = projectsSearch.toLowerCase();
      const matchesSearch =
        !projectsSearch ||
        p.code.toLowerCase().includes(q) ||
        p.title_tr.toLowerCase().includes(q) ||
        p.title_en.toLowerCase().includes(q) ||
        (p.tags_tr && p.tags_tr.toLowerCase().includes(q)) ||
        (p.coordinator && p.coordinator.toLowerCase().includes(q));
      return matchesStatus && matchesSearch;
    });
  }, [projects, projectsStatusFilter, projectsSearch]);

  const filteredApplications = useMemo(() => {
    return applications.filter((a) => {
      const matchesProject =
        applicationProjectFilter === 'all' ||
        (a.project_id && a.project_id.toString() === applicationProjectFilter.toString());
      const q = applicationSearch.toLowerCase();
      const matchesSearch =
        !applicationSearch ||
        `${a.applicant_name} ${a.applicant_surname}`.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.university.toLowerCase().includes(q) ||
        a.department.toLowerCase().includes(q);
      return matchesProject && matchesSearch;
    });
  }, [applications, applicationProjectFilter, applicationSearch]);

  // ==========================================
  // 11. LOGIN SCREEN (RENDERED WHEN LOGGED OUT)
  // ==========================================
  if (!currentUser) {
    return (
      <div className="login-wrapper" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', position: 'relative' }}>
        <div className="bg-blobs">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>

        <div className="glass-panel-elevated" style={{ width: '100%', maxWidth: '440px', padding: '40px 32px', position: 'relative', zIndex: 1, border: '1px solid rgba(255, 255, 255, 0.15)' }}>
          {/* Logo & Header */}
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '16px', background: 'linear-gradient(135deg, #0072bc 0%, #001938 100%)', boxShadow: '0 8px 24px rgba(0, 114, 188, 0.4)', marginBottom: '16px' }}>
              <Layers size={32} color="#fbbf24" />
            </div>
            <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.5px', marginBottom: '6px' }}>
              MEDAR Yönetici Paneli
            </h1>
            <p style={{ fontSize: '13px', color: '#94a3b8' }}>
              İleri Tıbbi Cihaz Teknolojileri Araştırma Grubu
            </p>
          </div>

          {/* Error Notification */}
          {loginError && (
            <div style={{ background: 'rgba(244, 63, 94, 0.15)', border: '1px solid rgba(244, 63, 94, 0.3)', borderRadius: '10px', padding: '12px 14px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: '#fca5a5', fontSize: '13px' }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{loginError}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#cbd5e1', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Kullanıcı Adı veya E-posta
              </label>
              <input
                type="text"
                required
                className="glass-input"
                placeholder="Örn: nurcandogan@itu.edu.tr veya admin"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#cbd5e1', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Şifre
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="glass-input"
                  style={{ paddingRight: '45px' }}
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
                  title={showPassword ? 'Şifreyi Gizle' : 'Şifreyi Göster'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(135deg, #0072bc 0%, #0369a1 100%)',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '15px',
                cursor: isLoggingIn ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 8px 20px rgba(0, 114, 188, 0.35)',
                transition: 'all 0.2s ease'
              }}
            >
              {isLoggingIn ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>Doğrulanıyor...</span>
                </>
              ) : (
                <>
                  <Sparkles size={18} color="#fbbf24" />
                  <span>Yönetim Paneline Giriş Yap</span>
                </>
              )}
            </button>
          </form>

          {/* Demo Bilgisi */}
          <div style={{ marginTop: '24px', paddingTop: '18px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '11px', color: '#64748b', lineHeight: '1.6' }}>
              🔑 <strong>Yerel Test Girişi:</strong><br />
              Kullanıcı: <code style={{ color: '#fbbf24' }}>admin</code> &bull; Şifre: <code style={{ color: '#fbbf24' }}>admin123</code><br />
              <span style={{ color: '#94a3b8' }}>(Canlı ortam hesapları <code>.env</code> üzerinden tanımlanır)</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // 12. MAIN ADMIN DASHBOARD LAYOUT
  // ==========================================
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Background Animated Blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Global Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 9999,
            padding: '14px 20px',
            borderRadius: '12px',
            background: toast.type === 'error' ? 'rgba(239, 68, 68, 0.95)' : toast.type === 'info' ? 'rgba(14, 165, 233, 0.95)' : 'rgba(16, 185, 129, 0.95)',
            backdropFilter: 'blur(10px)',
            color: '#ffffff',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '14px',
            fontWeight: '600'
          }}
        >
          {toast.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* TOPBAR */}
      <header
        style={{
          height: '70px',
          background: 'rgba(10, 25, 47, 0.75)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #0072bc 0%, #001938 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,114,188,0.3)' }}>
            <Layers size={22} color="#fbbf24" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '18px', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.3px' }}>MEDAR</span>
              <span style={{ background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', color: '#fbbf24', fontSize: '11px', fontWeight: '700', padding: '2px 8px', borderRadius: '12px' }}>
                ADMIN
              </span>
            </div>
            <span style={{ fontSize: '12px', color: '#94a3b8' }}>İTÜ Tıbbi Cihaz Teknolojileri Araştırma Grubu</span>
          </div>
        </div>

        {/* User Info & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 14px', borderRadius: '30px', background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '13px', color: '#ffffff' }}>
              {currentUser.name ? currentUser.name.charAt(0) : 'A'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '13px', fontWeight: '700', color: '#ffffff' }}>{currentUser.name}</span>
              <span style={{ fontSize: '11px', color: '#38bdf8' }}>{currentUser.role}</span>
            </div>
          </div>

          <a
            href="https://medar-mozaik12b-test.itu.edu.tr/"
            target="_blank"
            rel="noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#cbd5e1', textDecoration: 'none', padding: '8px 14px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', transition: 'all 0.2s' }}
          >
            <ExternalLink size={15} />
            <span style={{ display: 'none', sm: 'inline' }}>Canlı Site</span>
          </a>

          <button
            onClick={handleLogout}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600', color: '#fca5a5', background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.25)', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' }}
            title="Oturumu Kapat"
          >
            <LogOut size={16} />
            <span>Çıkış Yap</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER: SIDEBAR + CONTENT */}
      <div style={{ display: 'flex', flex: 1, position: 'relative', zIndex: 1 }}>
        {/* SIDEBAR */}
        <aside
          style={{
            width: '260px',
            background: 'rgba(10, 25, 47, 0.55)',
            backdropFilter: 'blur(16px)',
            borderRight: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '24px 16px',
            flexShrink: 0
          }}
        >
          {/* Navigation Links */}
          <div>
            <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.8px', paddingLeft: '12px', marginBottom: '12px' }}>
              Yönetim Modülleri
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {/* TAB 1: POSTS */}
              <button
                onClick={() => setActiveTab('posts')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: 'none',
                  background: activeTab === 'posts' ? 'linear-gradient(135deg, rgba(0, 114, 188, 0.3) 0%, rgba(3, 43, 94, 0.4) 100%)' : 'transparent',
                  color: activeTab === 'posts' ? '#38bdf8' : '#cbd5e1',
                  borderLeft: activeTab === 'posts' ? '4px solid #0072bc' : '4px solid transparent',
                  cursor: 'pointer',
                  fontWeight: activeTab === 'posts' ? '700' : '500',
                  fontSize: '14px',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Bell size={18} color={activeTab === 'posts' ? '#38bdf8' : '#94a3b8'} />
                  <span>Haber &amp; Duyurular</span>
                </div>
                <span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: '10px', color: '#cbd5e1' }}>
                  {stats.total_posts || posts.length}
                </span>
              </button>

              {/* TAB 2: PROJECTS */}
              <button
                onClick={() => setActiveTab('projects')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: 'none',
                  background: activeTab === 'projects' ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.25) 0%, rgba(3, 43, 94, 0.4) 100%)' : 'transparent',
                  color: activeTab === 'projects' ? '#fbbf24' : '#cbd5e1',
                  borderLeft: activeTab === 'projects' ? '4px solid #f59e0b' : '4px solid transparent',
                  cursor: 'pointer',
                  fontWeight: activeTab === 'projects' ? '700' : '500',
                  fontSize: '14px',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FolderKanban size={18} color={activeTab === 'projects' ? '#fbbf24' : '#94a3b8'} />
                  <span>İki Dilli Projeler</span>
                </div>
                <span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: '10px', color: '#cbd5e1' }}>
                  {stats.total_projects || projects.length}
                </span>
              </button>

              {/* TAB 3: APPLICATIONS */}
              <button
                onClick={() => setActiveTab('applications')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: 'none',
                  background: activeTab === 'applications' ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.25) 0%, rgba(3, 43, 94, 0.4) 100%)' : 'transparent',
                  color: activeTab === 'applications' ? '#34d399' : '#cbd5e1',
                  borderLeft: activeTab === 'applications' ? '4px solid #10b981' : '4px solid transparent',
                  cursor: 'pointer',
                  fontWeight: activeTab === 'applications' ? '700' : '500',
                  fontSize: '14px',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Users size={18} color={activeTab === 'applications' ? '#34d399' : '#94a3b8'} />
                  <span>Başvurular &amp; CV</span>
                </div>
                <span style={{ fontSize: '11px', background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', padding: '2px 8px', borderRadius: '10px', fontWeight: '700' }}>
                  {stats.total_applications || applications.length}
                </span>
              </button>

              {/* SEKME 4: AKADEMİK YAYINLAR & GOOGLE SCHOLAR */}
              <button
                onClick={() => setActiveTab('scholar')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: 'none',
                  background: activeTab === 'scholar' ? 'linear-gradient(135deg, rgba(56, 189, 248, 0.25) 0%, rgba(3, 43, 94, 0.4) 100%)' : 'transparent',
                  color: activeTab === 'scholar' ? '#38bdf8' : '#cbd5e1',
                  borderLeft: activeTab === 'scholar' ? '4px solid #38bdf8' : '4px solid transparent',
                  cursor: 'pointer',
                  fontWeight: activeTab === 'scholar' ? '700' : '500',
                  fontSize: '14px',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <GraduationCap size={18} color={activeTab === 'scholar' ? '#38bdf8' : '#94a3b8'} />
                  <span>Yayınlar &amp; Scholar</span>
                </div>
                <span style={{ fontSize: '11px', background: 'rgba(56, 189, 248, 0.2)', color: '#38bdf8', padding: '2px 8px', borderRadius: '10px', fontWeight: '700' }}>
                  3 Hoca
                </span>
              </button>

              {/* SEKME 5: YÖNETİM & EKİP */}
              <button
                onClick={() => setActiveTab('team')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: 'none',
                  background: activeTab === 'team' ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.25) 0%, rgba(3, 43, 94, 0.4) 100%)' : 'transparent',
                  color: activeTab === 'team' ? '#c4b5fd' : '#cbd5e1',
                  borderLeft: activeTab === 'team' ? '4px solid #8b5cf6' : '4px solid transparent',
                  cursor: 'pointer',
                  fontWeight: activeTab === 'team' ? '700' : '500',
                  fontSize: '14px',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <UserCheck size={18} color={activeTab === 'team' ? '#c4b5fd' : '#94a3b8'} />
                  <span>Yönetim &amp; Ekip</span>
                </div>
                <span style={{ fontSize: '11px', background: 'rgba(139, 92, 246, 0.2)', color: '#c4b5fd', padding: '2px 8px', borderRadius: '10px', fontWeight: '700' }}>
                  {stats.total_team || teamMembers.length}
                </span>
              </button>
            </nav>
          </div>

          {/* Sidebar Footer Stats */}
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '12px', padding: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981' }}></div>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Sistem Aktif
              </span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748b', lineHeight: '1.5' }}>
              Sunucu: Node.js / Express<br />
              Veritabanı: SQLite3 (medar.sqlite)<br />
              Depolama: /uploads/ (50MB Limit)
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN CONTENT AREA */}
        <main style={{ flex: 1, padding: '32px 36px', overflowY: 'auto' }}>
          {/* TAB 1: HABER, DUYURU & ETKİNLİK YÖNETİMİ */}
          {activeTab === 'posts' && (
            <div>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.5px' }}>
                    Haber, Duyuru &amp; Etkinlik Yönetimi
                  </h2>
                  <p style={{ fontSize: '13px', color: '#94a3b8' }}>
                    Web sitesinde yayınlanacak güncel duyuru, haber ve etkinlik içeriklerini yönetin.
                  </p>
                </div>
                <button
                  onClick={() => setIsPostFormOpen(!isPostFormOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    borderRadius: '10px',
                    border: 'none',
                    background: isPostFormOpen ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #0072bc 0%, #0369a1 100%)',
                    color: '#ffffff',
                    fontWeight: '700',
                    fontSize: '14px',
                    cursor: 'pointer',
                    boxShadow: isPostFormOpen ? 'none' : '0 6px 16px rgba(0, 114, 188, 0.35)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {isPostFormOpen ? <X size={18} /> : <Plus size={18} />}
                  <span>{isPostFormOpen ? 'Formu Kapat' : 'Yeni Paylaşım Oluştur'}</span>
                </button>
              </div>

              {/* POST FORM (COLLAPSIBLE GLASS CARD) */}
              {isPostFormOpen && (
                <div className="glass-panel-elevated" style={{ padding: '28px', marginBottom: '32px', borderLeft: '6px solid #0072bc' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <Sparkles size={20} color="#fbbf24" />
                    <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#ffffff' }}>Yeni Paylaşım Formu</h3>
                  </div>

                  <form onSubmit={handleCreatePost}>
                    {/* Tür Seçimi (Type Pills) */}
                    <div style={{ marginBottom: '20px' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '8px', textTransform: 'uppercase' }}>
                        Paylaşım Türü *
                      </label>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          onClick={() => setPostFormData({ ...postFormData, type: 'announcement' })}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 18px',
                            borderRadius: '8px',
                            border: postFormData.type === 'announcement' ? '2px solid #f59e0b' : '1px solid rgba(255,255,255,0.1)',
                            background: postFormData.type === 'announcement' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255,255,255,0.03)',
                            color: postFormData.type === 'announcement' ? '#fbbf24' : '#94a3b8',
                            fontWeight: '700',
                            cursor: 'pointer'
                          }}
                        >
                          <Bell size={16} />
                          <span>Duyuru (Announcement)</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPostFormData({ ...postFormData, type: 'news' })}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 18px',
                            borderRadius: '8px',
                            border: postFormData.type === 'news' ? '2px solid #0072bc' : '1px solid rgba(255,255,255,0.1)',
                            background: postFormData.type === 'news' ? 'rgba(0, 114, 188, 0.25)' : 'rgba(255,255,255,0.03)',
                            color: postFormData.type === 'news' ? '#38bdf8' : '#94a3b8',
                            fontWeight: '700',
                            cursor: 'pointer'
                          }}
                        >
                          <Newspaper size={16} />
                          <span>Haber (News)</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPostFormData({ ...postFormData, type: 'event' })}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 18px',
                            borderRadius: '8px',
                            border: postFormData.type === 'event' ? '2px solid #8b5cf6' : '1px solid rgba(255,255,255,0.1)',
                            background: postFormData.type === 'event' ? 'rgba(139, 92, 246, 0.25)' : 'rgba(255,255,255,0.03)',
                            color: postFormData.type === 'event' ? '#c084fc' : '#94a3b8',
                            fontWeight: '700',
                            cursor: 'pointer'
                          }}
                        >
                          <Calendar size={16} />
                          <span>Etkinlik (Event)</span>
                        </button>
                      </div>
                    </div>

                    {/* Başlık */}
                    <div style={{ marginBottom: '18px' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                        Başlık *
                      </label>
                      <input
                        type="text"
                        required
                        className="glass-input"
                        placeholder="Örn: TÜBİTAK 1001 Projesi Kapsamında Lisansüstü Bursiyer Çağrısı"
                        value={postFormData.title}
                        onChange={(e) => setPostFormData({ ...postFormData, title: e.target.value })}
                      />
                    </div>

                    {/* Tarihler & Konum */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '18px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                          Yayınlanma Tarihi *
                        </label>
                        <input
                          type="date"
                          required
                          className="glass-input"
                          value={postFormData.publish_date}
                          onChange={(e) => setPostFormData({ ...postFormData, publish_date: e.target.value })}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                          Etkinlik Tarihi (Opsiyonel)
                        </label>
                        <input
                          type="text"
                          className="glass-input"
                          placeholder="Örn: 15 Aralık 2026, 14:00"
                          value={postFormData.event_date}
                          onChange={(e) => setPostFormData({ ...postFormData, event_date: e.target.value })}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                          Konum / Salon (Opsiyonel)
                        </label>
                        <input
                          type="text"
                          className="glass-input"
                          placeholder="Örn: İTÜ SDKM Salon B veya Online"
                          value={postFormData.location}
                          onChange={(e) => setPostFormData({ ...postFormData, location: e.target.value })}
                        />
                      </div>
                    </div>

                    {/* Dış Bağlantı */}
                    <div style={{ marginBottom: '18px' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                        Dış Bağlantı / Sayfa Linki (Opsiyonel)
                      </label>
                      <input
                        type="url"
                        className="glass-input"
                        placeholder="https://medar-mozaik12b-test.itu.edu.tr/ekibimiz"
                        value={postFormData.external_link}
                        onChange={(e) => setPostFormData({ ...postFormData, external_link: e.target.value })}
                      />
                    </div>

                    {/* Detaylı İçerik */}
                    <div style={{ marginBottom: '20px' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                        Detaylı Metin / İçerik *
                      </label>
                      <textarea
                        required
                        rows={4}
                        className="glass-input"
                        placeholder="Paylaşımınızın detaylarını, katılım şartlarını veya araştırma konusunu buraya yazınız..."
                        value={postFormData.content}
                        onChange={(e) => setPostFormData({ ...postFormData, content: e.target.value })}
                      />
                    </div>

                    {/* Medya Yükleme (Görsel / Video / GIF) */}
                    <div style={{ marginBottom: '24px' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '8px' }}>
                        Medya Dosyası (Fotoğraf, GIF veya Kısa Video - Opsiyonel)
                      </label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                        <label
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 18px',
                            borderRadius: '8px',
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px dashed rgba(255,255,255,0.2)',
                            color: '#cbd5e1',
                            fontSize: '13px',
                            cursor: 'pointer'
                          }}
                        >
                          <UploadCloud size={18} />
                          <span>Dosya Seç</span>
                          <input type="file" accept="image/*,video/*" onChange={handlePostMediaChange} style={{ display: 'none' }} />
                        </label>

                        {postMediaFile && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '12px', color: '#38bdf8' }}>{postMediaFile.name}</span>
                            <button
                              type="button"
                              onClick={removePostMedia}
                              style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer' }}
                            >
                              <X size={16} />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Preview Box */}
                      {postMediaPreview && (
                        <div style={{ marginTop: '12px', maxWidth: '300px', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.15)' }}>
                          {postMediaFile && postMediaFile.type.startsWith('video/') ? (
                            <video src={postMediaPreview} controls style={{ width: '100%', display: 'block' }} />
                          ) : (
                            <img src={postMediaPreview} alt="Preview" style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', display: 'block' }} />
                          )}
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        onClick={() => setIsPostFormOpen(false)}
                        style={{ padding: '10px 18px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: '#cbd5e1', cursor: 'pointer', fontWeight: '600' }}
                      >
                        Vazgeç
                      </button>
                      <button
                        type="submit"
                        style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #0072bc 0%, #0369a1 100%)', color: '#ffffff', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,114,188,0.4)' }}
                      >
                        Yayınla
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* SEARCH & FILTER CONTROLS */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
                {/* Type Filter Buttons */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[
                    { id: 'all', label: 'Tümü', color: '#ffffff' },
                    { id: 'announcement', label: 'Duyurular', color: '#fbbf24' },
                    { id: 'news', label: 'Haberler', color: '#38bdf8' },
                    { id: 'event', label: 'Etkinlikler', color: '#c084fc' }
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setPostsTypeFilter(filter.id)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '8px',
                        border: postsTypeFilter === filter.id ? `1px solid ${filter.color}` : '1px solid rgba(255,255,255,0.08)',
                        background: postsTypeFilter === filter.id ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.02)',
                        color: postsTypeFilter === filter.id ? filter.color : '#94a3b8',
                        fontWeight: postsTypeFilter === filter.id ? '700' : '500',
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>

                {/* Search Bar */}
                <div style={{ position: 'relative', width: '280px' }}>
                  <Search size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    className="glass-input"
                    style={{ paddingLeft: '38px', minHeight: '42px', fontSize: '13.5px', lineHeight: '1.5' }}
                    placeholder="Başlık veya içeriğe göre ara..."
                    value={postsSearch}
                    onChange={(e) => setPostsSearch(e.target.value)}
                  />
                  {postsSearch && (
                    <button
                      onClick={() => setPostsSearch('')}
                      style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* POSTS LIST (CARDS) */}
              {postsLoading ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
                  <RefreshCw size={32} className="animate-spin" style={{ margin: '0 auto 12px auto' }} />
                  <p>Paylaşımlar yükleniyor...</p>
                </div>
              ) : filteredPosts.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '50px 20px', color: '#64748b' }}>
                  <Bell size={40} style={{ margin: '0 auto 12px auto', opacity: 0.4 }} />
                  <p style={{ fontSize: '16px', fontWeight: '600' }}>Eşleşen paylaşım bulunamadı.</p>
                  <p style={{ fontSize: '13px' }}>Arama filtrenizi temizleyebilir veya yeni bir paylaşım oluşturabilirsiniz.</p>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
                  {filteredPosts.map((post) => {
                    const isAnnouncement = post.type === 'announcement';
                    const isNews = post.type === 'news';
                    const isEvent = post.type === 'event';

                    const badgeColor = isAnnouncement ? '#fbbf24' : isNews ? '#38bdf8' : '#c084fc';
                    const badgeBg = isAnnouncement ? 'rgba(245, 158, 11, 0.15)' : isNews ? 'rgba(0, 114, 188, 0.2)' : 'rgba(139, 92, 246, 0.2)';
                    const badgeText = isAnnouncement ? 'Duyuru' : isNews ? 'Haber' : 'Etkinlik';
                    const BadgeIcon = isAnnouncement ? Bell : isNews ? Newspaper : Calendar;

                    return (
                      <div key={post.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '22px' }}>
                        <div>
                          {/* Card Top: Type Badge & Publish Date */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: badgeBg, color: badgeColor, border: `1px solid ${badgeColor}40`, padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                              <BadgeIcon size={13} />
                              <span>{badgeText}</span>
                            </span>
                            <span style={{ fontSize: '12px', color: '#64748b' }}>
                              {post.publish_date}
                            </span>
                          </div>

                          {/* Media Preview (If Any) */}
                          {post.media_url && (
                            <div style={{ marginBottom: '14px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                              {post.media_type === 'video' ? (
                                <video src={`http://localhost:5000${post.media_url}`} controls style={{ width: '100%', maxHeight: '180px', display: 'block' }} />
                              ) : (
                                <img src={`http://localhost:5000${post.media_url}`} alt={post.title} style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }} />
                              )}
                            </div>
                          )}

                          {/* Title */}
                          <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', lineHeight: '1.4', marginBottom: '10px' }}>
                            {post.title}
                          </h3>

                          {/* Event Date / Location if exists */}
                          {(post.event_date || post.location) && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '10px', padding: '8px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                              {post.event_date && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#fbbf24' }}>
                                  <Clock size={13} />
                                  <span>{post.event_date}</span>
                                </div>
                              )}
                              {post.location && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#cbd5e1' }}>
                                  <MapPin size={13} />
                                  <span>{post.location}</span>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Content Snippet */}
                          <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.6', marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {post.content}
                          </p>
                        </div>

                        {/* Card Bottom Actions */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                          {post.external_link ? (
                            <a
                              href={post.external_link}
                              target="_blank"
                              rel="noreferrer"
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#38bdf8', textDecoration: 'none', fontWeight: '600' }}
                            >
                              <span>Sitede Gör</span>
                              <ExternalLink size={12} />
                            </a>
                          ) : (
                            <span style={{ fontSize: '12px', color: '#475569' }}>Dahili İçerik</span>
                          )}

                          <button
                            onClick={() => handleDeletePost(post.id, post.title)}
                            style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer', padding: '6px', borderRadius: '6px', transition: 'all 0.2s' }}
                            title="Paylaşımı Sil"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: İKİ DİLLİ PROJE YÖNETİMİ */}
          {activeTab === 'projects' && (
            <div>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.5px' }}>
                    İki Dilli Proje Yönetimi (TR / EN)
                  </h2>
                  <p style={{ fontSize: '13px', color: '#94a3b8' }}>
                    TÜBİTAK, BAP ve uluslararası konsorsiyum projelerini Türkçe ve İngilizce olarak yönetin.
                  </p>
                </div>
                <button
                  onClick={openNewProjectModal}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    borderRadius: '10px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                    color: '#ffffff',
                    fontWeight: '700',
                    fontSize: '14px',
                    cursor: 'pointer',
                    boxShadow: '0 6px 16px rgba(245, 158, 11, 0.35)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Plus size={18} />
                  <span>Yeni Proje Ekle</span>
                </button>
              </div>

              {/* PROJECT FORM MODAL */}
              {isProjectFormOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                  <div className="glass-panel-elevated" style={{ width: '100%', maxWidth: '850px', maxHeight: '90vh', overflowY: 'auto', padding: '32px', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FolderKanban size={22} color="#fbbf24" />
                        <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#ffffff' }}>
                          {editingProjectId ? 'Projeyi Düzenle' : 'Yeni İki Dilli Proje Ekle'}
                        </h3>
                      </div>
                      <button onClick={() => setIsProjectFormOpen(false)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                        <X size={20} />
                      </button>
                    </div>

                    <form onSubmit={handleSaveProject}>
                      {/* Proje Kodu & Durum & Koordinatör */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '18px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                            Proje Kodu *
                          </label>
                          <input
                            type="text"
                            required
                            className="glass-input"
                            placeholder="Örn: TUBITAK-1001-MEDAR"
                            value={projectFormData.code}
                            onChange={(e) => setProjectFormData({ ...projectFormData, code: e.target.value })}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                            Durum *
                          </label>
                          <select
                            className="glass-input"
                            value={projectFormData.status}
                            onChange={(e) => setProjectFormData({ ...projectFormData, status: e.target.value })}
                          >
                            <option value="active" style={{ background: '#0a192f', color: '#ffffff' }}>Devam Ediyor (Active)</option>
                            <option value="completed" style={{ background: '#0a192f', color: '#ffffff' }}>Tamamlandı (Completed)</option>
                          </select>
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                            Yürütücü / Koordinatör
                          </label>
                          <input
                            type="text"
                            className="glass-input"
                            value={projectFormData.coordinator}
                            onChange={(e) => setProjectFormData({ ...projectFormData, coordinator: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Başlıklar: TR ve EN */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', marginBottom: '18px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#fbbf24', marginBottom: '6px' }}>
                            🇹🇷 Başlık (Türkçe) *
                          </label>
                          <input
                            type="text"
                            required
                            className="glass-input"
                            placeholder="Projenin Türkçe tam başlığı"
                            value={projectFormData.title_tr}
                            onChange={(e) => setProjectFormData({ ...projectFormData, title_tr: e.target.value })}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#38bdf8', marginBottom: '6px' }}>
                            🇬🇧 Title (English) *
                          </label>
                          <input
                            type="text"
                            required
                            className="glass-input"
                            placeholder="Full English title of the project"
                            value={projectFormData.title_en}
                            onChange={(e) => setProjectFormData({ ...projectFormData, title_en: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Detaylı Açıklamalar: TR ve EN */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', marginBottom: '18px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#fbbf24', marginBottom: '6px' }}>
                            🇹🇷 Detaylı Açıklama (Türkçe)
                          </label>
                          <textarea
                            rows={3}
                            className="glass-input"
                            placeholder="Projenin amacı, kapsamı ve hedefleri..."
                            value={projectFormData.description_tr}
                            onChange={(e) => setProjectFormData({ ...projectFormData, description_tr: e.target.value })}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#38bdf8', marginBottom: '6px' }}>
                            🇬🇧 Description (English)
                          </label>
                          <textarea
                            rows={3}
                            className="glass-input"
                            placeholder="Project scope, objectives and deliverables..."
                            value={projectFormData.description_en}
                            onChange={(e) => setProjectFormData({ ...projectFormData, description_en: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Etiketler / Tags: TR ve EN */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', marginBottom: '18px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                            Etiketler (TR - Virgülle ayrılmış)
                          </label>
                          <input
                            type="text"
                            className="glass-input"
                            placeholder="MPI, Nanomalzeme, Sensör, İTÜ"
                            value={projectFormData.tags_tr}
                            onChange={(e) => setProjectFormData({ ...projectFormData, tags_tr: e.target.value })}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                            Tags (EN - Comma separated)
                          </label>
                          <input
                            type="text"
                            className="glass-input"
                            placeholder="MPI, Nanomaterials, Sensor, ITU"
                            value={projectFormData.tags_en}
                            onChange={(e) => setProjectFormData({ ...projectFormData, tags_en: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Bütçe & Tarihler & Web Linki */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '18px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                            Bütçe
                          </label>
                          <input
                            type="text"
                            className="glass-input"
                            placeholder="Örn: 2.450.000 ₺"
                            value={projectFormData.budget}
                            onChange={(e) => setProjectFormData({ ...projectFormData, budget: e.target.value })}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                            Başlangıç Tarihi
                          </label>
                          <input
                            type="date"
                            className="glass-input"
                            value={projectFormData.start_date}
                            onChange={(e) => setProjectFormData({ ...projectFormData, start_date: e.target.value })}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                            Bitiş Tarihi
                          </label>
                          <input
                            type="date"
                            className="glass-input"
                            value={projectFormData.end_date}
                            onChange={(e) => setProjectFormData({ ...projectFormData, end_date: e.target.value })}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '6px' }}>
                            Proje Web Linki
                          </label>
                          <input
                            type="url"
                            className="glass-input"
                            placeholder="https://..."
                            value={projectFormData.web_link}
                            onChange={(e) => setProjectFormData({ ...projectFormData, web_link: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Proje Görseli */}
                      <div style={{ marginBottom: '24px' }}>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#cbd5e1', marginBottom: '8px' }}>
                          Proje Görseli / Şeması (Opsiyonel)
                        </label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <label
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              padding: '10px 18px',
                              borderRadius: '8px',
                              background: 'rgba(255,255,255,0.06)',
                              border: '1px dashed rgba(255,255,255,0.2)',
                              color: '#cbd5e1',
                              fontSize: '13px',
                              cursor: 'pointer'
                            }}
                          >
                            <UploadCloud size={18} />
                            <span>Görsel Seç</span>
                            <input type="file" accept="image/*" onChange={handleProjectMediaChange} style={{ display: 'none' }} />
                          </label>

                          {projectMediaPreview && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <img src={projectMediaPreview} alt="Preview" style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                              <button type="button" onClick={removeProjectMedia} style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer' }}>
                                <X size={16} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Buttons */}
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '18px' }}>
                        <button
                          type="button"
                          onClick={() => setIsProjectFormOpen(false)}
                          style={{ padding: '10px 18px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: '#cbd5e1', cursor: 'pointer', fontWeight: '600' }}
                        >
                          İptal
                        </button>
                        <button
                          type="submit"
                          style={{ padding: '10px 24px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: '#ffffff', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)' }}
                        >
                          {editingProjectId ? 'Değişiklikleri Kaydet' : 'Projeyi Ekle'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* SEARCH & STATUS FILTER */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[
                    { id: 'all', label: 'Tüm Projeler', count: projects.length },
                    { id: 'active', label: 'Devam Edenler', count: projects.filter((p) => p.status === 'active').length },
                    { id: 'completed', label: 'Tamamlananlar', count: projects.filter((p) => p.status === 'completed').length }
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setProjectsStatusFilter(f.id)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '8px',
                        border: projectsStatusFilter === f.id ? '1px solid #f59e0b' : '1px solid rgba(255,255,255,0.08)',
                        background: projectsStatusFilter === f.id ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255,255,255,0.02)',
                        color: projectsStatusFilter === f.id ? '#fbbf24' : '#94a3b8',
                        fontWeight: projectsStatusFilter === f.id ? '700' : '500',
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      {f.label} ({f.count})
                    </button>
                  ))}
                </div>

                <div style={{ position: 'relative', width: '280px' }}>
                  <Search size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    className="glass-input"
                    style={{ paddingLeft: '38px', minHeight: '42px', fontSize: '13.5px', lineHeight: '1.5' }}
                    placeholder="Kod, başlık veya yürütücü ara..."
                    value={projectsSearch}
                    onChange={(e) => setProjectsSearch(e.target.value)}
                  />
                  {projectsSearch && (
                    <button
                      onClick={() => setProjectsSearch('')}
                      style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* PROJECTS CARDS */}
              {projectsLoading ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
                  <RefreshCw size={32} className="animate-spin" style={{ margin: '0 auto 12px auto' }} />
                  <p>Projeler yükleniyor...</p>
                </div>
              ) : filteredProjects.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '50px 20px', color: '#64748b' }}>
                  <FolderKanban size={40} style={{ margin: '0 auto 12px auto', opacity: 0.4 }} />
                  <p style={{ fontSize: '16px', fontWeight: '600' }}>Eşleşen proje bulunamadı.</p>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '22px' }}>
                  {filteredProjects.map((project) => {
                    const isActive = project.status === 'active';
                    const appCount = project.application_count || 0;

                    return (
                      <div
                        key={project.id}
                        className="glass-card"
                        style={{
                          padding: '24px',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          borderLeft: isActive ? '5px solid #0072bc' : '5px solid #10b981'
                        }}
                      >
                        <div>
                          {/* Top: Code & Status Toggle Switch */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                            <span style={{ fontFamily: 'monospace', fontSize: '12px', fontWeight: '700', color: '#38bdf8', background: 'rgba(56, 189, 248, 0.1)', padding: '3px 8px', borderRadius: '6px' }}>
                              {project.code}
                            </span>

                            {/* Status Toggle Switch */}
                            <button
                              onClick={() => handleToggleProjectStatus(project)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '4px 12px',
                                borderRadius: '20px',
                                border: 'none',
                                background: isActive ? 'rgba(0, 114, 188, 0.25)' : 'rgba(16, 185, 129, 0.25)',
                                color: isActive ? '#38bdf8' : '#34d399',
                                fontSize: '11px',
                                fontWeight: '700',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }}
                              title="Tıkla ve Durumu Değiştir"
                            >
                              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: isActive ? '#38bdf8' : '#34d399' }}></div>
                              <span>{isActive ? 'Devam Ediyor' : 'Tamamlandı'}</span>
                            </button>
                          </div>

                          {/* Media Image if available */}
                          {project.media_url && (
                            <div style={{ marginBottom: '14px', borderRadius: '8px', overflow: 'hidden', maxHeight: '140px' }}>
                              <img src={`http://localhost:5000${project.media_url}`} alt={project.title_tr} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                          )}

                          {/* Titles (TR & EN) */}
                          <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#ffffff', lineHeight: '1.4', marginBottom: '6px' }}>
                            {project.title_tr}
                          </h3>
                          <h4 style={{ fontSize: '13px', fontWeight: '500', color: '#94a3b8', fontStyle: 'italic', marginBottom: '12px' }}>
                            {project.title_en}
                          </h4>

                          {/* Metadata row: Coordinator & Budget */}
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', fontSize: '12px', color: '#cbd5e1', marginBottom: '12px', padding: '8px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.02)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <Briefcase size={13} color="#f59e0b" />
                              <span>{project.coordinator}</span>
                            </div>
                            {project.budget && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <DollarSign size={13} color="#10b981" />
                                <span>{project.budget}</span>
                              </div>
                            )}
                          </div>

                          {/* Tags Pills */}
                          {project.tags_tr && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                              {project.tags_tr.split(',').map((tag, idx) => (
                                <span key={idx} style={{ fontSize: '11px', background: 'rgba(255,255,255,0.05)', color: '#cbd5e1', padding: '2px 8px', borderRadius: '4px' }}>
                                  #{tag.trim()}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Card Bottom: Applications Badge & Actions */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                          {/* Applications Badge */}
                          <button
                            onClick={() => handleViewProjectApplications(project.id)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '5px 12px',
                              borderRadius: '8px',
                              border: '1px solid rgba(16, 185, 129, 0.3)',
                              background: 'rgba(16, 185, 129, 0.12)',
                              color: '#34d399',
                              fontSize: '12px',
                              fontWeight: '700',
                              cursor: 'pointer'
                            }}
                            title="Bu projeye ait başvuruları incele"
                          >
                            <Users size={14} />
                            <span>{appCount} Başvuru</span>
                            <ChevronRight size={14} />
                          </button>

                          {/* Edit / View / Delete */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            {project.web_link && (
                              <a
                                href={project.web_link}
                                target="_blank"
                                rel="noreferrer"
                                style={{ padding: '6px', color: '#38bdf8', borderRadius: '6px' }}
                                title="Sitede Gör"
                              >
                                <ExternalLink size={16} />
                              </a>
                            )}
                            <button
                              onClick={() => openEditProjectModal(project)}
                              style={{ background: 'none', border: 'none', color: '#fbbf24', cursor: 'pointer', padding: '6px', borderRadius: '6px' }}
                              title="Projeyi Düzenle"
                            >
                              <Edit3 size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(project.id, project.title_tr)}
                              style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer', padding: '6px', borderRadius: '6px' }}
                              title="Projeyi Sil"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: BAŞVURULAR & CV YÖNETİMİ */}
          {activeTab === 'applications' && (
            <div>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ flex: '1 1 320px', minWidth: 0 }}>
                  <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.5px' }}>
                    Aday Başvuruları &amp; CV Havuzu
                  </h2>
                  <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: '1.6', wordBreak: 'break-word', margin: '4px 0 0 0' }}>
                    TÜBİTAK ve BAP projeleri için araştırmacı ve bursiyer başvurularını inceleyin ve CV'leri indirin.
                  </p>
                </div>
                <button
                  onClick={fetchApplications}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.04)',
                    color: '#ffffff',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  <RefreshCw size={14} />
                  <span>Yenile</span>
                </button>
              </div>

              {/* SEARCH & PROJECT FILTER */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
                {/* Project Filter Dropdown */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 320px', maxWidth: '420px' }}>
                  <Filter size={18} color="#94a3b8" style={{ flexShrink: 0 }} />
                  <select
                    className="glass-input"
                    style={{ width: '100%' }}
                    value={applicationProjectFilter}
                    onChange={(e) => setApplicationProjectFilter(e.target.value)}
                  >
                    <option value="all" style={{ background: '#0a192f', color: '#ffffff' }}>Tüm Projeler ({applications.length} Başvuru)</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id} style={{ background: '#0a192f', color: '#ffffff' }}>
                        {p.code} - {p.title_tr.substring(0, 35)}...
                      </option>
                    ))}
                  </select>
                </div>

                {/* Search Bar */}
                <div style={{ position: 'relative', width: '280px' }}>
                  <Search size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    className="glass-input"
                    style={{ paddingLeft: '38px', minHeight: '44px', fontSize: '13.5px', lineHeight: '1.5' }}
                    placeholder="Ad, üniversite veya bölüm ara..."
                    value={applicationSearch}
                    onChange={(e) => setApplicationSearch(e.target.value)}
                  />
                  {applicationSearch && (
                    <button
                      onClick={() => setApplicationSearch('')}
                      style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* APPLICATIONS TABLE / CARDS */}
              {applicationsLoading ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
                  <RefreshCw size={32} className="animate-spin" style={{ margin: '0 auto 12px auto' }} />
                  <p>Başvurular yükleniyor...</p>
                </div>
              ) : filteredApplications.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '50px 20px', color: '#64748b' }}>
                  <Users size={40} style={{ margin: '0 auto 12px auto', opacity: 0.4 }} />
                  <p style={{ fontSize: '16px', fontWeight: '600' }}>Kayıtlı başvuru bulunamadı.</p>
                </div>
              ) : (
                <div className="glass-panel" style={{ overflow: 'hidden' }}>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '850px' }}>
                      <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                          <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>Aday Bilgisi</th>
                          <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>Üniversite &amp; Bölüm</th>
                          <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>Başvurulan Proje</th>
                          <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>Tarih</th>
                          <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>CV Belgesi</th>
                          <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', textAlign: 'center' }}>İşlem</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredApplications.map((app) => (
                          <tr key={app.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s' }}>
                            {/* Aday Bilgisi */}
                            <td style={{ padding: '16px 18px' }}>
                              <div style={{ fontWeight: '700', color: '#ffffff', fontSize: '14px' }}>
                                {app.applicant_name} {app.applicant_surname}
                              </div>
                              <a href={`mailto:${app.email}`} style={{ fontSize: '12px', color: '#38bdf8', textDecoration: 'none' }}>
                                {app.email}
                              </a>
                            </td>

                            {/* Üniversite & Bölüm */}
                            <td style={{ padding: '16px 18px' }}>
                              <div style={{ fontSize: '13px', color: '#cbd5e1', fontWeight: '600' }}>
                                {app.university}
                              </div>
                              <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                                {app.department}
                              </div>
                            </td>

                            {/* Başvurulan Proje */}
                            <td style={{ padding: '16px 18px', maxWidth: '240px' }}>
                              {app.project_code && (
                                <span style={{ display: 'inline-block', fontSize: '11px', fontWeight: '700', color: '#fbbf24', background: 'rgba(245, 158, 11, 0.1)', padding: '2px 6px', borderRadius: '4px', marginBottom: '4px' }}>
                                  {app.project_code}
                                </span>
                              )}
                              <div style={{ fontSize: '12px', color: '#cbd5e1', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {app.current_project_title || app.project_title || 'Genel Başvuru'}
                              </div>
                            </td>

                            {/* Tarih */}
                            <td style={{ padding: '16px 18px', fontSize: '12px', color: '#94a3b8', whiteSpace: 'nowrap' }}>
                              {app.applied_at ? app.applied_at.substring(0, 10) : '-'}
                            </td>

                            {/* CV Belgesi İndir */}
                            <td style={{ padding: '16px 18px' }}>
                              <a
                                href={`http://localhost:5000${app.cv_url}`}
                                target="_blank"
                                rel="noreferrer"
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  padding: '6px 12px',
                                  borderRadius: '8px',
                                  background: 'linear-gradient(135deg, #0072bc 0%, #0369a1 100%)',
                                  color: '#ffffff',
                                  fontSize: '12px',
                                  fontWeight: '700',
                                  textDecoration: 'none',
                                  boxShadow: '0 2px 8px rgba(0, 114, 188, 0.3)'
                                }}
                              >
                                <Download size={14} />
                                <span>CV İncele</span>
                              </a>
                            </td>

                            {/* Silme */}
                            <td style={{ padding: '16px 18px', textAlign: 'center' }}>
                              <button
                                onClick={() => handleDeleteApplication(app.id, `${app.applicant_name} ${app.applicant_surname}`)}
                                style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer', padding: '6px', borderRadius: '6px' }}
                                title="Başvuruyu Sil"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================== */}
          {/* SEKME 4: AKADEMİK YAYINLAR & GOOGLE SCHOLAR */}
          {/* ========================================== */}
          {activeTab === 'scholar' && (
            <div style={{ width: '100%' }}>
              <ArticlesSection customUserId="ALL" />
            </div>
          )}

          {/* ========================================== */}
          {/* SEKME 5: YÖNETİM & EKİP YÖNETİMİ           */}
          {/* ========================================== */}
          {activeTab === 'team' && (
            <div style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.5px', margin: 0 }}>
                    Yönetim Kadrosu &amp; Ekip Yönetimi
                  </h2>
                  <p style={{ fontSize: '13px', color: '#94a3b8', margin: '4px 0 0' }}>
                    MEDAR Müdürü, Müdür Yardımcıları ve araştırmacı profillerini, biyografilerini, Scholar ID ve fotoğraflarını yönetin.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => { resetTeamForm(); setIsTeamFormOpen(!isTeamFormOpen); }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '10px 18px', borderRadius: '10px', border: 'none',
                    background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
                    color: '#ffffff', fontWeight: '700', fontSize: '13.5px', cursor: 'pointer'
                  }}
                >
                  <Plus size={18} />
                  <span>{isTeamFormOpen ? 'Formu Kapat' : 'Yeni Üye Ekle'}</span>
                </button>
              </div>

              {isTeamFormOpen && (
                <form onSubmit={handleTeamSubmit} className="glass-panel" style={{ padding: '24px', marginBottom: '24px', borderLeft: '4px solid #8b5cf6' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#ffffff', margin: '0 0 16px' }}>
                    {editingTeamId ? 'Üye Bilgilerini Düzenle' : 'Yeni Yönetim / Ekip Üyesi Ekle'}
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Ad Soyad &amp; Unvan *</label>
                      <input className="glass-input" required value={teamFormData.name} onChange={e => setTeamFormData({ ...teamFormData, name: e.target.value })} placeholder="Prof. Dr. ..." />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Görev (TR) *</label>
                      <input className="glass-input" required value={teamFormData.role_tr} onChange={e => setTeamFormData({ ...teamFormData, role_tr: e.target.value })} placeholder="MEDAR Müdür Yardımcısı" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Görev (EN)</label>
                      <input className="glass-input" value={teamFormData.role_en} onChange={e => setTeamFormData({ ...teamFormData, role_en: e.target.value })} placeholder="Deputy Center Director" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>E-Posta</label>
                      <input className="glass-input" type="email" value={teamFormData.email} onChange={e => setTeamFormData({ ...teamFormData, email: e.target.value })} placeholder="ornek@itu.edu.tr" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Bölüm (TR)</label>
                      <input className="glass-input" value={teamFormData.department_tr} onChange={e => setTeamFormData({ ...teamFormData, department_tr: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Bölüm (EN)</label>
                      <input className="glass-input" value={teamFormData.department_en} onChange={e => setTeamFormData({ ...teamFormData, department_en: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>İTÜ Akademi URL</label>
                      <input className="glass-input" value={teamFormData.akademi_url} onChange={e => setTeamFormData({ ...teamFormData, akademi_url: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Google Scholar URL</label>
                      <input className="glass-input" value={teamFormData.scholar_url} onChange={e => setTeamFormData({ ...teamFormData, scholar_url: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Google Scholar User ID</label>
                      <input className="glass-input" value={teamFormData.scholar_user_id} onChange={e => setTeamFormData({ ...teamFormData, scholar_user_id: e.target.value })} placeholder="8-Yl4vEAAAAJ" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Sıralama</label>
                      <input className="glass-input" type="number" value={teamFormData.display_order} onChange={e => setTeamFormData({ ...teamFormData, display_order: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Portre Fotoğrafı</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="glass-input"
                        onChange={(e) => {
                          const f = e.target.files[0];
                          if (f) { setTeamPhotoFile(f); setTeamPhotoPreview(URL.createObjectURL(f)); }
                        }}
                      />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Biyografi (TR)</label>
                      <textarea className="glass-input" rows={4} value={teamFormData.bio_tr} onChange={e => setTeamFormData({ ...teamFormData, bio_tr: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Biyografi (EN)</label>
                      <textarea className="glass-input" rows={4} value={teamFormData.bio_en} onChange={e => setTeamFormData({ ...teamFormData, bio_en: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Araştırma Etiketleri (TR, virgülle)</label>
                      <input className="glass-input" value={teamFormData.research_tags_tr} onChange={e => setTeamFormData({ ...teamFormData, research_tags_tr: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#cbd5e1', marginBottom: '5px', fontWeight: 600 }}>Araştırma Etiketleri (EN, virgülle)</label>
                      <input className="glass-input" value={teamFormData.research_tags_en} onChange={e => setTeamFormData({ ...teamFormData, research_tags_en: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button type="submit" style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', background: '#10b981', color: '#ffffff', fontWeight: '700', cursor: 'pointer' }}>
                      {editingTeamId ? 'Güncelle' : 'Kaydet'}
                    </button>
                    <button type="button" onClick={() => { setIsTeamFormOpen(false); resetTeamForm(); }} style={{ padding: '10px 18px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: '#cbd5e1', fontWeight: '600', cursor: 'pointer' }}>
                      İptal
                    </button>
                    {teamPhotoPreview && (
                      <img src={teamPhotoPreview} alt="Önizleme" style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #8b5cf6' }} />
                    )}
                  </div>
                </form>
              )}

              {teamLoading ? (
                <div style={{ color: '#94a3b8', padding: '24px' }}>Yükleniyor...</div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
                  {teamMembers.map((member) => (
                    <div key={member.id} className="glass-panel" style={{ padding: '22px', borderTop: '3px solid #8b5cf6', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                        <img
                          src={member.photo_url ? `${ASSET_BASE}${member.photo_url}` : '/images/team/nurcan-dogan.jpg'}
                          alt={member.name}
                          style={{ width: '74px', height: '74px', borderRadius: '12px', objectFit: 'cover', objectPosition: 'top', border: '2px solid rgba(245,158,11,0.5)', flexShrink: 0 }}
                        />
                        <div style={{ flex: 1 }}>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                            {member.role_tr}
                          </span>
                          <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#ffffff', margin: '2px 0' }}>{member.name}</h3>
                          <div style={{ fontSize: '12px', color: '#38bdf8' }}>{member.department_tr}</div>
                        </div>
                      </div>
                      <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: 1.6, margin: 0 }}>{member.bio_tr}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '12px' }}>
                        {member.email && <span style={{ color: '#94a3b8' }}>{member.email}</span>}
                        {member.akademi_url && (
                          <a href={member.akademi_url} target="_blank" rel="noreferrer" style={{ color: '#38bdf8', textDecoration: 'underline' }}>İTÜ Akademi</a>
                        )}
                        {member.scholar_url && (
                          <a href={member.scholar_url} target="_blank" rel="noreferrer" style={{ color: '#fbbf24', textDecoration: 'underline' }}>Google Scholar</a>
                        )}
                      </div>
                      <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                        <button
                          type="button"
                          onClick={() => handleEditTeamMember(member)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 12px', borderRadius: '8px', border: '1px solid rgba(56,189,248,0.35)', background: 'rgba(56,189,248,0.12)', color: '#38bdf8', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                        >
                          <Edit3 size={14} /> Düzenle
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteTeamMember(member.id, member.name)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 12px', borderRadius: '8px', border: '1px solid rgba(244,63,94,0.35)', background: 'rgba(244,63,94,0.1)', color: '#fca5a5', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                        >
                          <Trash2 size={14} /> Sil
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

