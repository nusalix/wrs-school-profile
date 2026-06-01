import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import FloatingCTA from './components/FloatingCTA'
import Home from './pages/Home'
import Profil from './pages/Profil'
import GuruStaf from './pages/GuruStaf'
import JenjangDetail from './pages/JenjangDetail'
import PPDB from './pages/PPDB'
import Berita from './pages/Berita'
import Galeri from './pages/Galeri'
import Kontak from './pages/Kontak'
import NotFound from './pages/NotFound'

function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.main>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/profil" element={<Page><Profil /></Page>} />
          <Route path="/guru" element={<Page><GuruStaf /></Page>} />
          <Route path="/jenjang/:slug" element={<Page><JenjangDetail /></Page>} />
          <Route path="/ppdb" element={<Page><PPDB /></Page>} />
          <Route path="/berita" element={<Page><Berita /></Page>} />
          <Route path="/galeri" element={<Page><Galeri /></Page>} />
          <Route path="/kontak" element={<Page><Kontak /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <FloatingCTA />
    </>
  )
}
