// ============================================================
// MOCK DATA — SaludYa Lampa
// Datos ficticios para prototipo UI
// ============================================================

export const currentUser = {
  name: 'María González',
  firstName: 'María',
  rut: '12.345.678-9',
  fonasa: 'A',
  phone: '+56 9 8765 4321',
  birthDate: '15/03/1968',
  age: 57,
  address: 'Pasaje Las Dalias 234, Lampa',
  avatar: 'MG',
  conditions: ['Hipertensión arterial', 'Diabetes tipo 2'],
  medications: [
    { name: 'Metformina 850mg', frequency: 'Dos veces al día', lastRenewal: 'Abr 2025' },
    { name: 'Losartán 50mg', frequency: 'Una vez al día', lastRenewal: 'Abr 2025' },
    { name: 'Atorvastatina 20mg', frequency: 'Una vez al día (noche)', lastRenewal: 'Mar 2025' },
  ],
}

export const centers = [
  {
    id: 'cesfam-bauza',
    name: 'CESFAM Bauza Frau',
    shortName: 'Bauza Frau',
    address: 'Av. Principal 1234, Lampa',
    phone: '+56 2 2345 6789',
    type: 'CESFAM',
    hours: 'Lun–Vie: 8:00–17:00',
    distance: '1.2 km',
  },
  {
    id: 'cesfam-jp2',
    name: 'CESFAM Juan Pablo II',
    shortName: 'Juan Pablo II',
    address: 'Calle Norte 567, Lampa',
    phone: '+56 2 2345 6790',
    type: 'CESFAM',
    hours: 'Lun–Vie: 8:00–17:00',
    distance: '3.8 km',
  },
  {
    id: 'cesfam-batuco',
    name: 'CESFAM Batuco',
    shortName: 'Batuco',
    address: 'Camino Real 89, Batuco',
    phone: '+56 2 2345 6791',
    type: 'CESFAM',
    hours: 'Lun–Vie: 8:00–17:00',
    distance: '7.5 km',
  },
  {
    id: 'sapu',
    name: 'SAPU Comunal',
    shortName: 'SAPU',
    address: 'Av. Principal 1234, Lampa',
    phone: '+56 2 2345 6792',
    type: 'Urgencia',
    hours: '24 horas',
    distance: '1.2 km',
  },
]

export const specialties = [
  { id: 'medicina-general', name: 'Medicina General', icon: '🩺', description: 'Consulta médica general' },
  { id: 'pediatria', name: 'Pediatría', icon: '👶', description: 'Niños hasta 15 años' },
  { id: 'ginecologia', name: 'Ginecología', icon: '🌸', description: 'Salud femenina' },
  { id: 'salud-mental', name: 'Salud Mental', icon: '🧠', description: 'Psicología y psiquiatría' },
  { id: 'nutricion', name: 'Nutrición', icon: '🥗', description: 'Alimentación y peso' },
  { id: 'enfermeria', name: 'Enfermería', icon: '💉', description: 'Curaciones y vacunas' },
]

export const doctors = {
  'medicina-general': [
    { id: 'dr-munoz', name: 'Dr. Carlos Muñoz', role: 'Médico General', available: true, rating: 4.8 },
    { id: 'dra-garcia', name: 'Dra. Ana García', role: 'Médico General', available: true, rating: 4.9 },
    { id: 'dr-perez', name: 'Dr. Roberto Pérez', role: 'Médico General', available: false, rating: 4.6 },
  ],
  'pediatria': [
    { id: 'dra-mora', name: 'Dra. Claudia Mora', role: 'Pediatra', available: true, rating: 4.9 },
    { id: 'dr-silva', name: 'Dr. Hernán Silva', role: 'Pediatra', available: true, rating: 4.7 },
  ],
  'ginecologia': [
    { id: 'dra-castro', name: 'Dra. Valeria Castro', role: 'Ginecóloga', available: true, rating: 4.8 },
  ],
  'salud-mental': [
    { id: 'ps-rojas', name: 'Ps. Alejandro Rojas', role: 'Psicólogo', available: true, rating: 4.7 },
    { id: 'ps-vega', name: 'Ps. Carmen Vega', role: 'Psicóloga', available: false, rating: 4.9 },
  ],
  'nutricion': [
    { id: 'nut-soto', name: 'Dra. Paula Soto', role: 'Nutricionista', available: true, rating: 4.8 },
  ],
  'enfermeria': [
    { id: 'enf-torres', name: 'Enf. Marcela Torres', role: 'Enfermera', available: true, rating: 4.9 },
    { id: 'enf-diaz', name: 'Enf. Luis Díaz', role: 'Enfermero', available: true, rating: 4.7 },
  ],
}

export const appointments = [
  {
    id: '001',
    center: 'CESFAM Bauza Frau',
    specialty: 'Medicina General',
    doctor: 'Dr. Carlos Muñoz',
    date: '22 de mayo',
    fullDate: '22/05/2025',
    time: '09:30',
    status: 'confirmed',
    code: 'CIT-20250522-001',
    type: 'control',
    notes: 'Control de presión y glicemia',
  },
  {
    id: '002',
    center: 'CESFAM Juan Pablo II',
    specialty: 'Nutrición',
    doctor: 'Dra. Paula Soto',
    date: '28 de mayo',
    fullDate: '28/05/2025',
    time: '11:00',
    status: 'pending',
    code: 'CIT-20250528-002',
    type: 'control',
    notes: 'Primera consulta nutricional',
  },
  {
    id: '003',
    center: 'CESFAM Bauza Frau',
    specialty: 'Salud Mental',
    doctor: 'Ps. Alejandro Rojas',
    date: '5 de abril',
    fullDate: '05/04/2025',
    time: '10:00',
    status: 'completed',
    code: 'CIT-20250405-003',
    type: 'consulta',
    notes: '',
  },
]

export const exams = [
  {
    id: 'ex001',
    name: 'Hemograma completo',
    center: 'CESFAM Bauza Frau',
    date: '20 de mayo',
    fullDate: '20/05/2025',
    time: '08:00',
    status: 'confirmed',
    code: 'EXA-20250520-001',
    preparation: 'Ayunas de 8 horas mínimo',
    requestedBy: 'Dr. Carlos Muñoz',
  },
  {
    id: 'ex002',
    name: 'Perfil lipídico',
    center: 'CESFAM Bauza Frau',
    date: '20 de mayo',
    fullDate: '20/05/2025',
    time: '08:00',
    status: 'confirmed',
    code: 'EXA-20250520-002',
    preparation: 'Ayunas de 12 horas',
    requestedBy: 'Dr. Carlos Muñoz',
  },
  {
    id: 'ex003',
    name: 'ECG — Electrocardiograma',
    center: 'CESFAM Juan Pablo II',
    date: '3 de marzo',
    fullDate: '03/03/2025',
    time: '10:30',
    status: 'completed',
    code: 'EXA-20250303-003',
    preparation: 'Sin preparación especial',
    requestedBy: 'Dra. Ana García',
  },
]

export const queueData = {
  number: 'B-047',
  center: 'CESFAM Bauza Frau',
  specialty: 'Medicina General',
  doctor: 'Dr. Carlos Muñoz',
  currentNumber: 'B-038',
  peopleAhead: 9,
  estimatedWait: 45,
  status: 'waiting',
  position: 9,
  assignedAt: '08:12',
  appointmentTime: '09:30',
}

export const availableDates = [
  { day: 'Lun', date: '19', month: 'mayo', full: '19 de mayo' },
  { day: 'Mar', date: '20', month: 'mayo', full: '20 de mayo' },
  { day: 'Mié', date: '21', month: 'mayo', full: '21 de mayo' },
  { day: 'Jue', date: '22', month: 'mayo', full: '22 de mayo' },
  { day: 'Vie', date: '23', month: 'mayo', full: '23 de mayo' },
]

export const timeSlots = [
  '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30',
]

export const notifications = [
  {
    id: 'n1',
    type: 'reminder',
    title: 'Tu cita es mañana',
    body: 'Medicina General — 09:30 — CESFAM Bauza Frau',
    time: 'Hace 2 horas',
    read: false,
  },
  {
    id: 'n2',
    type: 'exam',
    title: 'Exámenes confirmados',
    body: 'Hemograma y perfil lipídico — 20 de mayo a las 08:00',
    time: 'Ayer',
    read: true,
  },
  {
    id: 'n3',
    type: 'queue',
    title: 'Tu turno se acerca',
    body: 'Quedan 3 personas antes de ti en CESFAM Bauza Frau',
    time: '3 días',
    read: true,
  },
]
