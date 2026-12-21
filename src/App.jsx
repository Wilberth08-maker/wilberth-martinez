import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/layout/ScrollToTop.jsx'

// Carga dividida por ruta: quien abre /asesorias (familias, datos móviles) no descarga
// el Canvas, el HUD ni los proyectos del portafolio, y viceversa.
const Home = lazy(() => import('./pages/Home.jsx'))
const Asesorias = lazy(() => import('./pages/Asesorias.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  return (
    <>
      <ScrollToTop />
      {/* Fondo liso mientras llega el fragmento de la página (suele ser una fracción de segundo). */}
      <Suspense fallback={<div className="cad-grid min-h-dvh" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/asesorias" element={<Asesorias />} />
          {/* Atajo del QR del flyer. En producción lo resuelve vercel.json (con UTM); este es el respaldo en desarrollo. */}
          <Route path="/flyer" element={<Navigate to="/asesorias?utm_source=flyer&utm_medium=qr" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}
