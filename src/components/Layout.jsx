import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Home, Calendar, Clock, FlaskConical, User,
  Heart, Bell, ChevronRight,
} from 'lucide-react'
import { notifications } from '../data/mockData'

const navItems = [
  { path: '/',           icon: Home,          label: 'Inicio'   },
  { path: '/agendar',    icon: Calendar,      label: 'Agendar'  },
  { path: '/mis-citas',  icon: Clock,         label: 'Mis citas' },
  { path: '/examenes',   icon: FlaskConical,  label: 'Exámenes' },
  { path: '/perfil',     icon: User,          label: 'Perfil'   },
]

export default function Layout({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [notifOpen, setNotifOpen] = useState(false)

  const unread = notifications.filter(n => !n.read).length

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* ── Desktop Sidebar ───────────────────────────────────── */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 shadow-sm z-20">

        {/* Logo */}
        <div className="px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-sm">
              <Heart className="w-5 h-5 text-white" fill="white" />
            </div>
            <div>
              <h1 className="font-black text-gray-900 text-lg leading-none tracking-tight">SaludYa</h1>
              <p className="text-xs text-gray-400 mt-0.5">Lampa, Chile</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ path, icon: Icon, label }) => {
            const active = isActive(path)
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 group ${
                  active
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 transition-colors ${
                  active ? 'text-teal-600' : 'text-gray-400 group-hover:text-gray-600'
                }`} />
                <span className={`flex-1 text-sm font-medium ${active ? 'font-semibold' : ''}`}>
                  {label}
                </span>
                {active && <ChevronRight className="w-4 h-4 text-teal-400" />}
              </button>
            )
          })}
        </nav>

        {/* Notif badge on desktop */}
        <div className="px-3 pb-3">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-all relative"
          >
            <Bell className="w-5 h-5 text-gray-400" />
            <span className="text-sm font-medium">Notificaciones</span>
            {unread > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
        </div>

        {/* User card */}
        <div className="px-3 pb-4 border-t border-gray-100 pt-3">
          <button
            onClick={() => navigate('/perfil')}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <div className="w-9 h-9 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-teal-700 font-bold text-sm">MG</span>
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="font-semibold text-gray-900 text-sm leading-none truncate">María González</p>
              <p className="text-xs text-gray-400 mt-0.5">FONASA A</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>
        </div>
      </aside>

      {/* ── Mobile Top Bar ────────────────────────────────────── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-gray-100 z-20 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
            <Heart className="w-4 h-4 text-white" fill="white" />
          </div>
          <span className="font-black text-gray-900 text-lg tracking-tight">SaludYa</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          >
            <Bell className="w-5 h-5 text-gray-600" />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            )}
          </button>
          <button
            onClick={() => navigate('/perfil')}
            className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center"
          >
            <span className="text-teal-700 font-bold text-xs">MG</span>
          </button>
        </div>
      </header>

      {/* ── Notifications Panel ───────────────────────────────── */}
      {notifOpen && (
        <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)}>
          <div
            className="absolute top-14 right-4 lg:top-4 lg:right-4 lg:left-[272px] w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 text-sm">Notificaciones</h3>
              <button
                onClick={() => setNotifOpen(false)}
                className="text-xs text-teal-600 font-medium"
              >
                Cerrar
              </button>
            </div>
            <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto">
              {notifications.map(n => (
                <div
                  key={n.id}
                  className={`px-4 py-3 ${!n.read ? 'bg-teal-50/50' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    {!n.read && <div className="w-2 h-2 bg-teal-500 rounded-full mt-1.5 flex-shrink-0" />}
                    <div className={!n.read ? '' : 'pl-5'}>
                      <p className="text-sm font-medium text-gray-900">{n.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{n.body}</p>
                      <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Main Content ──────────────────────────────────────── */}
      <main className="flex-1 lg:ml-64 pt-14 lg:pt-0 pb-20 lg:pb-8 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 py-5 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>

      {/* ── Mobile Bottom Navigation ──────────────────────────── */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-[0_-1px_12px_rgba(0,0,0,0.06)] z-20">
        <div className="flex h-16">
          {navItems.map(({ path, icon: Icon, label }) => {
            const active = isActive(path)
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex-1 flex flex-col items-center justify-center gap-1 transition-colors duration-150 ${
                  active ? 'text-teal-600' : 'text-gray-400'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform ${active ? 'scale-110' : ''}`} />
                <span className={`text-[10px] font-medium ${active ? 'font-semibold' : ''}`}>
                  {label}
                </span>
                {active && (
                  <div className="absolute bottom-0 w-6 h-0.5 bg-teal-600 rounded-t-full" />
                )}
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
