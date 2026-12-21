import { Navigate, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/layout/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import Asesorias from './pages/Asesorias.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/asesorias" element={<Asesorias />} />
        {/* Atajo del QR del flyer. En producción lo resuelve vercel.json (con UTM); este es el respaldo en desarrollo. */}
        <Route path="/flyer" element={<Navigate to="/asesorias?utm_source=flyer&utm_medium=qr" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
