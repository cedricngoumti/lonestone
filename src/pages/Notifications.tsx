import React from 'react';
import { MOCK_NOTIFICATIONS } from '../utils/mockData';

const Notifications = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary mb-8">Alertes et Notifications</h1>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100">
        {MOCK_NOTIFICATIONS.map((n) => (
          <div key={n.id} className={`p-6 flex items-start gap-4 ${!n.isRead ? 'bg-blue-50/30' : ''}`}>
            <div className={`mt-1 w-3 h-3 rounded-full flex-shrink-0 ${!n.isRead ? 'bg-secondary' : 'bg-gray-200'}`} />
            <div className="flex-grow">
              <div className="flex justify-between items-start mb-1">
                <h2 className={`font-bold ${!n.isRead ? 'text-primary' : 'text-gray-600'}`}>{n.title}</h2>
                <span className="text-xs text-gray-400">{n.createAt}</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{n.message}</p>
              {n.type === 'Opportunity' && (
                <button className="mt-3 text-xs font-bold text-secondary hover:underline">
                  Voir l'opportunité
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
