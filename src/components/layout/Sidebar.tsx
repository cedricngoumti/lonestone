import React from 'react';
import { NavLink } from 'react-router-dom';
import Logo from '../../assets/Logo';

const Sidebar = () => {
  const navItems = [
    { name: 'Actualités', path: '/news' },
    { name: 'Éducation Financière', path: '/education' },
    { name: 'Opportunités', path: '/opportunities' },
    { name: 'Simulateur', path: '/simulator' },
    { name: 'Lexique', path: '/lexique' },
    { name: 'Notifications', path: '/notifications' },
    { name: 'Espace Premium', path: '/premium' },
  ];

  return (
    <div className="flex flex-col w-64 h-screen bg-primary text-white shadow-lg">
      <div className="flex items-center justify-center h-20 border-b border-white/10">
        <div className="w-40 text-white">
          <Logo />
        </div>
      </div>
      <nav className="flex-grow py-6">
        <ul>
          {navItems.map((item) => (
            <li key={item.path} className="px-4 py-2">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-secondary text-primary font-bold'
                      : 'hover:bg-white/10'
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-white/10 text-xs text-center text-white/50">
        © 2024 CEMAC Finance Hub
      </div>
    </div>
  );
};

export default Sidebar;
