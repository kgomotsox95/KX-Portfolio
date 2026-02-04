
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 flex flex-col items-center text-center">
      <div className="animate-float mb-8 relative">
        <div className="absolute inset-0 bg-custom-gradient rounded-full blur-2xl opacity-20"></div>
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-white shadow-xl relative z-10 bg-white flex items-center justify-center">
          <span className="text-6xl md:text-8xl font-black bg-clip-text text-transparent bg-custom-gradient">
            KX
          </span>
        </div>
      </div>

      <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
        Hi, I'm <span className="bg-clip-text text-transparent bg-custom-gradient">Kgomotso Xaba</span>
      </h1>
      
      <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
        Motivated IT Professional with a passion for continuous learning, 
        professional growth, and building impactful digital experiences.
      </p>

      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 px-4">
        <a 
          href="#contact" 
          className="px-8 py-4 bg-purple-600 text-white rounded-2xl font-bold shadow-lg shadow-purple-200 transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
        >
          Work With Me
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
        <a 
          href="file:///C:/Users/CAPACITI-JHB/Downloads/KgomotsoXaba_Capaciti-CV.pdf"
          download="Kgomotso.Xaba_CV_2026.pdf"
          className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Resume
        </a>
        <a 
          href="#projects" 
          className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold shadow-sm transition-all hover:bg-slate-50 active:scale-95"
        >
          View My Projects
        </a>
      </div>
    </div>
  );
};

export default Hero;
