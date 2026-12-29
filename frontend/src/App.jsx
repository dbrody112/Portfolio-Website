import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Pfizer from './pages/experiences/Pfizer';

import PortfolioAssistant from './components/PortfolioAssistant';
import PrinceWilliamCounty from './pages/experiences/PrinceWilliamCounty';
import AlarmTriage from './pages/projects/AlarmTriage';
import DistributionBasedImputation from './pages/projects/DistributionBasedImputation';
import CosineOHEMLossExploration from './pages/projects/CosineOHEMLossExploration';
import DrugRepurposing from './pages/projects/DrugRepurposing';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/experience/pfizer" element={<Pfizer />} />
          <Route path ="/experience/prince-william-county" element={<PrinceWilliamCounty />} />
          <Route path="/projects/alarm-triage" element={<AlarmTriage />} />
          <Route path="/projects/ehr_data_imputation" element={<DistributionBasedImputation />} />
          <Route path="/projects/confidence_levels" element={<CosineOHEMLossExploration />} />
          <Route path="/projects/drugrepurposing" element={<DrugRepurposing />} />

        </Routes>

        <PortfolioAssistant />

      </div>
    </BrowserRouter>
  );
}

export default App;