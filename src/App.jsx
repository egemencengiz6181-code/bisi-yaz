import { useEffect, useState } from 'react'
import { Link, Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import { getMeta } from './seo'
import { LangProvider, useLang } from './LangContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Locations from './components/Locations'
import Features from './components/Features'
import Activities from './components/Activities'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import RegistrationModal from './components/RegistrationModal'
import CampusPage from './pages/CampusPage'
import BahcesehirPage from './pages/BahcesehirPage'

function MainPage() {
  const [modalOpen, setModalOpen] = useState(false)
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar onOpenModal={() => setModalOpen(true)} />
      <Hero onOpenModal={() => setModalOpen(true)} />
      {/* Mobile-only promo video */}
      <div className="block md:hidden w-full bg-black">
        <video
          src="/video/bis anasayfa.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full object-cover"
        />
      </div>
      <RegistrationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <Locations />
      <Features />
      <Activities />
      <Gallery />
      <FAQ />
      <Footer onOpenModal={() => setModalOpen(true)} />
    </div>
  )
}

function NotFound() {
  const { lang, to } = useLang()
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-3xl font-black text-[#233256]">{lang === 'tr' ? 'Sayfa bulunamadı' : 'Page not found'}</h1>
      <Link to={to('/')} className="px-8 py-3 rounded-full bg-[#2D5A3F] text-white font-bold">
        {lang === 'tr' ? 'Anasayfaya dön' : 'Back to home'}
      </Link>
    </main>
  )
}

/* Keeps title, language and scroll position right when navigating without a page load */
function RouteEffects() {
  const { pathname, hash, state } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    const { lang, title, description } = getMeta(pathname)
    document.documentElement.lang = lang
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [pathname])

  useEffect(() => {
    if (navigationType === 'POP' || state?.keepScroll) return
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, state, navigationType])

  return null
}

const pageRoutes = (
  <>
    <Route index element={<MainPage />} />
    <Route path="bahcesehir" element={<BahcesehirPage />} />
    <Route path="camlica" element={<CampusPage key="camlica" campusId="camlica" />} />
    <Route path="alkent" element={<CampusPage key="alkent" campusId="alkent" />} />
  </>
)

export default function App() {
  return (
    <LangProvider>
      <RouteEffects />
      <Routes>
        <Route path="/">{pageRoutes}</Route>
        <Route path="/tr">{pageRoutes}</Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </LangProvider>
  )
}
