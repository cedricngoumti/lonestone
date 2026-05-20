import React, { useState } from 'react';
import { PrimaryButton } from '../components/ui/Button';

const Simulator = () => {
  const [amount, setAmount] = useState<number>(100000);
  const [rate, setRate] = useState<number>(6.5);
  const [duration, setDuration] = useState<number>(5);
  const [result, setResult] = useState<{ total: number; gains: number } | null>(null);

  const calculate = () => {
    const r = rate / 100;
    const total = amount * Math.pow(1 + r, duration);
    const gains = total - amount;
    setResult({ total, gains });
  };

  return (
    <div className="max-w-5xl mx-auto py-10">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-primary mb-4">Simulateur</h1>
        <p className="text-slate-500 text-lg">Estimez vos gains potentiels en quelques clics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col justify-center">
          <div className="space-y-8">
            <div className="group">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3 group-focus-within:text-secondary transition-colors">Montant de l'investissement</label>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full bg-slate-50 p-5 rounded-2xl border-2 border-transparent focus:border-secondary focus:bg-white focus:outline-none text-xl font-bold transition-all"
                />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 font-black text-slate-300">FCFA</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Taux (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full bg-slate-50 p-5 rounded-2xl border-2 border-transparent focus:border-secondary focus:bg-white focus:outline-none text-xl font-bold transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Durée (Ans)</label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full bg-slate-50 p-5 rounded-2xl border-2 border-transparent focus:border-secondary focus:bg-white focus:outline-none text-xl font-bold transition-all"
                />
              </div>
            </div>

            <button
              onClick={calculate}
              className="w-full py-5 bg-primary text-white font-black rounded-2xl shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all text-lg"
            >
              SIMULER LE RENDEMENT
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          {!result ? (
            <div className="bg-slate-100 rounded-[2.5rem] p-10 border-4 border-dashed border-slate-200 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
               <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                  <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
               </div>
               <p className="text-slate-400 font-bold">Entrez vos données et lancez la simulation pour voir les résultats ici.</p>
            </div>
          ) : (
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-secondary/5 border-2 border-secondary/10 relative overflow-hidden h-full flex flex-col justify-center animate-in fade-in slide-in-from-right-4 duration-500">
               {/* Background detail */}
               <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>

               <h2 className="text-xs font-black text-secondary uppercase tracking-[0.3em] mb-10 border-b border-slate-50 pb-4">Résultats de Simulation</h2>

               <div className="space-y-10">
                  <div>
                    <p className="text-slate-400 text-sm font-bold mb-2">Gains nets estimés</p>
                    <p className="text-5xl font-black text-secondary leading-none">+{result.gains.toLocaleString()} <span className="text-lg">FCFA</span></p>
                  </div>

                  <div className="pt-10 border-t border-slate-50">
                    <p className="text-slate-400 text-sm font-bold mb-2">Valeur totale à l'échéance</p>
                    <p className="text-4xl font-black text-primary leading-none">{result.total.toLocaleString()} <span className="text-lg font-bold">FCFA</span></p>
                  </div>
               </div>

               <div className="mt-12 p-6 bg-slate-50 rounded-2xl">
                  <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                    Note: Cette estimation utilise le calcul des intérêts composés annuels. Les rendements réels peuvent varier en fonction de la fiscalité en vigueur dans l'État émetteur.
                  </p>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Simulator;
