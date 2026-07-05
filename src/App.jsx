import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Pricing from './components/Pricing';
import Notice from './components/Notice';
import Schedule from './components/Schedule';
import Showcase from './components/Showcase';
import WhyStudents from './components/WhyStudents';
import Mentors from './components/Mentors';
import ChoiceBanner from './components/ChoiceBanner';
import Difference from './components/Difference';
import Parking from './components/Parking';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <div className="app-shell">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Intro />
        <Pricing />
        <Notice />
        <Schedule />
        <Showcase />
        <WhyStudents />
        <Mentors />
        <ChoiceBanner />
        <Difference />
        <Parking />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

export default App;
