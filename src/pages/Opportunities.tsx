import React from 'react';
import { MOCK_OPPORTUNITIES } from '../utils/mockData';

const Opportunities = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-8">Opportunités d'Investissement</h1>
      <div className="space-y-6">
        {MOCK_OPPORTUNITIES.map((op) => (
          <div key={op.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${op.type === 'Bond' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>
                    {op.type === 'Bond' ? 'Obligation' : 'Action / IPO'}
                  </span>
                  <h2 className="text-2xl font-bold text-primary">{op.title}</h2>
                  <p className="text-gray-500 font-medium">{op.issuer}</p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <p className="text-sm text-gray-400">Rendement</p>
                  <p className="text-3xl font-black text-secondary">{op.rate}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 py-6 border-y border-gray-50">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Durée</p>
                  <p className="font-bold text-primary">{op.duration}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Type d'émetteur</p>
                  <p className="font-bold text-primary">{op.type === 'Bond' ? 'Souverain' : 'Privé'}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Modalités</p>
                  <p className="font-bold text-primary">{op.subscriptionModality}</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 items-center">
                <button className="w-full md:w-auto px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors">
                  Voir les détails
                </button>
                <button className="w-full md:w-auto px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/5 transition-colors">
                  Être mis en relation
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
