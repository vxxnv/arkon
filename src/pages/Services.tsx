import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Layers, 
  DoorOpen, 
  Trash2, 
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Clock,
  Settings
} from 'lucide-react';
import { Service } from '../types';

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => setServices(data));
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-8 h-8" />;
      case 'Layers': return <Layers className="w-8 h-8" />;
      case 'DoorOpen': return <DoorOpen className="w-8 h-8" />;
      case 'Trash2': return <Trash2 className="w-8 h-8" />;
      default: return <Building2 className="w-8 h-8" />;
    }
  };
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gray-900 py-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center opacity-20" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl space-y-6"
          >
            <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">Наши услуги</span>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none">
              Профессиональное <br /> строительство под ключ
            </h1>
            <p className="text-gray-400 text-xl leading-relaxed">
              Мы предлагаем полный спектр услуг по возведению быстровозводимых зданий — от фундамента до финальной отделки.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.map((service, i) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row gap-12 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center shadow-sm">
                    {getIcon(service.icon || '')}
                  </div>
                  <h2 className="text-3xl font-black text-gray-900 tracking-tight">{service.title}</h2>
                </div>
                <p className="text-gray-500 text-lg leading-relaxed">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Features removed as they are not in the current Service type */}
                </div>
                <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-500 transition-all flex items-center gap-2 group">
                  Заказать услугу
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
              <div className="flex-1 w-full">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                  <img 
                    src={`https://images.unsplash.com/photo-${1500000000000 + i * 100000}?auto=format&fit=crop&q=80&w=800`} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-8 left-8 text-white">
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-500">Услуга №0{i+1}</span>
                    <p className="text-sm font-medium opacity-80">Гарантия на работы до 5 лет</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Us in Services */}
      <section className="py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Zap />, title: 'Скорость', text: 'На 20% быстрее рынка' },
            { icon: <ShieldCheck />, title: 'Надежность', text: 'Работаем по договору' },
            { icon: <Clock />, title: 'Сроки', text: 'Фиксированные сроки' },
            { icon: <Settings />, title: 'Опыт', text: 'Инженерный подход' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center gap-4">
              <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
              <p className="text-gray-500 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
