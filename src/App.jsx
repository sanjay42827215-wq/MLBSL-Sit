import { Routes, Route } from 'react-router-dom'
import About from './pages/About.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Introduction from './pages/Introduction.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import ProjectParent from './components/projects/ProjectParent.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Fotter from './components/Fotter/Fotter.jsx'
import ScrollToTop from './components/scroll/scroll.jsx'
import SocialIcons from './components/Floating Social Icons/SocialIcons.jsx'
import Branches from './pages/Branches.jsx'
import Bashrate from './pages/Bashrate.jsx'
import NoticePopup from './components/updates/NoticePopup.jsx'
import NoticeTickerShowcase from './pages/NoticeTickerShowcase.jsx'
import OrganizationalStructure from './pages/OrganizationalStructure.jsx'
import MissionVisionGoals from './pages/MissionVisionGoals.jsx'
import LoanProducts from './pages/LoanProducts.jsx'
import SavingsProducts from './pages/SavingsProducts.jsx'




function App() {
  return (
    <>
      <Navbar />
      <NoticePopup />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/about us" element={<About />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/about-us/introduction" element={<Introduction />} />
        <Route path="/about-us/mission-vision-goal" element={<MissionVisionGoals />} />
        <Route path="/about-us/organizational-structure" element={<OrganizationalStructure />} />
        <Route path="/projects" element={<ProjectParent />} />
        <Route path="/product/loan" element={<LoanProducts />} />
        <Route path="/product/saving" element={<SavingsProducts />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/bashrate" element={<Bashrate />} />
        <Route path="/notice-ticker-showcase" element={<NoticeTickerShowcase />} />
      </Routes>
      <SocialIcons />
     
      
      <Fotter />
    </>
  )
}

export default App