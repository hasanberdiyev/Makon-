import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Loader2, LogOut, Plus, Trash2 } from 'lucide-react';
import { auth, authFetch, logOut, signInWithGoogle } from '../lib/firebase.ts';
import { BUILTIN_MEDIA_KEYS } from '../lib/media.ts';
import { useI18n } from '../i18n/I18nContext.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import type {
  AuthUserDTO,
  InquiryDTO,
  InquiryStatus,
  ProjectCategory,
  ProjectDTO,
  ServiceDTO,
  TeamMemberDTO,
} from '../types/domain.ts';

type AdminTab = 'inquiries' | 'projects' | 'services' | 'team';

export function Admin() {
  const { t } = useI18n();
  usePageMeta(t.meta.adminTitle, 'MAKON Studio administration panel.');

  const [fbUser, setFbUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<AuthUserDTO | null>(null);
  const [canClaim, setCanClaim] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [claiming, setClaiming] = useState(false);

  const [tab, setTab] = useState<AdminTab>('inquiries');
  const [inquiries, setInquiries] = useState<InquiryDTO[]>([]);
  const [projects, setProjects] = useState<ProjectDTO[]>([]);
  const [services, setServices] = useState<ServiceDTO[]>([]);
  const [team, setTeam] = useState<TeamMemberDTO[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const [newProject, setNewProject] = useState({
    slug: '',
    category: 'residential' as ProjectCategory,
    year: String(new Date().getFullYear()),
    areaSqm: 200,
    coverImage: BUILTIN_MEDIA_KEYS[1] || 'project_residential_living',
    isFeatured: false,
    titleUz: '',
    titleRu: '',
    locationUz: 'Toshkent',
    locationRu: 'Ташкент',
    summaryUz: '',
    summaryRu: '',
    descriptionUz: '',
    descriptionRu: '',
    conceptUz: '',
    conceptRu: '',
  });

  const [newMember, setNewMember] = useState({
    slug: '',
    initials: '',
    nameUz: '',
    nameRu: '',
    roleUz: '',
    roleRu: '',
    specialtyUz: '',
    specialtyRu: '',
    bioUz: '',
    bioRu: '',
    yearsLabel: '',
  });

  const loadProfile = useCallback(async () => {
    setAuthError(null);
    try {
      const res = await authFetch('/api/admin/me');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to verify session');
      setProfile(data.user);
      setCanClaim(Boolean(data.canClaim));
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Verification failed');
      setProfile(null);
    }
  }, []);

  const loadAdminData = useCallback(async () => {
    setBusy(true);
    setNotice(null);
    try {
      const [inqRes, projRes, srvRes, teamRes] = await Promise.all([
        authFetch('/api/admin/inquiries'),
        fetch('/api/projects'),
        fetch('/api/services'),
        fetch('/api/team'),
      ]);
      if (inqRes.ok) {
        const d = await inqRes.json();
        setInquiries(Array.isArray(d.inquiries) ? d.inquiries : []);
      }
      if (projRes.ok) {
        const d = await projRes.json();
        setProjects(Array.isArray(d.projects) ? d.projects : []);
      }
      if (srvRes.ok) {
        const d = await srvRes.json();
        setServices(Array.isArray(d.services) ? d.services : []);
      }
      if (teamRes.ok) {
        const d = await teamRes.json();
        setTeam(Array.isArray(d.team) ? d.team : []);
      }
    } catch {
      setNotice('Unable to refresh studio records.');
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setFbUser(u);
      setAuthReady(true);
      if (u) {
        loadProfile();
      } else {
        setProfile(null);
        setCanClaim(false);
      }
    });
    return () => unsub();
  }, [loadProfile]);

  useEffect(() => {
    if (profile?.role === 'admin') {
      loadAdminData();
    }
  }, [profile?.role, loadAdminData]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in cancelled');
    }
  };

  const handleClaim = async () => {
    setClaiming(true);
    setAuthError(null);
    try {
      const res = await authFetch('/api/admin/claim', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Claim failed');
      setProfile(data.user);
      setCanClaim(false);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to claim admin role');
    } finally {
      setClaiming(false);
    }
  };

  const updateInquiry = async (id: number, status: InquiryStatus) => {
    const res = await authFetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
    }
  };

  const removeInquiry = async (id: number) => {
    const res = await authFetch(`/api/admin/inquiries/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
    }
  };

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const res = await authFetch('/api/admin/projects', {
      method: 'POST',
      body: JSON.stringify({
        ...newProject,
        areaSqm: Number(newProject.areaSqm),
        galleryImages: [newProject.coverImage],
        isSample: false,
        materialsUz: [],
        materialsRu: [],
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setNotice(data.error || 'Failed to add project. Check slug (lowercase letters, numbers, dashes) and required fields.');
      return;
    }
    setProjects((prev) => [...prev, data.project]);
    setNewProject({
      slug: '',
      category: 'residential',
      year: String(new Date().getFullYear()),
      areaSqm: 200,
      coverImage: BUILTIN_MEDIA_KEYS[1] || 'project_residential_living',
      isFeatured: false,
      titleUz: '',
      titleRu: '',
      locationUz: 'Toshkent',
      locationRu: 'Ташкент',
      summaryUz: '',
      summaryRu: '',
      descriptionUz: '',
      descriptionRu: '',
      conceptUz: '',
      conceptRu: '',
    });
    setNotice('Project saved to database.');
  };

  const toggleProjectFeatured = async (p: ProjectDTO) => {
    const res = await authFetch(`/api/admin/projects/${p.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ isFeatured: !p.isFeatured }),
    });
    if (res.ok) {
      const data = await res.json();
      setProjects((prev) => prev.map((row) => (row.id === p.id ? data.project : row)));
    }
  };

  const removeProject = async (id: number) => {
    const res = await authFetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setProjects((prev) => prev.filter((row) => row.id !== id));
    }
  };

  const handleSaveService = async (srv: ServiceDTO) => {
    setNotice(null);
    const res = await authFetch(`/api/admin/services/${srv.id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        titleUz: srv.titleUz,
        titleRu: srv.titleRu,
        shortDescUz: srv.shortDescUz,
        shortDescRu: srv.shortDescRu,
        descriptionUz: srv.descriptionUz,
        descriptionRu: srv.descriptionRu,
      }),
    });
    if (res.ok) {
      setNotice(`Saved ${srv.numberCode}. ${srv.titleUz}`);
    } else {
      setNotice('Unable to save service changes.');
    }
  };

  const handleCreateMember = async (e: FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const res = await authFetch('/api/admin/team', {
      method: 'POST',
      body: JSON.stringify({ ...newMember, isSample: false }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setNotice(data.error || 'Failed to add team member.');
      return;
    }
    setTeam((prev) => [...prev, data.member]);
    setNewMember({
      slug: '',
      initials: '',
      nameUz: '',
      nameRu: '',
      roleUz: '',
      roleRu: '',
      specialtyUz: '',
      specialtyRu: '',
      bioUz: '',
      bioRu: '',
      yearsLabel: '',
    });
    setNotice('Team profile saved.');
  };

  const removeMember = async (id: number) => {
    const res = await authFetch(`/api/admin/team/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setTeam((prev) => prev.filter((m) => m.id !== id));
    }
  };

  if (!authReady) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1440px] items-center justify-center px-6">
        <Loader2 className="h-5 w-5 animate-spin text-[#827967]" strokeWidth={1.5} />
      </div>
    );
  }

  if (!fbUser) {
    return (
      <section className="mx-auto max-w-xl px-5 py-24 sm:px-8">
        <div className="border border-[#D8D0C3] bg-[#FFFFFF] p-10">
          <p className="text-xs tracking-[0.12em] text-[#827967]">MAKON</p>
          <h1 className="mt-4 font-editorial text-4xl text-[#292925]">Studio Admin</h1>
          <p className="mt-4 text-sm leading-relaxed text-[#292925]/75">
            Sign in with your Google account to manage inquiries, projects, services, and team profiles.
          </p>
          {authError && (
            <p className="mt-4 text-xs text-[#7A3528]" role="alert">
              {authError}
            </p>
          )}
          <button
            type="button"
            onClick={handleSignIn}
            className="mt-8 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center bg-[#292925] px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EC] transition-colors hover:bg-[#827967]"
          >
            Sign in with Google
          </button>
        </div>
      </section>
    );
  }

  if (profile && profile.role !== 'admin') {
    return (
      <section className="mx-auto max-w-xl px-5 py-24 sm:px-8">
        <div className="border border-[#D8D0C3] bg-[#FFFFFF] p-10">
          <h1 className="font-editorial text-3xl text-[#292925]">Studio Admin Access</h1>
          <p className="mt-3 text-sm text-[#292925]/75">Signed in as {profile.email}.</p>
          {authError && (
            <p className="mt-4 text-xs text-[#7A3528]" role="alert">
              {authError}
            </p>
          )}
          {canClaim ? (
            <div className="mt-6 space-y-4">
              <p className="text-sm text-[#292925]/80">
                No studio admin is assigned yet. You can claim the initial admin role for this workspace.
              </p>
              <button
                type="button"
                disabled={claiming}
                onClick={handleClaim}
                className="inline-flex min-h-[46px] cursor-pointer items-center bg-[#292925] px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EC] hover:bg-[#827967] disabled:opacity-60"
              >
                {claiming ? 'Activating...' : 'Claim Studio Admin'}
              </button>
            </div>
          ) : (
            <p className="mt-6 text-sm text-[#292925]/70">
              This account does not have studio admin permissions.
            </p>
          )}
          <button
            type="button"
            onClick={() => logOut()}
            className="mt-8 inline-flex items-center gap-2 text-xs text-[#827967] hover:text-[#292925]"
          >
            <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Sign out</span>
          </button>
        </div>
      </section>
    );
  }

  const inputCls =
    'w-full border border-[#D8D0C3] bg-[#FFFFFF] px-3 py-2 text-sm text-[#292925] focus:border-[#292925] focus:outline-none';

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
      <div className="flex flex-col justify-between gap-4 border-b border-[#D8D0C3] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs tracking-[0.12em] text-[#827967]">MAKON CMS</p>
          <h1 className="mt-2 font-editorial text-4xl text-[#292925]">Studio Admin</h1>
        </div>
        <div className="flex items-center gap-5 text-xs text-[#827967]">
          <span>{profile?.email}</span>
          <button
            type="button"
            onClick={() => logOut()}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#292925] hover:text-[#827967]"
          >
            <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Sign out</span>
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-6 border-b border-[#D8D0C3]">
        {(['inquiries', 'projects', 'services', 'team'] as AdminTab[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`cursor-pointer border-b-2 pb-3 text-xs font-medium uppercase tracking-[0.08em] transition-colors ${
              tab === item
                ? 'border-[#292925] text-[#292925]'
                : 'border-transparent text-[#827967] hover:text-[#292925]'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {notice && (
        <div className="mt-6 border border-[#D8D0C3] bg-[#FFFFFF] px-4 py-3 text-xs text-[#292925]">
          {notice}
        </div>
      )}

      {busy ? (
        <div className="py-16 text-sm text-[#827967]">Loading records...</div>
      ) : (
        <div className="mt-8">
          {/* Inquiries Tab */}
          {tab === 'inquiries' && (
            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <p className="py-12 text-sm text-[#827967]">No contact inquiries received yet.</p>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="grid grid-cols-1 gap-4 border border-[#D8D0C3] bg-[#FFFFFF] p-6 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-4">
                      <p className="font-editorial text-2xl text-[#292925]">{inq.name}</p>
                      <p className="mt-1 text-xs text-[#827967] tabular-nums">
                        {inq.phone} · {inq.email}
                      </p>
                      <p className="mt-2 text-xs text-[#292925]/70">
                        {inq.projectType} · {inq.contactMethod}
                        {inq.areaEstimate ? ` · ${inq.areaEstimate}` : ''}
                      </p>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-sm leading-relaxed text-[#292925]/80">
                        {inq.description}
                      </p>
                    </div>
                    <div className="flex items-start justify-end gap-3 lg:col-span-3">
                      <select
                        value={inq.status}
                        onChange={(e) => updateInquiry(inq.id, e.target.value as InquiryStatus)}
                        className="border border-[#D8D0C3] bg-[#F5F2EC] px-3 py-2 text-xs text-[#292925]"
                        aria-label="Inquiry status"
                      >
                        <option value="new">New</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="contacted">Contacted</option>
                        <option value="archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => removeInquiry(inq.id)}
                        aria-label="Delete inquiry"
                        className="cursor-pointer border border-[#D8D0C3] p-2 text-[#827967] hover:border-[#7A3528] hover:text-[#7A3528]"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Projects Tab */}
          {tab === 'projects' && (
            <div className="space-y-12">
              <div className="divide-y divide-[#D8D0C3] border-y border-[#D8D0C3]">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-editorial text-2xl text-[#292925]">
                        {p.titleUz} <span className="text-base text-[#827967]">/ {p.titleRu}</span>
                      </p>
                      <p className="mt-1 text-xs text-[#827967] tabular-nums">
                        {p.category} · {p.year} · {p.areaSqm} m² {p.isSample ? '· Sample' : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleProjectFeatured(p)}
                        className={`cursor-pointer border px-3 py-1.5 text-xs ${
                          p.isFeatured
                            ? 'border-[#292925] bg-[#292925] text-[#F5F2EC]'
                            : 'border-[#D8D0C3] text-[#292925]'
                        }`}
                      >
                        {p.isFeatured ? 'Featured' : 'Feature'}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeProject(p.id)}
                        className="cursor-pointer border border-[#D8D0C3] p-2 text-[#827967] hover:text-[#7A3528]"
                        aria-label="Delete project"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleCreateProject}
                className="space-y-5 border border-[#D8D0C3] bg-[#FFFFFF] p-7"
              >
                <h2 className="font-editorial text-2xl text-[#292925]">Add Project</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input required placeholder="slug (e.g. samarkand-house)" value={newProject.slug} onChange={(e) => setNewProject({ ...newProject, slug: e.target.value })} className={inputCls} />
                  <select value={newProject.category} onChange={(e) => setNewProject({ ...newProject, category: e.target.value as ProjectCategory })} className={inputCls}>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="architecture">Architecture</option>
                  </select>
                  <select value={newProject.coverImage} onChange={(e) => setNewProject({ ...newProject, coverImage: e.target.value })} className={inputCls}>
                    {BUILTIN_MEDIA_KEYS.map((k) => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                  <input required placeholder="Title (UZ)" value={newProject.titleUz} onChange={(e) => setNewProject({ ...newProject, titleUz: e.target.value })} className={inputCls} />
                  <input required placeholder="Title (RU)" value={newProject.titleRu} onChange={(e) => setNewProject({ ...newProject, titleRu: e.target.value })} className={inputCls} />
                  <div className="grid grid-cols-2 gap-3">
                    <input required placeholder="Year" value={newProject.year} onChange={(e) => setNewProject({ ...newProject, year: e.target.value })} className={inputCls} />
                    <input required type="number" min={10} placeholder="Area m²" value={newProject.areaSqm} onChange={(e) => setNewProject({ ...newProject, areaSqm: Number(e.target.value) })} className={inputCls} />
                  </div>
                  <input required placeholder="Summary (UZ)" value={newProject.summaryUz} onChange={(e) => setNewProject({ ...newProject, summaryUz: e.target.value })} className={inputCls} />
                  <input required placeholder="Summary (RU)" value={newProject.summaryRu} onChange={(e) => setNewProject({ ...newProject, summaryRu: e.target.value })} className={inputCls} />
                  <label className="flex items-center gap-2 text-xs text-[#292925]">
                    <input type="checkbox" checked={newProject.isFeatured} onChange={(e) => setNewProject({ ...newProject, isFeatured: e.target.checked })} />
                    Featured on Home
                  </label>
                  <textarea required rows={2} placeholder="Description (UZ)" value={newProject.descriptionUz} onChange={(e) => setNewProject({ ...newProject, descriptionUz: e.target.value })} className={inputCls} />
                  <textarea required rows={2} placeholder="Description (RU)" value={newProject.descriptionRu} onChange={(e) => setNewProject({ ...newProject, descriptionRu: e.target.value })} className={inputCls} />
                  <input required placeholder="Concept (UZ)" value={newProject.conceptUz} onChange={(e) => setNewProject({ ...newProject, conceptUz: e.target.value })} className={inputCls} />
                  <input required placeholder="Concept (RU)" value={newProject.conceptRu} onChange={(e) => setNewProject({ ...newProject, conceptRu: e.target.value })} className={inputCls} />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[#292925] px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EC] hover:bg-[#827967]"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.5} />
                  <span>Save Project</span>
                </button>
              </form>
            </div>
          )}

          {/* Services Tab */}
          {tab === 'services' && (
            <div className="space-y-6">
              {services.map((srv) => (
                <div key={srv.id} className="space-y-4 border border-[#D8D0C3] bg-[#FFFFFF] p-6">
                  <p className="text-xs text-[#827967] tabular-nums">{srv.numberCode} · {srv.slug}</p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      value={srv.titleUz}
                      onChange={(e) => setServices((prev) => prev.map((s) => s.id === srv.id ? { ...s, titleUz: e.target.value } : s))}
                      className={inputCls}
                      aria-label="Service title UZ"
                    />
                    <input
                      value={srv.titleRu}
                      onChange={(e) => setServices((prev) => prev.map((s) => s.id === srv.id ? { ...s, titleRu: e.target.value } : s))}
                      className={inputCls}
                      aria-label="Service title RU"
                    />
                    <textarea
                      rows={2}
                      value={srv.shortDescUz}
                      onChange={(e) => setServices((prev) => prev.map((s) => s.id === srv.id ? { ...s, shortDescUz: e.target.value } : s))}
                      className={inputCls}
                      aria-label="Short description UZ"
                    />
                    <textarea
                      rows={2}
                      value={srv.shortDescRu}
                      onChange={(e) => setServices((prev) => prev.map((s) => s.id === srv.id ? { ...s, shortDescRu: e.target.value } : s))}
                      className={inputCls}
                      aria-label="Short description RU"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSaveService(srv)}
                    className="cursor-pointer border border-[#292925] px-5 py-2 text-xs font-medium text-[#292925] hover:bg-[#292925] hover:text-[#F5F2EC]"
                  >
                    Save Changes
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Team Tab */}
          {tab === 'team' && (
            <div className="space-y-10">
              <div className="divide-y divide-[#D8D0C3] border-y border-[#D8D0C3]">
                {team.map((m) => (
                  <div key={m.id} className="flex items-center justify-between gap-4 py-5">
                    <div>
                      <p className="font-editorial text-2xl text-[#292925]">
                        {m.initials} — {m.nameUz}
                      </p>
                      <p className="text-xs text-[#827967]">
                        {m.roleUz} / {m.roleRu}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMember(m.id)}
                      className="cursor-pointer border border-[#D8D0C3] p-2 text-[#827967] hover:text-[#7A3528]"
                      aria-label="Delete team profile"
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleCreateMember}
                className="space-y-4 border border-[#D8D0C3] bg-[#FFFFFF] p-7"
              >
                <h2 className="font-editorial text-2xl text-[#292925]">Add Team Profile</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input required placeholder="slug (e.g. chief-architect)" value={newMember.slug} onChange={(e) => setNewMember({ ...newMember, slug: e.target.value })} className={inputCls} />
                  <input required maxLength={3} placeholder="Initials (e.g. AK)" value={newMember.initials} onChange={(e) => setNewMember({ ...newMember, initials: e.target.value })} className={inputCls} />
                  <input required placeholder="Experience label (e.g. 8 years)" value={newMember.yearsLabel} onChange={(e) => setNewMember({ ...newMember, yearsLabel: e.target.value })} className={inputCls} />
                  <input required placeholder="Name (UZ)" value={newMember.nameUz} onChange={(e) => setNewMember({ ...newMember, nameUz: e.target.value })} className={inputCls} />
                  <input required placeholder="Name (RU)" value={newMember.nameRu} onChange={(e) => setNewMember({ ...newMember, nameRu: e.target.value })} className={inputCls} />
                  <input required placeholder="Role (UZ)" value={newMember.roleUz} onChange={(e) => setNewMember({ ...newMember, roleUz: e.target.value })} className={inputCls} />
                  <input required placeholder="Role (RU)" value={newMember.roleRu} onChange={(e) => setNewMember({ ...newMember, roleRu: e.target.value })} className={inputCls} />
                  <input required placeholder="Specialty (UZ)" value={newMember.specialtyUz} onChange={(e) => setNewMember({ ...newMember, specialtyUz: e.target.value })} className={inputCls} />
                  <input required placeholder="Specialty (RU)" value={newMember.specialtyRu} onChange={(e) => setNewMember({ ...newMember, specialtyRu: e.target.value })} className={inputCls} />
                  <textarea required rows={2} placeholder="Bio (UZ)" value={newMember.bioUz} onChange={(e) => setNewMember({ ...newMember, bioUz: e.target.value })} className={inputCls} />
                  <textarea required rows={2} placeholder="Bio (RU)" value={newMember.bioRu} onChange={(e) => setNewMember({ ...newMember, bioRu: e.target.value })} className={inputCls} />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[#292925] px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EC] hover:bg-[#827967]"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.5} />
                  <span>Add Profile</span>
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
