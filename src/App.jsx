import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './common/Navbar'
import Footer from './common/Footer'

import HomeMain from './components/HomeMain'

import PlatformOverview from './pages/platform/PlatformOverview'
import Features from './pages/platform/Features'
import HowItWorks from './pages/platform/HowItWorks'

import Tenants from './pages/solutions/Tenants'
import Landlords from './pages/solutions/Landlords'
import Agents from './pages/solutions/Agents'

import RentalManagement from './pages/applications/RentalManagement'
import PropertySales from './pages/applications/PropertySales'
import Bidding from './pages/applications/Bidding'

import HelpCenter from './pages/resources/HelpCenter'
import FAQs from './pages/resources/FAQs'
import Guides from './pages/resources/Guides'

import Company from './pages/about/Company'
import Contact from './pages/about/Contact'
import TalkToOurTeam from './pages/about/TalkToOurTeam'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<HomeMain />} />


        <Route path="/platform" element={<PlatformOverview />} />
        <Route path="/platform/features" element={<Features />} />
        <Route path="/platform/how-it-works" element={<HowItWorks />} />
        
        <Route path="/solutions/tenants" element={<Tenants />} />
        <Route path="/solutions/landlords" element={<Landlords />} />
        <Route path="/solutions/agents" element={<Agents />} />

        <Route path="/applications/rental-management" element={<RentalManagement />} />
        <Route path="/applications/property-sales" element={<PropertySales />} />
        <Route path="/applications/bidding" element={<Bidding />} />

        <Route path="/resources/help-center" element={<HelpCenter />} />
        <Route path="/resources/faqs" element={<FAQs />} />
        <Route path="/resources/guides" element={<Guides />} />

        <Route path="/about/company" element={<Company />} />
        <Route path="/about/contact" element={<Contact />} />
        <Route path="/about/talktoourteam" element={<TalkToOurTeam />} />


      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App