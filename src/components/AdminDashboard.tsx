import { useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, Check, ChevronDown, CircleAlert, FolderKanban, Inbox, LogOut, Plus, RefreshCw, Save, ShieldCheck, Trash2, X } from 'lucide-react'

type AdminProject = {
  _id?: string
  number: string
  title: string
  subtitle: string
  category: string
  description: string
  stack: string[]
  features: string[]
  image: string
  status: string
  repository?: string
}
type AdminMessage = { _id: string; name: string; email: string; subject: string; message: string; createdAt: string; read: boolean }
type Tab = 'projects' | 'messages'
const API = import.meta.env.VITE_API_URL || ''
const blankProject: AdminProject = { number: '06', title: '', subtitle: '', category: 'Web Project', description: '', stack: [], features: [], image: '/assets/previews/pub-bus-tracer.svg', status: 'In development', repository: '' }

export default function AdminDashboard() {
  const [token, setToken] = useState(() => sessionStorage.getItem('akash_admin_token') || '')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [tab, setTab] = useState<Tab>('projects')
  const [projects, setProjects] = useState<AdminProject[]>([])
  const [messages, setMessages] = useState<AdminMessage[]>([])
  const [editing, setEditing] = useState<AdminProject | null>(null)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  const request = async (path: string, init: RequestInit = {}) => {
    const headers = new Headers(init.headers)
    headers.set('Content-Type', 'application/json')
    if (token) headers.set('Authorization', `Bearer ${token}`)
    const response = await fetch(`${API}/api${path}`, { ...init, headers })
    const data = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`)
    return data
  }

  const loadDashboard = async () => {
    setBusy(true)
    try {
      const [projectData, messageData] = await Promise.all([request('/admin/projects'), request('/admin/messages')])
      setProjects(projectData.projects || [])
      setMessages(messageData.messages || [])
      setStatus('Dashboard data refreshed.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to load dashboard data.')
      if (String(error).toLowerCase().includes('token') || String(error).includes('401')) logout()
    } finally { setBusy(false) }
  }

  useEffect(() => { if (token) void loadDashboard() }, [token])

  const login = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setStatus('')
    try {
      const response = await fetch(`${API}/api/admin/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.message || 'Login failed.')
      sessionStorage.setItem('akash_admin_token', data.token)
      setToken(data.token)
      setPassword('')
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Unable to sign in.') }
    finally { setBusy(false) }
  }

  const logout = () => { sessionStorage.removeItem('akash_admin_token'); setToken(''); setProjects([]); setMessages([]); setEditing(null) }

  const saveProject = async (event: FormEvent) => {
    event.preventDefault(); if (!editing) return
    setBusy(true)
    try {
      const payload = { ...editing, stack: editing.stack, features: editing.features }
      const isEdit = Boolean(editing._id)
      await request(isEdit ? `/admin/projects/${editing._id}` : '/admin/projects', { method: isEdit ? 'PUT' : 'POST', body: JSON.stringify(payload) })
      setEditing(null); setStatus('Project saved successfully.'); await loadDashboard()
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Unable to save project.') }
    finally { setBusy(false) }
  }

  const deleteProject = async (project: AdminProject) => {
    if (!project._id || !window.confirm(`Delete ${project.title}?`)) return
    setBusy(true)
    try { await request(`/admin/projects/${project._id}`, { method: 'DELETE' }); setStatus('Project deleted.'); await loadDashboard() }
    catch (error) { setStatus(error instanceof Error ? error.message : 'Unable to delete project.') }
    finally { setBusy(false) }
  }

  const markRead = async (message: AdminMessage) => {
    try { await request(`/admin/messages/${message._id}/read`, { method: 'PATCH' }); setMessages(items => items.map(item => item._id === message._id ? { ...item, read: true } : item)) }
    catch (error) { setStatus(error instanceof Error ? error.message : 'Unable to update message.') }
  }

  if (!token) return (
    <main className="admin-shell admin-login-shell">
      <a href="/" className="admin-back"><ArrowLeft size={16} /> Back to portfolio</a>
      <form className="admin-login-card" onSubmit={login}>
        <div className="admin-brand-icon"><ShieldCheck size={28} /></div>
        <span className="admin-eyebrow">AKASH.ISLAM / PRIVATE AREA</span>
        <h1>Admin <em>sign in.</em></h1>
        <p>Sign in with the administrator account configured on your server.</p>
        <label>Admin email<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" required /></label>
        <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required /></label>
        {status && <div className="admin-status"><CircleAlert size={15} />{status}</div>}
        <button className="admin-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in securely'} <ShieldCheck size={16} /></button>
        <small>Credentials are set in backend/.env. There is no public default password.</small>
      </form>
    </main>
  )

  return (
    <main className="admin-shell">
      <header className="admin-topbar"><a href="/" className="admin-back"><ArrowLeft size={16} /> View portfolio</a><div className="admin-top-brand"><img src="/assets/akash-logo.webp" alt="Akash Islam logo"/><span>AKASH.ISLAM <small>ADMIN STUDIO</small></span></div><button className="admin-logout" onClick={logout}><LogOut size={16}/> Sign out</button></header>
      <div className="admin-container">
        <div className="admin-heading"><div><span className="admin-eyebrow">CONTROL CENTER / PRIVATE</span><h1>Manage your <em>portfolio.</em></h1><p>Update featured projects and review incoming contact messages.</p></div><button className="admin-refresh" onClick={() => void loadDashboard()} disabled={busy}><RefreshCw size={15}/> Refresh</button></div>
        <div className="admin-tabs"><button className={tab === 'projects' ? 'active' : ''} onClick={() => setTab('projects')}><FolderKanban size={17}/> Projects <span>{projects.length}</span></button><button className={tab === 'messages' ? 'active' : ''} onClick={() => setTab('messages')}><Inbox size={17}/> Messages <span>{messages.filter(m => !m.read).length}</span></button></div>
        {status && <div className="admin-status admin-status-wide"><Check size={15}/>{status}</div>}
        {tab === 'projects' && <section className="admin-panel"><div className="admin-panel-head"><div><h2>Projects</h2><p>Manage the project cards and their case-study content.</p></div><button className="admin-primary compact" onClick={() => setEditing({ ...blankProject, number: String(projects.length + 1).padStart(2, '0') })}><Plus size={16}/> Add project</button></div>
          {editing && <form className="admin-project-form" onSubmit={saveProject}><div className="admin-form-title"><strong>{editing._id ? 'Edit project' : 'New project'}</strong><button type="button" onClick={() => setEditing(null)}><X size={18}/></button></div>
            <div className="admin-form-grid"><label>Project title<input value={editing.title} onChange={e => setEditing({ ...editing, title: e.target.value })} required/></label><label>Subtitle<input value={editing.subtitle} onChange={e => setEditing({ ...editing, subtitle: e.target.value })}/></label><label>Category<input value={editing.category} onChange={e => setEditing({ ...editing, category: e.target.value })}/></label><label>Status<input value={editing.status} onChange={e => setEditing({ ...editing, status: e.target.value })}/></label><label className="wide">Description<textarea value={editing.description} onChange={e => setEditing({ ...editing, description: e.target.value })} rows={3} required/></label><label className="wide">Technology stack (comma separated)<input value={Array.isArray(editing.stack) ? editing.stack.join(', ') : editing.stack} onChange={e => setEditing({ ...editing, stack: e.target.value.split(',') })}/></label><label className="wide">Features (one per line)<textarea value={Array.isArray(editing.features) ? editing.features.join('\n') : editing.features} onChange={e => setEditing({ ...editing, features: e.target.value.split('\n') })} rows={4}/></label><label className="wide">Preview image path<input value={editing.image} onChange={e => setEditing({ ...editing, image: e.target.value })}/></label><label className="wide">Repository URL (optional)<input value={editing.repository || ''} onChange={e => setEditing({ ...editing, repository: e.target.value })}/></label></div>
            <div className="admin-form-actions"><button type="button" className="admin-secondary" onClick={() => setEditing(null)}>Cancel</button><button className="admin-primary" disabled={busy}><Save size={16}/> Save project</button></div>
          </form>}
          <div className="admin-project-list">{projects.map(project => <article className="admin-project-row" key={project._id || project.title}><img src={project.image} alt=""/><div><strong>{project.title}</strong><span>{project.category} · {project.status}</span></div><button onClick={() => setEditing({ ...project })}>Edit</button><button className="danger" onClick={() => void deleteProject(project)} aria-label={`Delete ${project.title}`}><Trash2 size={16}/></button></article>)}{projects.length === 0 && <p className="admin-empty">No project records in the database yet. Add one to start managing portfolio projects.</p>}</div>
        </section>}
        {tab === 'messages' && <section className="admin-panel"><div className="admin-panel-head"><div><h2>Contact inbox</h2><p>Messages received through the portfolio contact form.</p></div><span className="admin-count">{messages.length} total</span></div><div className="admin-message-list">{messages.map(message => <article className={`admin-message ${message.read ? 'read' : ''}`} key={message._id}><div className="admin-message-head"><div><strong>{message.name}</strong><a href={`mailto:${message.email}`}>{message.email}</a></div><time>{new Date(message.createdAt).toLocaleString()}</time></div><h3>{message.subject}</h3><p>{message.message}</p>{!message.read && <button onClick={() => void markRead(message)}>Mark as read <Check size={14}/></button>}</article>)}{messages.length === 0 && <p className="admin-empty">Your inbox is empty. New contact messages will appear here.</p>}</div></section>}
        <footer className="admin-footer">Protected with server-side authentication · Portfolio content is stored in MongoDB.</footer>
      </div>
    </main>
  )
}
