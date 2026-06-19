import React from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Clock
} from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-white py-24 px-6 md:px-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">О компании АРКОН</span>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter leading-none">
                Инженерный подход <br /> к строительству
              </h1>
            </div>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                Мы — опытная бригада строителей-монтажников с инженерным образованием и подходом. Специализируемся на возведении зданий и сооружений, складов, ангаров, производственных цехов, торговых павильонов и автосервисов из металлоконструкций и сэндвич-панелей.
              </p>
              <p>
                Наша миссия — предоставлять надежные и эффективные решения для бизнеса, оптимизируя затраты на материалы и сокращая сроки строительства без потери качества.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div className="flex flex-col gap-2">
                <span className="text-4xl font-black text-orange-500">150+</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Выполненных <br /> проектов</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-4xl font-black text-orange-500">10+</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Лет на рынке <br /> строительства</span>
              </div>
            </div>
          </motion.div>
          
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dee58292b?auto=format&fit=crop&q=80&w=800" 
              alt="Team at work"
              className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/5]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us (Detailed) */}
      <section className="py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-gray-900 leading-none">
              Почему выбирают именно нас?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: 'Уникальная оптимизация проекта',
                text: 'Знаем, как снизить металлоемкость и стоимость материалов без потери прочности. Предлагаем решения, которые экономят ваш бюджет уже на этапе планирования.',
                icon: <Zap className="w-6 h-6" />
              },
              {
                title: 'Инженерный расчет',
                text: 'Проводим технические расчеты с учетом нагрузок, климатических условий региона и специфики вашего бизнеса. Индивидуальный подход к каждому фундаменту и каркасу.',
                icon: <ShieldCheck className="w-6 h-6" />
              },
              {
                title: 'Скорость без потери качества',
                text: 'Применяем отработанные технологии монтажа, что позволяет сокращать сроки возведения на 15–20% быстрее рыночных стандартов.',
                icon: <Clock className="w-6 h-6" />
              },
              {
                title: 'Полное сопровождение',
                text: 'Мы берем на себя всё — от контроля поставок до исполнительной документации. Вы получаете регулярную отчетность (фото/видео) и полный порядок в документах.',
                icon: <Users className="w-6 h-6" />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex gap-6 group hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 leading-tight">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-gray-900 leading-none">
              Условия работы
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Работа по договору', text: 'Четко прописываем сроки, этапы и фиксированную стоимость.', icon: '🤝' },
              { title: 'Гарантия', text: 'Несем полную ответственность за выполненные работы по договору.', icon: '🛡️' },
              { title: 'Оборудование', text: 'Весь необходимый инструмент и спецтехника в наличии.', icon: '🏗️' },
              { title: 'Отчетность', text: 'Предоставляем акты скрытых работ и всю исполнительную базу.', icon: '📑' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4 p-8 bg-gray-50 rounded-3xl border border-gray-100">
                <div className="text-4xl mb-2">{item.icon}</div>
                <h4 className="text-lg font-bold text-gray-900 leading-tight">{item.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
