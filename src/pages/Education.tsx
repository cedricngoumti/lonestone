import React from 'react';
import { MOCK_COURSES } from '../utils/mockData';

const Education = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-primary mb-6">Maitrisez vos finances</h1>
        <p className="text-slate-500 text-xl max-w-2xl mx-auto">
          Apprenez les bases de l'investissement avec des modules conçus par des experts locaux pour la zone CEMAC.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {MOCK_COURSES.map((course, index) => (
          <div key={course.id} className="group bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:border-secondary/30 transition-all duration-300 relative overflow-hidden flex flex-col md:flex-row gap-8 card-hover">
            {course.isPremium && (
              <div className="absolute top-0 right-0 bg-secondary text-primary text-[10px] font-black px-5 py-2 rounded-bl-2xl uppercase tracking-[0.2em] shadow-sm">
                Premium
              </div>
            )}

            <div className={`w-20 h-20 rounded-3xl flex items-center justify-center flex-shrink-0 text-3xl font-black ${index % 2 === 0 ? 'bg-primary/5 text-primary' : 'bg-secondary/10 text-secondary'}`}>
              0{index + 1}
            </div>

            <div className="flex-grow">
              <h2 className="text-2xl font-black text-primary mb-4 leading-tight pr-10">{course.title}</h2>
              <p className="text-slate-500 mb-8 leading-relaxed font-medium">{course.content}</p>

              <div className="flex items-center gap-6">
                 <button className="flex items-center gap-3 text-sm font-black text-secondary group-hover:gap-5 transition-all">
                  VOIR LE COURS
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
                <span className="text-xs font-bold text-slate-300">15 min de lecture</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-primary rounded-[3rem] p-12 text-center relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
         </div>
         <h2 className="text-3xl font-black text-white mb-4 relative z-10">Vous voulez aller plus loin ?</h2>
         <p className="text-white/60 mb-8 max-w-lg mx-auto relative z-10">Inscrivez-vous à nos webinaires mensuels avec des professionnels du marché financier.</p>
         <button className="px-10 py-4 bg-secondary text-primary font-black rounded-2xl hover:scale-105 transition-transform relative z-10">
            Explorer les Webinaires
         </button>
      </div>
    </div>
  );
};

export default Education;
