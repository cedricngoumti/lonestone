import React from 'react';
import { MOCK_COURSES } from '../utils/mockData';

const Education = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-8">Éducation Financière</h1>
      <p className="text-gray-600 mb-10 max-w-3xl">
        Apprenez les bases de l'investissement et maîtrisez les concepts clés du marché financier de la CEMAC grâce à nos modules pédagogiques simplifiés.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {MOCK_COURSES.map((course) => (
          <div key={course.id} className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-secondary transition-colors relative overflow-hidden">
            {course.isPremium && (
              <div className="absolute top-0 right-0 bg-secondary text-primary text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                Premium
              </div>
            )}
            <h2 className="text-xl font-bold text-primary mb-4 pr-12">{course.title}</h2>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">{course.content}</p>
            <button className="flex items-center text-sm font-bold text-secondary group-hover:translate-x-2 transition-transform">
              Commencer le module
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
