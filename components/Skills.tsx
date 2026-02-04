
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const technicalSkills = SKILLS.filter(s => s.category === 'Technical');
  const softSkills = SKILLS.filter(s => s.category === 'Soft');

  return (
    <div>
      <h2 className="text-3xl font-bold mb-12 text-center">My Expertise</h2>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold mb-6 text-purple-600 flex items-center gap-2">
            <span>Technical Skills</span>
            <div className="h-px flex-1 bg-purple-100"></div>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {technicalSkills.map((skill, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-purple-50 transition-colors group">
                <span className="text-2xl group-hover:scale-125 transition-transform">{skill.icon}</span>
                <span className="text-slate-700 font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold mb-6 text-orange-600 flex items-center gap-2">
            <span>Soft Skills</span>
            <div className="h-px flex-1 bg-orange-100"></div>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {softSkills.map((skill, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-orange-50 transition-colors group">
                <span className="text-2xl group-hover:scale-125 transition-transform">{skill.icon}</span>
                <span className="text-slate-700 font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
