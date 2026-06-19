import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Главная', path: '/' },
  { name: 'Услуги', path: '/services' },
  { name: 'Снабжение', path: '/supply' },
  { name: 'Наши работы', path: '/works' },
  { name: 'О компании', path: '/about' },
  { name: 'Контакты', path: '/contacts' },
];

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-30 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <ul className="flex items-center gap-8 md:gap-12 overflow-x-auto no-scrollbar py-4">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink 
                to={item.path}
                className={({ isActive }) => cn(
                  "text-sm font-bold uppercase tracking-widest transition-all relative py-2",
                  isActive 
                    ? "text-orange-500 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-orange-500" 
                    : "text-gray-400 hover:text-gray-900"
                )}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
