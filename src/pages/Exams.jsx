import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FlaskConical, Calendar, Clock, MapPin,
  Plus, CheckCircle, AlertCircle, User,
  AlertTriangle,
} from 'lucide-react'
import { exams } from '../data/mockData'

const STATUS = {
  confirmed: {
    label:     'Confirmado',
    className: 'bg-green-100 text-green-700',
    bar:       'bg-green-500',
    Icon:      CheckCircle,
  },
  pending: {
    label:     'Por confirmar',
    className: 'bg-amber-100 text-amber-700',
    bar:       'bg-amber-400',
    Icon:      AlertCircle,
  },
  completed: {
    label:     'Realizado',
    className: 'bg-gray-100 text-gray-500',
    bar:       'bg-gray-200',
    Icon:      CheckCircle,
  },
}

function ExamCard({ exam, past = false }) {
  const status = STATUS[exam.status] || STATUS.pending
  const { Icon } = status

  return (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-shadow hover:shadow-md ${past ? 'opacity-70' : ''}`}>
      <div className={`h-1 ${status.bar}`} />
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
            past ? 'bg-gray-50' : 'bg-teal-50'
          }`}>
            <FlaskConical className={`w-5 h-5 ${past ? 'text-gray-400' : 'text-teal-600'}`} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900 text-sm leading-tight">{exam.name}</p>
            <span className={`inline-flex items-center gap-1 mt-1 text-xs font-semibold px-2 py-0.5 rounded-full ${status.className}`}>
              <Icon className="w-3 h-3" />
              {status.label}
            </span>
          </div>
        </div>

        {/* Date / time / location */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-teal-500" />
              <span className="font-medium">{exam.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-teal-500" />
              <span className="font-medium">{exam.time}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-xs text-gray-400 truncate">{exam.center}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-gray-300" />
            <span className="text-xs text-gray-400">Solicitado por {exam.requestedBy}</span>
          </div>
        </div>

        {/* Preparation warning */}
        {!past && exam.preparation && (
          <div className="mt-3 flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl p-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed">
              <span className="font-semibold">Preparación:</span> {exam.preparation}
            </p>
          </div>
        )}

        {/* Code */}
        <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
          <span className="text-xs text-gray-300 font-mono">{exam.code}</span>
          {!past && (
            <button className="text-xs text-red-400 font-semibold hover:text-red-600 transition-colors">
              Cancelar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Exams() {
  const navigate = useNavigate()
  const upcoming = exams.filter(e => e.status !== 'completed')
  const past      = exams.filter(e => e.status === 'completed')

  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Exámenes</h2>
        <button className="flex items-center gap-1.5 bg-teal-600 text-white text-sm font-semibold px-3 py-2 rounded-xl hover:bg-teal-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Solicitar
        </button>
      </div>

      {/* ── Info banner ── */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex gap-3">
        <FlaskConical className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-blue-900 text-sm">Exámenes de sangre</p>
          <p className="text-blue-700 text-xs mt-1 leading-relaxed">
            Para exámenes con ayuno, recuerda <strong>no comer ni beber</strong> (excepto agua)
            el tiempo indicado antes de tu hora.
          </p>
        </div>
      </div>

      {/* ── Upcoming exams ── */}
      {upcoming.length > 0 && (
        <div>
          <p className="section-title">Próximos</p>
          <div className="space-y-3">
            {upcoming.map(e => <ExamCard key={e.id} exam={e} />)}
          </div>
        </div>
      )}

      {/* ── Past exams ── */}
      {past.length > 0 && (
        <div>
          <p className="section-title">Realizados</p>
          <div className="space-y-3">
            {past.map(e => <ExamCard key={e.id} exam={e} past />)}
          </div>
        </div>
      )}

      {/* ── Empty state ── */}
      {upcoming.length === 0 && past.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FlaskConical className="w-7 h-7 text-gray-300" />
          </div>
          <p className="text-gray-500 font-medium">No tienes exámenes agendados</p>
          <p className="text-gray-400 text-sm mt-1">
            Tu médico puede solicitar exámenes en tu próxima consulta
          </p>
        </div>
      )}
    </div>
  )
}
