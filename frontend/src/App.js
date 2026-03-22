import { useState } from "react";
import "@/App.css";

import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import MinistriesSection from "./components/MinistriesSection";
import SermonSection from "./components/SermonSection";
import GiveSection from "./components/GiveSection";
import Footer from "./components/Footer";
import PlanVisitModal from "./components/PlanVisitModal";

function App() {
  const [isPlanVisitOpen, setIsPlanVisitOpen] = useState(false);

  const openPlanVisit = () => setIsPlanVisitOpen(true);
  const closePlanVisit = () => setIsPlanVisitOpen(false);

  return (
    <div className="App" data-testid="app-container">
      <Navigation onPlanVisit={openPlanVisit} />
      
      <main>
        <Hero onPlanVisit={openPlanVisit} />
        <AboutSection />
        <MinistriesSection />
        <SermonSection />
        <GiveSection />
      </main>
      
      <Footer />
      
      <PlanVisitModal 
        isOpen={isPlanVisitOpen} 
        onClose={closePlanVisit} 
      />
    </div>
  );
}

export default App;
