import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, ExternalLink, ArrowRight, DollarSign } from 'lucide-react';
import { Work } from '../types';

export default function Works() {
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/works')
      .then(res => res.json())
      .then(data => {
        setWorks(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gray-50 py-24 px-6 md:px-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">Портфолио</span>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter leading-none">
            Наши выполненные работы
          </h1>
          <p className="text-gray-500 text-xl leading-relaxed max-w-2xl mx-auto">
            Мы гордимся каждым реализованным проектом. Посмотрите на результаты нашей работы по всей республике.
          </p>
        </div>
      </section>

      {/* Works Grid */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {works.map((work, i) => (
            <motion.div 
              key={work.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 group flex flex-col"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={work.imageUrl} 
                  alt={work.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  {work.price.toLocaleString()} ₽
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col gap-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900 leading-tight">{work.title}</h3>
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-medium uppercase tracking-wider">
                    <MapPin className="w-3 h-3 text-orange-500" />
                    {work.location}
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed flex-grow">
                  {work.description}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                  {work.vkLink && (
                    <a href={work.vkLink} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      ВКонтакте
                    </a>
                  )}
                  {work.yandexLink && (
                    <a href={work.yandexLink} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-orange-500 hover:text-orange-700 flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      Яндекс.Карты
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 md:px-12 bg-orange-500 text-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-none">Хотите такой же объект?</h2>
            <p className="text-orange-100 text-lg">Оставьте заявку на расчет стоимости вашего проекта прямо сейчас.</p>
          </div>
          <button className="bg-white text-orange-500 px-10 py-5 rounded-2xl font-black text-lg hover:bg-gray-900 hover:text-white transition-all shadow-2xl shadow-orange-900/20 active:scale-95">
            Получить расчет
          </button>
        </div>
      </section>
    </div>
  );
}
