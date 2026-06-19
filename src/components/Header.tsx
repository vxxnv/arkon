import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, Mail, Send, LogOut, User as UserIcon, Settings } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  onCallbackClick: () => void;
  user: UserProfile | null;
}

export default function Header({ onCallbackClick, user }: HeaderProps) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/';
  };

  return (
    <header className="bg-white border-b border-gray-100 py-4 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-2xl group-hover:bg-orange-600 transition-colors">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-gray-900 leading-none">АРКОН</span>
            <span className="text-[10px] font-bold text-orange-500 tracking-widest uppercase">Строительство</span>
          </div>
        </Link>

        {/* Contact Info */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-orange-500">
              <Mail className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Email</span>
              <a href="mailto:info@arkon.ru" className="text-sm font-bold text-gray-900 hover:text-orange-500 transition-colors">info@arkon.ru</a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-orange-500">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Телефон</span>
              <a href="tel:+79991234567" className="text-sm font-bold text-gray-900 hover:text-orange-500 transition-colors">+7 (912) 750-28-77</a>
            </div>
          </div>
        </div>

        {/* Socials & CTA */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 mr-4">
            <a href="https://vk.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
              <span className="font-bold text-sm">VK</span>
            </a>
            <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center hover:bg-sky-600 hover:text-white transition-all">
              <Send className="w-5 h-5" />
            </a>
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              {user.role === 'admin' && (
                <Link to="/admin" className="p-2 text-gray-500 hover:text-orange-500 transition-colors">
                  <Settings className="w-5 h-5" />
                </Link>
              )}
              <button onClick={handleLogout} className="p-2 text-gray-500 hover:text-red-500 transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="p-2 text-gray-500 hover:text-orange-500 transition-colors">
              <UserIcon className="w-5 h-5" />
            </Link>
          )}

          <button 
            onClick={onCallbackClick}
            className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20 active:scale-95"
          >
            Заказать звонок
          </button>
        </div>
      </div>
    </header>
  );
}
