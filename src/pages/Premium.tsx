import React from 'react';
import { PrimaryButton } from '../components/ui/Button';

const Premium = () => {
  const benefits = [
    'Analyses approfondies du marché CEMAC',
    'Fiches émetteurs détaillées',
    'Comparatifs exclusifs de rendements',
    'Accès prioritaire aux webinaires',
    'Veille sectorielle personnalisée',
  ];

  return (
    <div className="max-w-6xl mx-auto py-10">
      <div className="text-center mb-20">
        <span className="text-secondary font-black text-xs uppercase tracking-[0.4em] mb-4 block">Élevez vos investissements</span>
        <h1 className="text-6xl font-black text-primary mb-6">Espace Premium</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
          Prenez une longueur d'avance avec des données exclusives et des analyses de haut niveau.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center mb-20">
        <div className="lg:col-span-3 bg-white p-12 rounded-[3rem] shadow-2xl shadow-primary/5 border border-slate-100 relative overflow-hidden">
          <div className="absolute top-8 right-8 bg-secondary text-primary font-black px-6 py-2 rounded-2xl uppercase tracking-widest text-[10px] shadow-lg shadow-secondary/20">
            OFFRE LA PLUS POPULAIRE
          </div>

          <h2 className="text-3xl font-black text-primary mb-2">Accès Annuel Illimité</h2>
          <p className="text-slate-400 font-bold mb-10">Tout le marché CEMAC dans votre poche.</p>

          <div className="flex items-baseline gap-2 mb-10">
            <span className="text-6xl font-black text-primary tracking-tighter">50 000</span>
            <span className="text-xl font-black text-slate-300 uppercase">FCFA / an</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100/50">
                <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-slate-700 font-bold text-sm leading-tight">{benefit}</span>
              </div>
            ))}
          </div>

          <button className="w-full py-6 bg-primary text-white font-black rounded-[2rem] text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
            ACTIVER MON ACCÈS
          </button>
        </div>

        <div className="lg:col-span-2 space-y-10">
          <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white relative overflow-hidden group hover:-translate-y-1 transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
            <h3 className="text-2xl font-black mb-4 text-secondary uppercase tracking-wider">Solutions B2B</h3>
            <p className="text-white/60 font-medium leading-relaxed mb-8">
              Veille stratégique, rapports sectoriels et communication financière pour institutions.
            </p>
            <button className="flex items-center gap-3 text-sm font-black text-secondary group-hover:gap-5 transition-all">
              DEMANDER UN DEVIS
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] border-2 border-slate-100 group hover:-translate-y-1 transition-all">
            <h3 className="text-2xl font-black text-primary mb-4 uppercase tracking-wider">Webinaires</h3>
            <p className="text-slate-500 font-medium leading-relaxed mb-8">
              Formations mensuelles en direct avec les experts de la BVMAC et de la COSUMAF.
            </p>
            <button className="flex items-center gap-3 text-sm font-black text-primary group-hover:gap-5 transition-all">
              VOIR LE CALENDRIER
              <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;
