import { useNavigate } from 'react-router-dom'
import {
  Calendar, Clock, FlaskConical, Pill,
  ChevronRight, AlertCircle, CheckCircle,
  MapPin, Bell, Activity,
} from 'lucide-react'
import { currentUser, appointments, queueData } from '../data/mockData'

const quickActions = [
  {
    icon: Calendar,
    label: 'Pedir hora',
    description: 'Agenda tu próxima consulta',
    path: '/agendar',
    bg: 'bg-teal-50',
    iconColor: 'text-teal-600',
    border: 'border-teal-100',
  },
  {
    icon: Clock,
    label: 'Mi turno',
    description: 'Ve cuánto falta para tu atención',
    path: '/mi-turno',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    border: 'border-blue-100',
  },
  {
    icon: FlaskConical,
    label: 'Exámenes',
    description: 'Revisa o agenda exámenes',
    path: '/examenes',
    bg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    border: 'border-purple-100',
  },
  {
    icon: Pill,
    label: 'Mis citas',
    description: 'Todas tus horas médicas',
    path: '/mis-citas',
    bg: 'bg-orange-50',
    iconColor: 'text-orange-600',
    border: 'border-orange-100',
  },
]

const statusConfig = {
  confirmed: {
    label: 'Confirmada',
    className: 'bg-green-100 text-green-700',
    dotColor: 'bg-green-500',
  },
  pending: {
    label: 'Por confirmar',
    className: 'bg-amber-100 text-amber-700',
    dotColor: 'bg-amber-500',
  },
  completed: {
    label: 'Realizada',
    className: 'bg-gray-100 text-gray-500',
    dotColor: 'bg-gray-300',
  },
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Buenos días'
  if (h < 19) return 'Buenas tardes'
  return 'Buenas noches'
}

export default function Home() {
  const navigate = useNavigate()
  const nextAppointment = appointments.find(a => a.status !== 'completed')

  return (
    <div className="space-y-6">

      {/* ── Greeting ────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">{getGreeting()}</p>
          <h2 className="text-2xl font-black text-gray-900 mt-0.5">
            {currentUser.firstName} 👋
          </h2>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-700 text-xs font-semibold">
              FONASA {currentUser.fonasa}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-gray-400">
              <MapPin className="w-3 h-3" /> Lampa
            </span>
          </div>
        </div>
        <button
          onClick={() => navigate('/perfil')}
          className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-teal-200 transition-colors"
        >
          <span className="text-teal-700 font-black text-sm">{currentUser.avatar}</span>
        </button>
      </div>

      {/* ── Active Queue Banner ─────────────────────────────── */}
      <button
        onClick={() => navigate('/mi-turno')}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-4 text-white text-left hover:from-blue-700 hover:to-blue-600 transition-all active:scale-[0.98] shadow-md shadow-blue-200"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider">Turno activo</p>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="text-4xl font-black">{queueData.number}</span>
              <div>
                <p className="text-blue-100 text-sm">
                  Actual: <span className="font-bold text-white">{queueData.currentNumber}</span>
                </p>
                <p className="text-blue-200 text-xs">
                  {queueData.peopleAhead} personas · ~{queueData.estimatedWait} min
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <span className="text-blue-200 text-xs">Ver estado</span>
          </div>
        </div>
      </button>

      {/* ── Quick Actions ───────────────────────────────────── */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">¿Qué necesitas hoy?</h3>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map(({ icon: Icon, label, description, path, bg, iconColor, border }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`bg-white rounded-2xl p-4 text-left border ${border} shadow-sm hover:shadow-md transition-all duration-200 active:scale-95`}
            >
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              <p className="font-semibold text-gray-900 text-sm leading-tight">{label}</p>
              <p className="text-gray-400 text-xs mt-1 leading-tight">{description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ── Upcoming Appointment ────────────────────────────── */}
      {nextAppointment && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Tu próxima cita</h3>
            <button
              onClick={() => navigate('/mis-citas')}
              className="text-teal-600 text-sm font-medium flex items-center gap-0.5 hover:gap-1.5 transition-all"
            >
              Ver todas <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => navigate('/mis-citas')}
            className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-left hover:shadow-md transition-all"
          >
            {/* Status dot bar */}
            <div className={`h-1 -mx-4 -mt-4 mb-4 rounded-t-2xl ${
              nextAppointment.status === 'confirmed' ? 'bg-green-500' : 'bg-amber-400'
            }`} />

            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold text-gray-900">{nextAppointment.specialty}</p>
                <p className="text-gray-500 text-sm mt-0.5">{nextAppointment.doctor}</p>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                statusConfig[nextAppointment.status]?.className
              }`}>
                {statusConfig[nextAppointment.status]?.label}
              </span>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-50 pt-3">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-teal-500" />
                <span className="font-medium">{nextAppointment.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-teal-500" />
                <span className="font-medium">{nextAppointment.time}</span>
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {nextAppointment.center}
            </p>

            {nextAppointment.notes && (
              <p className="text-xs text-gray-500 mt-2 bg-gray-50 rounded-lg px-2 py-1.5">
                {nextAppointment.notes}
              </p>
            )}
          </button>
        </div>
      )}

      {/* ── Health summary ──────────────────────────────────── */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Tu salud</h3>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-4 p-4 border-b border-gray-50">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Activity className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900 text-sm">Condiciones activas</p>
              <p className="text-xs text-gray-400 mt-0.5">{currentUser.conditions.join(' · ')}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Pill className="w-5 h-5 text-teal-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900 text-sm">Medicamentos crónicos</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {currentUser.medications.length} medicamentos activos
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </div>
        </div>
      </div>

      {/* ── Tip card ────────────────────────────────────────── */}
      <div className="bg-teal-50 rounded-2xl p-4 border border-teal-100 flex gap-3">
        <Bell className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-teal-900 text-sm">Recuerda llevar tu carnet</p>
          <p className="text-teal-700 text-xs mt-1 leading-relaxed">
            Para cualquier atención necesitas tu cédula de identidad y tarjeta FONASA.
          </p>
        </div>
      </div>

    </div>
  )
}
