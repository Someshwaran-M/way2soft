import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './common/Navbar'
import Footer from './common/Footer'

import HomeMain from './components/HomeMain'
import Company from './pages/about/Company'
import Platform from './components/Platform'
import Solutions from './components/Solutions'
import Applications from './components/Application'


import HelpCenter from './pages/resources/HelpCenter'
import FAQs from './pages/resources/FAQs'
import Guides from './pages/resources/Guides'

import Contact from './pages/about/Contact'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<HomeMain />} />


        <Route path="/platform" element={<Platform />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/applications" element={<Applications />} />

        <Route path="/resources/help-center" element={<HelpCenter />} />
        <Route path="/resources/faqs" element={<FAQs />} />
        <Route path="/resources/guides" element={<Guides />} />

        <Route path="/about/company" element={<Company />} />
        
        <Route path="/about/contact" element={<Contact />} />


      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App