import React from 'react';
import { MOCK_OPPORTUNITIES } from '../utils/mockData';

const Opportunities = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-primary mb-3 text-center md:text-left">Opportunités en cours</h1>
        <p className="text-slate-500 text-center md:text-left">Découvrez les dernières émissions et placements disponibles sur le marché CEMAC.</p>
      </div>

      <div className="grid gap-8">
        {MOCK_OPPORTUNITIES.map((op) => (
          <div key={op.id} className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden flex flex-col lg:flex-row group card-hover">
            <div className="lg:w-1/3 bg-slate-900 relative p-10 flex flex-col justify-center overflow-hidden">
               {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/20 rounded-full -ml-24 -mb-24 blur-2xl"></div>

              <div className="relative z-10">
                <span className={`inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 ${op.type === 'Bond' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'}`}>
                  {op.type === 'Bond' ? 'Marché Obligataire' : 'Marché Action'}
                </span>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Rendement Annuel</p>
                <p className="text-6xl font-black text-secondary leading-none mb-4">{op.rate}</p>
                <div className="flex items-center gap-3 text-white/60 text-sm font-semibold">
                   <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                   {op.duration}
                </div>
              </div>
            </div>

            <div className="p-10 lg:w-2/3 flex flex-col">
              <div className="mb-8">
                <p className="text-secondary font-extrabold text-sm uppercase tracking-[0.2em] mb-2">{op.issuer}</p>
                <h2 className="text-3xl font-black text-primary leading-tight mb-4">{op.title}</h2>
                <p className="text-slate-500 leading-relaxed text-lg">{op.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">Modalité de souscription</p>
                  <p className="font-bold text-slate-700">{op.subscriptionModality}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">Émetteur</p>
                  <p className="font-bold text-slate-700">{op.type === 'Bond' ? 'Entité Souveraine' : 'Secteur Privé'}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <button className="px-10 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-slate-800 transition-all active:scale-95">
                  Souscrire à l'offre
                </button>
                <button className="px-10 py-4 bg-white text-primary border-2 border-slate-100 font-bold rounded-2xl hover:bg-slate-50 transition-all active:scale-95 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Contacter un conseiller
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Opportunities;
