import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import MinistriesSection from "./components/MinistriesSection";
import SermonSection from "./components/SermonSection";
import GiveSection from "./components/GiveSection";
import Footer from "./components/Footer";
import PlanVisitModal from "./components/PlanVisitModal";

// Pages
import JesusPage from "./pages/JesusPage";
import AboutPage from "./pages/AboutPage";
import VisionPage from "./pages/VisionPage";
import PastorsMessagePage from "./pages/PastorsMessagePage";
import EventsPage from "./pages/EventsPage";
import SydneyLocationPage from "./pages/SydneyLocationPage";
import ContactPage from "./pages/ContactPage";
import LeadershipPage from "./pages/LeadershipPage";
import ConnectGroupsPage from "./pages/ConnectGroupsPage";
import LSCKidsPage from "./pages/LSCKidsPage";
import LSCWomenPage from "./pages/LSCWomenPage";
import SanctuaryYouthPage from "./pages/SanctuaryYouthPage";

function HomePage({ onPlanVisit }) {
  return (
    <>
      <Hero onPlanVisit={onPlanVisit} />
      <AboutSection />
      <MinistriesSection />
      <SermonSection />
      <GiveSection />
    </>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

function AppContent() {
  const [isPlanVisitOpen, setIsPlanVisitOpen] = useState(false);

  const openPlanVisit = () => setIsPlanVisitOpen(true);
  const closePlanVisit = () => setIsPlanVisitOpen(false);

  return (
    <div className="App" data-testid="app-container">
      <ScrollToTop />
      <Navigation onPlanVisit={openPlanVisit} />
      
      <main>
        <Routes>
          <Route path="/" element={<HomePage onPlanVisit={openPlanVisit} />} />
          <Route path="/jesus" element={<JesusPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/vision" element={<VisionPage />} />
          <Route path="/pastors-message" element={<PastorsMessagePage />} />
          <Route path="/leadership" element={<LeadershipPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/sydney" element={<SydneyLocationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/connect-groups" element={<ConnectGroupsPage />} />
          <Route path="/lsc-kids" element={<LSCKidsPage />} />
          <Route path="/lsc-women" element={<LSCWomenPage />} />
          <Route path="/sanctuary-youth" element={<SanctuaryYouthPage />} />
        </Routes>
      </main>
      
      <Footer />
      
      <PlanVisitModal 
        isOpen={isPlanVisitOpen} 
        onClose={closePlanVisit} 
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
