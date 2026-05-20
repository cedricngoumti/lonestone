import React, { useState } from 'react';
import { MOCK_TERMS } from '../utils/mockData';

const Lexique = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = MOCK_TERMS.filter((t) =>
    t.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-6">Lexique Financier CEMAC</h1>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Rechercher un terme..."
          className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="grid gap-6">
        {filteredTerms.map((t) => (
          <div key={t.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-secondary mb-2">{t.term}</h2>
            <p className="text-gray-600 leading-relaxed">{t.definition}</p>
          </div>
        ))}
        {filteredTerms.length === 0 && (
          <p className="text-center text-gray-500 py-10">Aucun terme trouvé pour "{searchTerm}"</p>
        )}
      </div>
    </div>
  );
};

export default Lexique;
