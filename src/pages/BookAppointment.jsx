import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, Check,
  MapPin, Stethoscope, User, Calendar,
  CheckCircle, Star, AlertCircle,
} from 'lucide-react'
import { centers, specialties, doctors, availableDates, timeSlots } from '../data/mockData'

// Steps definition
const STEPS = [
  { id: 1, label: 'Centro',       icon: MapPin       },
  { id: 2, label: 'Especialidad', icon: Stethoscope  },
  { id: 3, label: 'Profesional',  icon: User         },
  { id: 4, label: 'Fecha y hora', icon: Calendar     },
  { id: 5, label: 'Confirmar',    icon: Check        },
]

// ── Step 1: Select Center ────────────────────────────────────
function StepCenter({ value, onChange }) {
  return (
    <div>
      <h3 className="text-lg font-bold text-gray-900">¿A qué centro vas?</h3>
      <p className="text-gray-400 text-sm mt-1 mb-5">
        Elige el establecimiento más cercano a tu casa
      </p>
      <div className="space-y-3">
        {centers.map(center => {
          const selected = value?.id === center.id
          return (
            <button
              key={center.id}
              onClick={() => onChange(center)}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-150 ${
                selected
                  ? 'border-teal-600 bg-teal-50 shadow-sm'
                  : 'border-gray-100 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  selected ? 'bg-teal-600' : 'bg-gray-100'
                }`}>
                  <MapPin className={`w-5 h-5 ${selected ? 'text-white' : 'text-gray-400'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-sm ${selected ? 'text-teal-800' : 'text-gray-900'}`}>
                    {center.name}
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5 truncate">{center.address}</p>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      center.type === 'Urgencia'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {center.type}
                    </span>
                    <span className="text-xs text-gray-400">{center.hours}</span>
                    <span className="text-xs text-teal-600 font-medium">{center.distance}</span>
                  </div>
                </div>
                {selected && (
                  <div className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── Step 2: Select Specialty ─────────────────────────────────
function StepSpecialty({ value, onChange }) {
  return (
    <div>
      <h3 className="text-lg font-bold text-gray-900">¿Qué tipo de atención necesitas?</h3>
      <p className="text-gray-400 text-sm mt-1 mb-5">
        Elige la especialidad que buscas
      </p>
      <div className="grid grid-cols-2 gap-3">
        {specialties.map(s => {
          const selected = value?.id === s.id
          return (
            <button
              key={s.id}
              onClick={() => onChange(s)}
              className={`p-4 rounded-2xl border-2 text-left transition-all duration-150 ${
                selected
                  ? 'border-teal-600 bg-teal-50'
                  : 'border-gray-100 bg-white hover:border-gray-300'
              }`}
            >
              <div className="text-3xl mb-2.5">{s.icon}</div>
              <p className={`font-semibold text-sm leading-tight ${
                selected ? 'text-teal-800' : 'text-gray-900'
              }`}>
                {s.name}
              </p>
              <p className="text-gray-400 text-xs mt-1">{s.description}</p>
              {selected && (
                <div className="flex items-center gap-1 mt-2 text-teal-600">
                  <Check className="w-3 h-3" />
                  <span className="text-xs font-medium">Seleccionado</span>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── Step 3: Select Doctor ────────────────────────────────────
function StepDoctor({ specialty, center, value, onChange }) {
  const doctorList = doctors[specialty?.id] || []
  return (
    <div>
      <h3 className="text-lg font-bold text-gray-900">¿Con quién quieres atenderte?</h3>
      <p className="text-gray-400 text-sm mt-1 mb-5">
        Profesionales disponibles en {center?.shortName}
      </p>
      <div className="space-y-3">
        {doctorList.map(doc => {
          const selected = value?.id === doc.id
          const initials = doc.name.split(' ').filter((_,i) => i > 0).map(w => w[0]).join('').slice(0,2)
          return (
            <button
              key={doc.id}
              onClick={() => doc.available && onChange(doc)}
              disabled={!doc.available}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-150 ${
                !doc.available
                  ? 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                  : selected
                  ? 'border-teal-600 bg-teal-50'
                  : 'border-gray-100 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                  selected ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {initials}
                </div>
                <div className="flex-1">
                  <p className={`font-semibold text-sm ${selected ? 'text-teal-800' : 'text-gray-900'}`}>
                    {doc.name}
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5">{doc.role}</p>
                  <div className="flex items-center gap-2 mt-1">
                    {doc.available ? (
                      <>
                        <span className="flex items-center gap-0.5 text-xs text-amber-500 font-medium">
                          <Star className="w-3 h-3 fill-amber-400" />
                          {doc.rating}
                        </span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full" />
                        <span className="text-xs text-green-600 font-medium">Con horas disponibles</span>
                      </>
                    ) : (
                      <span className="text-xs text-gray-400">Sin horas disponibles</span>
                    )}
                  </div>
                </div>
                {selected && (
                  <div className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
              </div>
            </button>
          )
        })}
        {doctorList.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            <User className="w-10 h-10 mx-auto mb-2 text-gray-200" />
            <p className="text-sm">No hay profesionales registrados para esta especialidad</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Step 4: Select Date & Time ───────────────────────────────
function StepDateTime({ value, onChange }) {
  return (
    <div>
      <h3 className="text-lg font-bold text-gray-900">¿Cuándo puedes ir?</h3>
      <p className="text-gray-400 text-sm mt-1 mb-5">
        Elige el día y la hora que más te acomoden
      </p>

      {/* Date picker */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-700 mb-2">Día</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {availableDates.map(d => {
            const selected = value.date?.date === d.date
            return (
              <button
                key={d.date}
                onClick={() => onChange({ ...value, date: d, time: null })}
                className={`flex-shrink-0 flex flex-col items-center px-4 py-3 rounded-2xl border-2 min-w-[64px] transition-all ${
                  selected
                    ? 'border-teal-600 bg-teal-600 text-white'
                    : 'border-gray-100 bg-white text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className={`text-xs font-medium ${selected ? 'text-teal-200' : 'text-gray-400'}`}>
                  {d.day}
                </span>
                <span className="text-xl font-black mt-0.5">{d.date}</span>
                <span className={`text-xs ${selected ? 'text-teal-200' : 'text-gray-400'}`}>
                  {d.month}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Time picker */}
      {value.date && (
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">Hora disponible</p>
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map(time => {
              const selected = value.time === time
              return (
                <button
                  key={time}
                  onClick={() => onChange({ ...value, time })}
                  className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                    selected
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-gray-100 bg-white text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {time}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Step 5: Confirm ──────────────────────────────────────────
function StepConfirm({ sel }) {
  const rows = [
    { label: 'Centro',       value: sel.center?.name     },
    { label: 'Especialidad', value: sel.specialty?.name  },
    { label: 'Profesional',  value: sel.doctor?.name     },
    { label: 'Fecha',        value: sel.dateTime?.date?.full ? `${sel.dateTime.date.full} de 2025` : '-' },
    { label: 'Hora',         value: sel.dateTime?.time   },
  ]
  return (
    <div>
      <h3 className="text-lg font-bold text-gray-900">Revisa tu cita</h3>
      <p className="text-gray-400 text-sm mt-1 mb-5">
        Verifica que todo esté correcto antes de confirmar
      </p>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-teal-600 px-4 py-4 text-white">
          <p className="text-teal-200 text-xs font-semibold uppercase tracking-wider">Resumen de tu hora</p>
          <p className="font-black text-xl mt-0.5">{sel.specialty?.name}</p>
          <p className="text-teal-200 text-sm">{sel.specialty?.icon} {sel.specialty?.description}</p>
        </div>
        {/* Details */}
        <div className="divide-y divide-gray-50">
          {rows.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between px-4 py-3">
              <span className="text-gray-400 text-sm">{label}</span>
              <span className="font-semibold text-gray-900 text-sm text-right max-w-[55%]">{value || '—'}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-3 flex gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-amber-800 text-xs leading-relaxed">
          Si no puedes ir, avísanos con al menos <strong>24 horas de anticipación</strong> para liberar el cupo a otra persona.
        </p>
      </div>
    </div>
  )
}

// ── Confirmed screen ─────────────────────────────────────────
function ConfirmedScreen({ sel, onGoAppointments, onGoHome }) {
  return (
    <div className="flex flex-col items-center text-center space-y-5 py-4">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
        <CheckCircle className="w-11 h-11 text-green-500" />
      </div>
      <div>
        <h2 className="text-2xl font-black text-gray-900">¡Listo!</h2>
        <p className="text-gray-500 mt-1">Tu hora quedó agendada con éxito</p>
      </div>

      {/* Booking card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm w-full text-left overflow-hidden">
        <div className="bg-teal-600 px-4 py-3 text-center">
          <p className="text-teal-200 text-xs font-medium uppercase tracking-wide">Código de reserva</p>
          <p className="font-black text-teal-100 text-xl tracking-wider mt-0.5">CIT-20250522-047</p>
        </div>
        <div className="divide-y divide-gray-50">
          {[
            { label: 'Centro',      value: sel.center?.name },
            { label: 'Profesional', value: sel.doctor?.name },
            { label: 'Fecha',       value: sel.dateTime?.date?.full ? `${sel.dateTime.date.full} de 2025` : '-' },
            { label: 'Hora',        value: sel.dateTime?.time },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between px-4 py-3">
              <span className="text-gray-400 text-sm">{label}</span>
              <span className="font-semibold text-gray-900 text-sm text-right max-w-[55%]">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-400 leading-relaxed px-2">
        Te avisaremos por <strong className="text-gray-600">WhatsApp</strong> el día antes de tu cita para recordarte.
      </p>

      <div className="flex flex-col w-full gap-3 pt-2">
        <button onClick={onGoAppointments} className="btn-primary">
          Ver mis citas
        </button>
        <button onClick={onGoHome} className="btn-secondary">
          Ir al inicio
        </button>
      </div>
    </div>
  )
}

// ── Main Component ───────────────────────────────────────────
export default function BookAppointment() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [confirmed, setConfirmed] = useState(false)

  const [sel, setSel] = useState({
    center:    null,
    specialty: null,
    doctor:    null,
    dateTime:  { date: null, time: null },
  })

  const canProceed = () => {
    switch (step) {
      case 1: return !!sel.center
      case 2: return !!sel.specialty
      case 3: return !!sel.doctor
      case 4: return !!sel.dateTime?.date && !!sel.dateTime?.time
      case 5: return true
      default: return false
    }
  }

  const handleNext = () => {
    if (step < 5) setStep(s => s + 1)
    else setConfirmed(true)
  }

  const handleBack = () => {
    if (step > 1) setStep(s => s - 1)
    else navigate(-1)
  }

  if (confirmed) {
    return (
      <ConfirmedScreen
        sel={sel}
        onGoAppointments={() => navigate('/mis-citas')}
        onGoHome={() => navigate('/')}
      />
    )
  }

  return (
    <div className="space-y-5">

      {/* ── Top bar ── */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleBack}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors flex-shrink-0"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h2 className="text-xl font-bold text-gray-900">Pedir hora</h2>
      </div>

      {/* ── Step progress bar ── */}
      <div className="space-y-2">
        <div className="flex items-center">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${
                s.id < step
                  ? 'bg-teal-600 text-white'
                  : s.id === step
                  ? 'bg-teal-600 text-white ring-4 ring-teal-100'
                  : 'bg-gray-200 text-gray-400'
              }`}>
                {s.id < step ? <Check className="w-3.5 h-3.5" /> : s.id}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`h-0.5 flex-1 mx-1 transition-all ${
                  s.id < step ? 'bg-teal-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400">
          Paso {step} de {STEPS.length} — <span className="font-medium text-gray-600">{STEPS[step-1].label}</span>
        </p>
      </div>

      {/* ── Step content ── */}
      <div>
        {step === 1 && (
          <StepCenter
            value={sel.center}
            onChange={v => setSel({ ...sel, center: v })}
          />
        )}
        {step === 2 && (
          <StepSpecialty
            value={sel.specialty}
            onChange={v => setSel({ ...sel, specialty: v, doctor: null })}
          />
        )}
        {step === 3 && (
          <StepDoctor
            specialty={sel.specialty}
            center={sel.center}
            value={sel.doctor}
            onChange={v => setSel({ ...sel, doctor: v })}
          />
        )}
        {step === 4 && (
          <StepDateTime
            value={sel.dateTime}
            onChange={v => setSel({ ...sel, dateTime: v })}
          />
        )}
        {step === 5 && <StepConfirm sel={sel} />}
      </div>

      {/* ── CTA button ── */}
      <button
        onClick={handleNext}
        disabled={!canProceed()}
        className="btn-primary flex items-center justify-center gap-2"
      >
        {step === 5 ? 'Confirmar cita' : (
          <>
            Continuar
            <ChevronRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  )
}
