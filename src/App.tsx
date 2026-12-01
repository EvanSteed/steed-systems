import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Assessment from './pages/Assessment'
import Contact from './pages/Contact'
import WebsiteOffer from './pages/WebsiteOffer'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/website-offer" element={<WebsiteOffer />} />
        <Route path="/about" element={<About />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}
