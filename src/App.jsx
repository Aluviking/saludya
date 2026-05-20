import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import BookAppointment from './pages/BookAppointment'
import MyAppointments from './pages/MyAppointments'
import QueueStatus from './pages/QueueStatus'
import Exams from './pages/Exams'
import Profile from './pages/Profile'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/agendar"    element={<BookAppointment />} />
        <Route path="/mis-citas"  element={<MyAppointments />} />
        <Route path="/mi-turno"   element={<QueueStatus />} />
        <Route path="/examenes"   element={<Exams />} />
        <Route path="/perfil"     element={<Profile />} />
        <Route path="*"           element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
