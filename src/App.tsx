import { AboutAndSkills } from './components/AboutAndSkills';
import { ContactSection } from './components/ContactSection';
import { EducationAndInterests } from './components/EducationAndInterests';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { Navbar } from './components/Navbar';
import { useScrollSpy } from './hooks/useScrollSpy';
import type { NavSectionId } from './types/portfolio.types';

const OBSERVED_SECTIONS: NavSectionId[] = [
  'impact',
  'about',
  'competencies',
  'experience',
  'education',
  'contact',
];

export function App() {
  const activeSection = useScrollSpy(OBSERVED_SECTIONS, 'about');

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white text-[#334155]">
      <Navbar activeSection={activeSection} onPrintResume={handlePrintResume} />
      <main>
        <Hero onPrintResume={handlePrintResume} />
        <MetricsStrip />
        <AboutAndSkills />
        <ExperienceTimeline />
        <EducationAndInterests />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
