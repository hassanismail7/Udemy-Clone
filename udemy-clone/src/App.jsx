import Navbar from "./components/Navbar.jsx";
import HeroBanner from "./components/HeroBanner.jsx";
import SkillsStrip from "./components/SkillsStrip.jsx";
import AiBanner from "./components/AiBanner.jsx";
import CoursesSection from "./components/CoursesSection.jsx";
import TrustedCompanies from "./components/TrustedCompanies.jsx";

function App() {
  return (
    <div className="app">
      <Navbar />
      <HeroBanner />
      <SkillsStrip />
      <AiBanner />
      <CoursesSection />
      <TrustedCompanies />
    </div>
  );
}

export default App;
