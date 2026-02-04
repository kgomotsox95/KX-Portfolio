
import React from 'react';
import { INTERNSHIPS } from '../constants';

const Experience: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-12 text-center">Internships & Roles</h2>
      
      <div className="space-y-8">
        {INTERNSHIPS.map((exp, idx) => (
          <div key={idx} className="flex gap-6 relative group">
            {idx !== INTERNSHIPS.length - 1 && (
              <div className="absolute top-12 left-6 bottom-0 w-px bg-slate-200 hidden sm:block"></div>
            )}
            
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex-shrink-0 flex items-center justify-center text-white font-bold shadow-lg z-10">
              {idx + 1}
            </div>
            
            <div className="flex-1 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group-hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{exp.company}</h3>
                  <p className="text-purple-600 font-medium">{exp.role}</p>
                </div>
                <span className="mt-2 sm:mt-0 px-4 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-medium">
                  {exp.period}
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Focused on delivering high-quality tech support, managing office ecosystems, and assisting in large-scale system migrations. Developed a strong foundation in professional IT environments.
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <a 
          href="file:///C:/Users/CAPACITI-JHB/Downloads/KgomotsoXaba_Capaciti-CV.pdf"
          download="Kgomotso.Xaba_CV_2026.pdf"
          className="inline-flex items-center gap-2 px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl transition-all hover:scale-105 active:scale-95 group"
        >
          <svg className="w-6 h-6 group-hover:animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Full CV
        </a>
      </div>
    </div>
  );
};

export default Experience;
