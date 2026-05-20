import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Calendar, Clock, MapPin, Plus,
  CheckCircle, AlertCircle, XCircle,
  ChevronRight, FileText,
} from 'lucide-react'
import { appointments } from '../data/mockData'

const TABS = [
  { id: 'upcoming', label: 'Próximas'  },
  { id: 'past',     label: 'Realizadas' },
]

const STATUS = {
  confirmed: {
    label:     'Confirmada',
    className: 'bg-green-100 text-green-700',
    bar:       'bg-green-500',
    Icon:      CheckCircle,
    iconClass: 'text-green-500',
  },
  pending: {
    label:     'Por confirmar',
    className: 'bg-amber-100 text-amber-700',
    bar:       'bg-amber-400',
    Icon:      AlertCircle,
    iconClass: 'text-amber-500',
  },
  completed: {
    label:     'Realizada',
    className: 'bg-gray-100 text-gray-500',
    bar:       'bg-gray-200',
    Icon:      CheckCircle,
    iconClass: 'text-gray-400',
  },
  cancelled: {
    label:     'Cancelada',
    className: 'bg-red-100 text-red-600',
    bar:       'bg-red-400',
    Icon:      XCircle,
    iconClass: 'text-red-400',
  },
}

function AppointmentCard({ appointment }) {
  const status = STATUS[appointment.status] || STATUS.pending
  const { Icon } = status

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      {/* Colored top bar */}
      <div className={`h-1 ${status.bar}`} />

      <div className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between mb-3 gap-2">
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900 leading-tight">{appointment.specialty}</p>
            <p className="text-gray-400 text-sm mt-0.5">{appointment.doctor}</p>
          </div>
          <span className={`flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${status.className}`}>
            <Icon className={`w-3 h-3 ${status.iconClass}`} />
            {status.label}
          </span>
        </div>

        {/* Date / time row */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-teal-500" />
            <span className="font-medium">{appointment.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-teal-500" />
            <span className="font-medium">{appointment.time}</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 mt-2">
          <MapPin className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
          <span className="text-xs text-gray-400 truncate">{appointment.center}</span>
        </div>

        {/* Notes */}
        {appointment.notes && (
          <div className="mt-3 bg-gray-50 rounded-xl px-3 py-2">
            <p className="text-xs text-gray-500 leading-relaxed">{appointment.notes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
          <span className="text-xs text-gray-300 font-mono">{appointment.code}</span>
          {appointment.status !== 'completed' && (
            <button className="text-xs text-red-400 font-semibold hover:text-red-600 transition-colors">
              Cancelar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function MyAppointments() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('upcoming')

  const upcoming = appointments.filter(a => a.status !== 'completed')
  const past      = appointments.filter(a => a.status === 'completed')
  const list      = tab === 'upcoming' ? upcoming : past

  return (
    <div className="space-y-5">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Mis citas</h2>
        <button
          onClick={() => navigate('/agendar')}
          className="flex items-center gap-1.5 bg-teal-600 text-white text-sm font-semibold px-3 py-2 rounded-xl hover:bg-teal-700 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Nueva hora
        </button>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              tab === t.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {t.label}
            {t.id === 'upcoming' && upcoming.length > 0 && (
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                tab === 'upcoming'
                  ? 'bg-teal-100 text-teal-700'
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {upcoming.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── List ── */}
      {list.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-7 h-7 text-gray-300" />
          </div>
          <p className="text-gray-500 font-medium">
            No tienes citas {tab === 'upcoming' ? 'próximas' : 'realizadas'}
          </p>
          <p className="text-gray-400 text-sm mt-1">
            {tab === 'upcoming' ? 'Agenda una consulta cuando la necesites' : 'Aquí aparecerán tus citas pasadas'}
          </p>
          {tab === 'upcoming' && (
            <button
              onClick={() => navigate('/agendar')}
              className="mt-4 inline-flex items-center gap-1.5 text-teal-600 font-semibold text-sm hover:underline"
            >
              Agendar una cita <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {list.map(a => <AppointmentCard key={a.id} appointment={a} />)}
        </div>
      )}
    </div>
  )
}
