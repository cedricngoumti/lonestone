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
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-primary mb-4">Espace Premium</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Accédez à des informations stratégiques et des outils d'analyse avancés pour optimiser vos investissements en zone CEMAC.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="bg-white p-8 rounded-3xl shadow-xl border-4 border-secondary relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-secondary text-primary font-bold px-6 py-2 rounded-bl-2xl uppercase tracking-widest text-sm">
            Populaire
          </div>
          <h2 className="text-2xl font-bold text-primary mb-2">Abonnement Annuel</h2>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-black text-primary">50 000</span>
            <span className="text-lg font-bold text-gray-400">FCFA / an</span>
          </div>

          <ul className="space-y-4 mb-10">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700">
                <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {benefit}
              </li>
            ))}
          </ul>

          <PrimaryButton>
            S'abonner maintenant
          </PrimaryButton>
        </div>

        <div className="space-y-8">
          <div className="bg-primary p-8 rounded-3xl text-white">
            <h3 className="text-xl font-bold mb-4 text-secondary">Offres B2B</h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-6">
              Vous êtes une institution financière ou une entreprise ? Nous proposons des services sur mesure : veille de marché, rapports sectoriels et campagnes de communication.
            </p>
            <button className="text-sm font-bold border-b border-secondary text-secondary pb-1">
              Nous contacter pour une offre B2B
            </button>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100">
            <h3 className="text-xl font-bold text-primary mb-4">Formations et Webinaires</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Participez à nos masterclasses animées par des experts du marché pour perfectionner vos stratégies de gestion d'épargne.
            </p>
            <button className="text-sm font-bold text-primary hover:underline">
              Voir le calendrier des événements
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;
