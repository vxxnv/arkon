import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Send, MapPin, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Company Info */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              A
            </div>
            <span className="text-xl font-black tracking-tighter">АРКОН</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Профессиональное строительство быстровозводимых зданий любой сложности. Инженерный подход и гарантия качества.
          </p>
          <div className="flex items-center gap-3">
            <a href="https://vk.com" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-all">
              <span className="font-bold text-xs">VK</span>
            </a>
            <a href="https://t.me" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-all">
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-6">
          <h4 className="text-lg font-bold text-white uppercase tracking-wider">Навигация</h4>
          <ul className="flex flex-col gap-3">
            {['Главная', 'Услуги', 'Снабжение', 'Наши работы', 'О компании', 'Контакты'].map((item) => (
              <li key={item}>
                <Link to={`/${item === 'Главная' ? '' : item === 'Снабжение' ? 'supply' : item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2 group">
                  <ChevronRight className="w-4 h-4 text-orange-500 opacity-0 group-hover:opacity-100 transition-all -ml-6 group-hover:ml-0" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-6">
          <h4 className="text-lg font-bold text-white uppercase tracking-wider">Услуги</h4>
          <ul className="flex flex-col gap-3">
            {[
              'Монтаж металлокаркасов',
              'Монтаж сэндвич-панелей',
              'Устройство фундаментов',
              'Установка ворот и окон',
              'Демонтаж конструкций'
            ].map((item) => (
              <li key={item} className="text-gray-400 text-sm hover:text-orange-500 cursor-pointer transition-colors">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contacts */}
        <div className="flex flex-col gap-6">
          <h4 className="text-lg font-bold text-white uppercase tracking-wider">Контакты</h4>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-orange-500 shrink-0" />
              <span className="text-gray-400 text-sm">г. Ижевск, ул. Пушкина, 268</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-orange-500 shrink-0" />
              <a href="tel:+79991234567" className="text-gray-400 text-sm hover:text-orange-500">+7 (912) 750-28-77</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-orange-500 shrink-0" />
              <a href="mailto:info@arkon.ru" className="text-gray-400 text-sm hover:text-orange-500">info@arkon.ru</a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        <p>© 2026 АРКОН. Все права защищены.</p>
        <div className="flex items-center gap-6">
          <Link to="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Условия использования</Link>
        </div>
      </div>
    </footer>
  );
}
