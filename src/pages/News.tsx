import React from 'react';
import { MOCK_NEWS } from '../utils/mockData';

const News = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-8">Actualités Financières CEMAC</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_NEWS.map((article) => (
          <div key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col">
            <div className="p-6 flex-grow">
              <div className="flex justify-between items-center mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${article.isSponsored ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                  {article.isSponsored ? 'Sponsorisé' : 'Marché'}
                </span>
                {article.isPremium && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary text-primary">
                    Premium
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-primary mb-3 leading-tight">{article.title}</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.content}</p>
            </div>
            <div className="px-6 py-4 bg-accent/50 border-t border-gray-50 flex justify-between items-center">
              <span className="text-xs text-gray-400">{article.createAt}</span>
              <button className="text-sm font-bold text-secondary hover:underline">Lire la suite</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
