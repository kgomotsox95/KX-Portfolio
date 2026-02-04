
import React from 'react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-purple-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
          <p className="text-purple-200 text-lg mb-8 max-w-md">
            I'm currently looking for new opportunities to grow and contribute my skills in the tech industry. 
            Feel free to reach out for collaborations or just to say hi!
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                📧
              </div>
              <div>
                <p className="text-xs text-purple-300 uppercase font-bold tracking-widest">Email</p>
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-lg hover:text-pink-400 transition-colors">{CONTACT_INFO.email}</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                📱
              </div>
              <div>
                <p className="text-xs text-purple-300 uppercase font-bold tracking-widest">Phone</p>
                <p className="text-lg">{CONTACT_INFO.phone.join(' / ')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
          <h3 className="text-xl font-bold mb-6">Social Channels</h3>
          <div className="grid grid-cols-1 gap-4">
            <a 
              href={CONTACT_INFO.linkedIn} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/20 transition-all border border-white/5"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔗</span>
                <span className="font-bold">LinkedIn Profile</span>
              </div>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            
            <a 
              href={CONTACT_INFO.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/20 transition-all border border-white/5"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">💻</span>
                <span className="font-bold">GitHub Repos</span>
              </div>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
          
          <div className="mt-8">
            <div className="p-4 rounded-2xl bg-green-500/20 border border-green-500/30 text-green-300 text-sm font-medium">
              ✨ Available for remote and in-person roles globally.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
