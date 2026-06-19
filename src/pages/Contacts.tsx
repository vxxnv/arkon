import React from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare,
  ChevronRight
} from 'lucide-react';
import FeedbackForm from '../components/FeedbackForm';

export default function Contacts() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gray-50 py-24 px-6 md:px-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">Контакты</span>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter leading-none">
            Свяжитесь с нами
          </h1>
          <p className="text-gray-500 text-xl leading-relaxed max-w-2xl mx-auto">
            Мы всегда открыты для новых проектов и готовы ответить на любые ваши вопросы.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info */}
          <div className="space-y-12">
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Наши реквизиты</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Телефон</span>
                    <a href="tel:+79991234567" className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors">+7 (912) 750-28-77</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</span>
                    <a href="mailto:info@arkon.ru" className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors">info@arkon.ru</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Адрес</span>
                    <span className="text-lg font-bold text-gray-900">г. Ижевск, ул. Пушкина, 268</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Режим работы</span>
                    <span className="text-lg font-bold text-gray-900">Пн-Пт: 09:00 - 18:00</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Мы в соцсетях</h2>
              <div className="flex gap-4">
                <a href="https://vk.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-blue-50 text-blue-600 px-6 py-4 rounded-2xl font-bold hover:bg-blue-600 hover:text-white transition-all group">
                  <span className="text-lg">VK</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-sky-50 text-sky-600 px-6 py-4 rounded-2xl font-bold hover:bg-sky-600 hover:text-white transition-all group">
                  <Send className="w-5 h-5" />
                  <span className="text-lg">Telegram</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            <div className="h-80 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 relative">
              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest">
                Карта проезда (Yandex Maps API)
              </div>
              <iframe 
                src="https://yandex.ru/map-widget/v1/?ll=53.204482%2C56.852675&z=12" 
                width="100%" 
                height="100%" 
                frameBorder="0"
                className="relative z-10"
              />
            </div>
          </div>

          {/* Form */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Напишите нам</h2>
              <p className="text-gray-500">Заполните форму ниже, и мы ответим вам в течение рабочего дня.</p>
            </div>
            <FeedbackForm />
          </div>
        </div>
      </section>
    </div>
  );
}
