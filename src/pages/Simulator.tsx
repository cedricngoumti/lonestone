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
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-6">Simulateur de Rendement</h1>
      <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Montant de l'investissement (FCFA)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Taux d'intérêt annuel (%)</label>
            <input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Durée (années)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary focus:outline-none"
            />
          </div>
          <PrimaryButton onClick={calculate}>
            Calculer les gains
          </PrimaryButton>
        </div>

        {result && (
          <div className="mt-10 p-6 bg-accent rounded-xl border border-secondary/20">
            <h2 className="text-lg font-semibold text-primary mb-4">Résultats estimés</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Gains totaux</p>
                <p className="text-2xl font-bold text-secondary">{result.gains.toLocaleString()} FCFA</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Valeur finale</p>
                <p className="text-2xl font-bold text-primary">{result.total.toLocaleString()} FCFA</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-gray-400 italic">
              * Cette simulation est fournie à titre indicatif et ne constitue pas un engagement contractuel.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Simulator;
