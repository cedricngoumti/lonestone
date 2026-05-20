import React from 'react';
import { MOCK_NEWS } from '../utils/mockData';

const News = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-black text-primary mb-2">Actualités</h1>
          <p className="text-slate-500">Suivez l'évolution du marché financier en temps réel.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Tout</button>
          <button className="px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">BVMAC</button>
          <button className="px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Banques</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_NEWS.map((article) => (
          <div key={article.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col card-hover">
            <div className="h-48 bg-slate-200 relative">
              <img
                src={`https://images.unsplash.com/photo-1611974717482-7500392484c9?auto=format&fit=crop&q=80&w=400&h=250`}
                alt={article.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-lg backdrop-blur-md ${article.isSponsored ? 'bg-orange-500/80 text-white' : 'bg-primary/80 text-white'}`}>
                  {article.isSponsored ? 'Sponsorisé' : 'Marché'}
                </span>
                {article.isPremium && (
                  <span className="text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-lg bg-secondary/90 text-primary backdrop-blur-md">
                    Premium
                  </span>
                )}
              </div>
            </div>
            <div className="p-8 flex-grow">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{article.createAt}</span>
              </div>
              <h2 className="text-xl font-bold text-primary mb-4 leading-tight group-hover:text-secondary transition-colors line-clamp-2">{article.title}</h2>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed line-clamp-3">{article.content}</p>

              <div className="pt-6 border-t border-slate-50 mt-auto">
                <button className="flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary transition-colors group">
                  Lire l'article
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
