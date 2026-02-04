
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Background blobs for aesthetics */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-96 h-96 bg-purple-400 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-orange-300 rounded-full blur-[100px]"></div>
        <div className="absolute top-[40%] right-[20%] w-72 h-72 bg-pink-300 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[5%] left-[15%] w-64 h-64 bg-green-300 rounded-full blur-[100px]"></div>
      </div>

      <Navbar activeSection={activeSection} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <section id="home">
          <Hero />
        </section>
        
        <section id="about" className="py-24">
          <About />
        </section>

        <section id="skills" className="py-24">
          <Skills />
        </section>

        <section id="experience" className="py-24">
          <Experience />
        </section>

        <section id="projects" className="py-24">
          <Projects />
        </section>

        <section id="contact" className="py-24">
          <Contact />
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400">© {new Date().getFullYear()} Kgomotso Xaba. Built with Passion & AI.</p>
        </div>
      </footer>

      <AIChat />
    </div>
  );
};

export default App;
