import { useNavigate } from 'react-router-dom'
import {
  User, Phone, MapPin, Shield, Activity,
  Pill, ChevronRight, LogOut, Bell, HelpCircle,
  Heart, Settings, FileText, Lock,
} from 'lucide-react'
import { currentUser } from '../data/mockData'

const MENU_SECTIONS = [
  {
    title: 'Mis datos',
    items: [
      {
        icon: User,
        label: 'Datos personales',
        desc: `RUT: ${currentUser.rut} · ${currentUser.age} años`,
        color: 'bg-blue-50',
        iconColor: 'text-blue-600',
      },
      {
        icon: Phone,
        label: 'Contacto',
        desc: currentUser.phone,
        color: 'bg-green-50',
        iconColor: 'text-green-600',
      },
      {
        icon: MapPin,
        label: 'Dirección',
        desc: currentUser.address,
        color: 'bg-orange-50',
        iconColor: 'text-orange-600',
      },
    ],
  },
  {
    title: 'Mi salud',
    items: [
      {
        icon: Shield,
        label: 'FONASA',
        desc: `Nivel ${currentUser.fonasa} — Beneficiario activo`,
        badge: `FONASA ${currentUser.fonasa}`,
        badgeColor: 'bg-teal-100 text-teal-700',
        color: 'bg-teal-50',
        iconColor: 'text-teal-600',
      },
      {
        icon: Activity,
        label: 'Condiciones de salud',
        desc: currentUser.conditions.join(' · '),
        color: 'bg-red-50',
        iconColor: 'text-red-500',
      },
      {
        icon: Pill,
        label: 'Medicamentos crónicos',
        desc: `${currentUser.medications.length} medicamentos activos`,
        badge: currentUser.medications.length.toString(),
        badgeColor: 'bg-purple-100 text-purple-700',
        color: 'bg-purple-50',
        iconColor: 'text-purple-600',
      },
      {
        icon: FileText,
        label: 'Historial médico',
        desc: 'Consultas, exámenes y recetas',
        color: 'bg-gray-50',
        iconColor: 'text-gray-500',
      },
    ],
  },
  {
    title: 'Configuración',
    items: [
      {
        icon: Bell,
        label: 'Notificaciones',
        desc: 'WhatsApp y avisos de turno activados',
        badge: 'Activo',
        badgeColor: 'bg-green-100 text-green-700',
        color: 'bg-yellow-50',
        iconColor: 'text-yellow-600',
      },
      {
        icon: Lock,
        label: 'Privacidad y datos',
        desc: 'Controla cómo se usan tus datos',
        color: 'bg-gray-50',
        iconColor: 'text-gray-500',
      },
      {
        icon: HelpCircle,
        label: 'Ayuda y soporte',
        desc: 'Preguntas frecuentes y contacto',
        color: 'bg-gray-50',
        iconColor: 'text-gray-500',
      },
    ],
  },
]

function MenuItem({ item }) {
  return (
    <button className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-gray-50 transition-colors text-left">
      <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
        <item.icon className={`w-5 h-5 ${item.iconColor}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 text-sm">{item.label}</p>
        <p className="text-gray-400 text-xs mt-0.5 truncate">{item.desc}</p>
      </div>
      {item.badge ? (
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${item.badgeColor}`}>
          {item.badge}
        </span>
      ) : (
        <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
      )}
    </button>
  )
}

export default function Profile() {
  const navigate = useNavigate()

  return (
    <div className="space-y-5">

      {/* ── Header ── */}
      <h2 className="text-xl font-bold text-gray-900">Mi perfil</h2>

      {/* ── Hero card ── */}
      <div className="bg-gradient-to-br from-teal-600 to-teal-500 rounded-3xl p-6 text-white shadow-lg shadow-teal-200/50">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/25 rounded-2xl flex items-center justify-center flex-shrink-0 ring-2 ring-white/30">
            <span className="text-white font-black text-2xl">{currentUser.avatar}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-black text-xl truncate">{currentUser.name}</h3>
            <p className="text-teal-200 text-sm mt-0.5">RUT: {currentUser.rut}</p>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="flex items-center gap-1 bg-white/20 px-2.5 py-1 rounded-full text-xs font-semibold">
                <Shield className="w-3 h-3" />
                FONASA {currentUser.fonasa}
              </span>
              <span className="flex items-center gap-1 bg-white/20 px-2.5 py-1 rounded-full text-xs font-semibold">
                <MapPin className="w-3 h-3" />
                Lampa
              </span>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          {[
            { label: 'Citas', value: '3' },
            { label: 'Exámenes', value: '3' },
            { label: 'Medicamentos', value: currentUser.medications.length.toString() },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white/15 rounded-xl p-3 text-center">
              <p className="text-2xl font-black">{value}</p>
              <p className="text-teal-200 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Medications quick view ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
          <div className="flex items-center gap-2">
            <Pill className="w-4 h-4 text-purple-500" />
            <p className="font-semibold text-gray-900 text-sm">Medicamentos crónicos</p>
          </div>
          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-semibold">
            {currentUser.medications.length}
          </span>
        </div>
        <div className="divide-y divide-gray-50">
          {currentUser.medications.map(med => (
            <div key={med.name} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="font-medium text-gray-900 text-sm">{med.name}</p>
                <p className="text-gray-400 text-xs mt-0.5">{med.frequency}</p>
              </div>
              <span className="text-xs text-gray-400">Renovado {med.lastRenewal}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Menu sections ── */}
      {MENU_SECTIONS.map(section => (
        <div key={section.title}>
          <p className="section-title">{section.title}</p>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden divide-y divide-gray-50">
            {section.items.map(item => (
              <MenuItem key={item.label} item={item} />
            ))}
          </div>
        </div>
      ))}

      {/* ── Logout ── */}
      <button className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-red-100 text-red-500 font-semibold hover:bg-red-50 transition-colors">
        <LogOut className="w-4 h-4" />
        Cerrar sesión
      </button>

      {/* ── Footer ── */}
      <div className="text-center pb-2">
        <div className="flex items-center justify-center gap-1.5 text-gray-300 mb-1">
          <Heart className="w-3.5 h-3.5 text-red-300" fill="currentColor" />
          <span className="text-xs">SaludYa v1.0 — Lampa, Chile</span>
        </div>
        <p className="text-xs text-gray-300">Una capa de experiencia encima del sistema público</p>
      </div>

    </div>
  )
}
