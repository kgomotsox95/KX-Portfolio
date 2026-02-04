
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="order-2 md:order-1">
        <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
          <span className="w-8 h-1 bg-purple-500 rounded"></span>
          About Me
        </h2>
        <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
          <p>
            I am a growth-oriented IT professional with a strong passion for professional development. 
            I've actively participated in various IT and Business Management programs to enhance my skills 
            and gain practical exposure to the tech world.
          </p>
          <p>
            My experience spans across Administration and Junior Tech roles, where I've gained hands-on 
            experience in Tech Support, Project Management, and Administration.
          </p>
          <p>
            I am enthusiastic about embracing new opportunities and am committed to growing 
            both personally and professionally.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-orange-50 border border-orange-100">
            <div className="text-orange-500 font-bold text-2xl">IT Professional</div>
            <div className="text-slate-500 text-sm">Current Focus</div>
          </div>
          <div className="p-4 rounded-2xl bg-green-50 border border-green-100">
            <div className="text-green-600 font-bold text-2xl">Growth</div>
            <div className="text-slate-500 text-sm">Core Value</div>
          </div>
        </div>
      </div>

      <div className="order-1 md:order-2 relative">
        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="text-5xl mb-6">💡</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4 italic">"Striving for excellence through continuous learning and technical adaptability."</h3>
            <p className="text-slate-500">
              My mission is to leverage my IT support foundation to solve complex problems and contribute to innovative projects that make a difference.
            </p>
            <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-4">
              <div className="w-12 h-1 bg-custom-gradient rounded"></div>
              <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Professional Mission</span>
            </div>
          </div>
        </div>
        {/* Abstract decorative elements */}
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-pink-500/10 rounded-full blur-xl"></div>
        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-orange-500/10 rounded-full blur-xl"></div>
      </div>
    </div>
  );
};

export default About;
