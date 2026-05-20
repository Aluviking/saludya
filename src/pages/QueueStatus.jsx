import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Clock, MapPin, Users, RefreshCw,
  Bell, Phone, ChevronLeft, Stethoscope,
  CheckCircle, AlertCircle,
} from 'lucide-react'
import { queueData } from '../data/mockData'

function ProgressRing({ percent }) {
  const r = 52
  const circ = 2 * Math.PI * r
  const offset = circ - (percent / 100) * circ

  return (
    <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r={r} fill="none" stroke="#e2e8f0" strokeWidth="10" />
      <circle
        cx="60" cy="60" r={r}
        fill="none"
        stroke="#0d9488"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        className="transition-all duration-700"
      />
    </svg>
  )
}

export default function QueueStatus() {
  const navigate = useNavigate()
  const [data, setData] = useState(queueData)
  const [refreshing, setRefreshing] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [notifEnabled, setNotifEnabled] = useState(false)

  const handleRefresh = () => {
    if (refreshing) return
    setRefreshing(true)
    setTimeout(() => {
      setData(prev => ({
        ...prev,
        currentNumber: 'B-039',
        peopleAhead:   Math.max(0, prev.peopleAhead - 1),
        estimatedWait: Math.max(0, prev.estimatedWait - 5),
        position:      Math.max(0, prev.position - 1),
      }))
      setLastUpdate(new Date())
      setRefreshing(false)
    }, 1200)
  }

  // Progress: 0 people ahead = 100%, 20+ = 0%
  const progressPct = Math.min(100, Math.max(0, ((20 - data.peopleAhead) / 20) * 100))
  const isAlmostReady = data.peopleAhead <= 3
  const timeStr = lastUpdate.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="space-y-5">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Mi turno</h2>
        <button
          onClick={handleRefresh}
          className={`w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm transition-all ${
            refreshing ? 'animate-spin' : 'hover:bg-gray-50'
          }`}
          title="Actualizar"
        >
          <RefreshCw className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      {/* ── Almost ready alert ── */}
      {isAlmostReady && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-center gap-3 animate-pulse">
          <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
          <p className="text-amber-800 text-sm font-medium">
            ¡Prepárate! Quedan solo {data.peopleAhead} personas antes de ti.
          </p>
        </div>
      )}

      {/* ── Main card ── */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-6 text-white shadow-lg shadow-blue-200">

        {/* Queue number + ring */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider">Tu número</p>
            <p className="text-7xl font-black mt-1 leading-none">{data.number}</p>
            <p className="text-blue-300 text-sm mt-2">
              Asignado a las {data.assignedAt}
            </p>
          </div>

          {/* Progress ring */}
          <div className="relative flex-shrink-0">
            <ProgressRing percent={progressPct} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-white text-2xl font-black leading-none">{data.peopleAhead}</p>
              <p className="text-blue-200 text-xs mt-0.5">antes</p>
            </div>
          </div>
        </div>

        {/* Current number */}
        <div className="bg-white/15 rounded-2xl p-3 mb-4 flex items-center justify-between">
          <div>
            <p className="text-blue-200 text-xs">Atendiendo ahora</p>
            <p className="text-white font-bold text-xl">{data.currentNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-blue-200 text-xs">Espera estimada</p>
            <p className="text-white font-bold text-xl">~{data.estimatedWait} min</p>
          </div>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex justify-between text-xs text-blue-200 mb-1.5">
            <span>Progreso de la fila</span>
            <span>{Math.round(progressPct)}%</span>
          </div>
          <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* ── Info card ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-4 p-4 border-b border-gray-50">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{data.center}</p>
            <p className="text-gray-400 text-xs mt-0.5">Centro de atención</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 border-b border-gray-50">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Stethoscope className="w-5 h-5 text-teal-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{data.specialty}</p>
            <p className="text-gray-400 text-xs mt-0.5">{data.doctor}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4">
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">Cita a las {data.appointmentTime}</p>
            <p className="text-gray-400 text-xs mt-0.5">Hora agendada</p>
          </div>
        </div>
      </div>

      {/* ── Last update ── */}
      <p className="text-center text-xs text-gray-400">
        Última actualización a las {timeStr}
      </p>

      {/* ── Tip: no need to wait here ── */}
      <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 flex gap-3">
        <Bell className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-teal-900 text-sm">No tienes que esperar aquí</p>
          <p className="text-teal-700 text-xs mt-1 leading-relaxed">
            Activa el aviso y te notificamos cuando queden 3 turnos antes del tuyo,
            para que tengas tiempo de llegar al centro.
          </p>
        </div>
      </div>

      {/* ── Actions ── */}
      <div className="space-y-3">
        <button
          onClick={() => setNotifEnabled(!notifEnabled)}
          className={`w-full flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl transition-all ${
            notifEnabled
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-teal-600 text-white hover:bg-teal-700'
          }`}
        >
          {notifEnabled ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Aviso por WhatsApp activado
            </>
          ) : (
            <>
              <Bell className="w-4 h-4" />
              Activar aviso por WhatsApp
            </>
          )}
        </button>
        <button className="btn-secondary flex items-center justify-center gap-2">
          <Phone className="w-4 h-4" />
          Llamar al centro
        </button>
      </div>

    </div>
  )
}
