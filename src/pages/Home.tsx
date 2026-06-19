import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Zap, 
  Settings, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  Building2, 
  Truck, 
  Users, 
  Briefcase,
  Quote,
  Phone,
  Mail
} from 'lucide-react';
import Slider from '../components/Slider';
import FeedbackForm from '../components/FeedbackForm';
import { Link } from 'react-router-dom';
import { Work } from '../types';

const whyChooseUs = [
  { title: "Оптимизация проекта", text: "Знаем, как снизить металлоемкость и стоимость материалов без потери прочности. Экономим ваш бюджет на этапе планирования." },
  { title: "Инженерный расчет", text: "Проводим технические расчеты с учетом нагрузок, климатических условий региона и специфики вашего бизнеса." },
  { title: "Скорость монтажа", text: "Применяем отработанные технологии, что позволяет сокращать сроки возведения на 15–20% быстрее рыночных стандартов." },
  { title: "Полное сопровождение", text: "Берем на себя всё — от контроля поставок до исполнительной документации. Регулярная фото/видео отчетность." },
  { title: "Работа по договору", text: "Четко прописываем сроки, этапы и фиксированную стоимость. Никаких скрытых платежей и переплат." },
  { title: "Гарантия качества", text: "Несем полную ответственность за выполненные работы по договору. Используем только сертифицированные материалы." },
  { title: "Собственное оборудование", text: "Весь необходимый инструмент и спецтехника в наличии, что исключает задержки из-за аренды сторонней техники." },
  { title: "Опытная команда", text: "Бригада строителей-монтажников с инженерным образованием и многолетним опытом работы в промышленном строительстве." },
  { title: "Индивидуальный подход", text: "Разрабатываем решения под конкретные задачи вашего бизнеса, учитывая все технологические особенности объекта." },
  { title: "Прозрачность", text: "Предоставляем акты скрытых работ и всю исполнительную базу для сдачи объекта. Вы всегда знаете, за что платите." }
];

const reviews = [
  { name: "Александр Петров", text: "Заказывали строительство склада. Ребята справились на 2 недели раньше срока. Качество монтажа на высоте, все швы идеальные." },
  { name: "Мария Сидорова", text: "Очень грамотный подход к проектированию. Помогли сэкономить около 15% на металле без ущерба для надежности здания." },
  { name: "Игорь Волков", text: "Профессионалы своего дела. Полный порядок в документах, регулярные отчеты. Рекомендую как надежного подрядчика." }
];

const partners = [
  "Северсталь", "Евраз", "НЛМК", "Технониколь", "Кнауф", "Магнит"
];

export default function Home() {
  const [works, setWorks] = useState<Work[]>([]);

  useEffect(() => {
    fetch('/api/works')
      .then(res => res.json())
      .then(data => setWorks(data.slice(0, 3)));
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Slider */}
      <Slider />

      {/* About Section */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">О компании</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900 leading-none">
                Надежные объекты <br /> без переплат и задержек
              </h2>
            </div>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                Мы — опытная бригада строителей-монтажников с инженерным образованием и подходом. Специализируемся на возведении зданий и сооружений, складов, ангаров, производственных цехов, торговых павильонов и автосервисов из металлоконструкций и сэндвич-панелей.
              </p>
              <p>
                Строим быстровозводимые здания любой сложности под ключ! Наш подход основан на глубоких инженерных знаниях и стремлении к максимальной эффективности каждого проекта.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/about" className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-all flex items-center gap-2">
                Подробнее о нас
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-orange-500 rounded-3xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gray-100 rounded-3xl -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dee58292b?auto=format&fit=crop&q=80&w=800" 
              alt="Construction site"
              className="rounded-3xl shadow-2xl w-full object-cover aspect-square"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-8 left-8 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="text-4xl font-black text-orange-500">10+</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Лет успешного <br /> опыта работы</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fixed Price Projects */}
      <section className="py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">Предложения</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900 leading-none">
                Готовые проекты <br /> по фиксированной стоимости
              </h2>
            </div>
            <Link to="/services" className="text-orange-500 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Все услуги
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {works.length > 0 ? works.map((project, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                    от {project.price.toLocaleString()} ₽
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                  <p className="text-gray-500 text-sm">{project.description.slice(0, 100)}...</p>
                  <button className="w-full border-2 border-gray-100 text-gray-900 py-3 rounded-xl font-bold hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all">
                    Узнать подробнее
                  </button>
                </div>
              </motion.div>
            )) : (
              [
                { title: "Типовой склад 500 м²", price: "от 3 500 000 ₽", img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600" },
                { title: "Автосервис 200 м²", price: "от 1 800 000 ₽", img: "https://images.unsplash.com/photo-1486006396193-471d6f58c6dd?auto=format&fit=crop&q=80&w=600" },
                { title: "Торговый павильон 50 м²", price: "от 650 000 ₽", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600" }
              ].map((project, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 group"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                      {project.price}
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                    <p className="text-gray-500 text-sm">Полный цикл строительства: от фундамента до кровли. Срок возведения — 30 дней.</p>
                    <button className="w-full border-2 border-gray-100 text-gray-900 py-3 rounded-xl font-bold hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all">
                      Узнать подробнее
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">Преимущества</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900 leading-none">
              Почему выбирают именно нас
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {whyChooseUs.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 p-6 rounded-3xl border border-gray-100 hover:bg-white hover:shadow-2xl hover:border-orange-100 transition-all group"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-orange-500 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3 leading-tight">{item.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 md:px-12 bg-gray-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full -ml-48 -mb-48" />
        
        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          <div className="text-center space-y-4">
            <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">Отзывы</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-none">
              Что говорят наши клиенты
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-gray-800/50 backdrop-blur-md p-8 rounded-3xl border border-gray-700 relative group"
              >
                <Quote className="absolute top-8 right-8 w-12 h-12 text-orange-500/20 group-hover:text-orange-500/40 transition-all" />
                <div className="flex gap-1 mb-6">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-orange-500 text-orange-500" />)}
                </div>
                <p className="text-gray-300 text-lg italic mb-8 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center font-bold text-xl">
                    {review.name[0]}
                  </div>
                  <div className="font-bold text-white">{review.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em]">С какими компаниями работаем</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            {partners.map(p => (
              <span key={p} className="text-2xl md:text-4xl font-black tracking-tighter text-gray-900">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="py-24 px-6 md:px-12 bg-gray-50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <span className="text-orange-500 font-bold uppercase tracking-widest text-sm">Обратная связь</span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-gray-900 leading-none">
                Обсудим ваш <br /> будущий проект?
              </h2>
              <p className="text-gray-500 text-xl leading-relaxed max-w-md">
                Оставьте заявку, и наш ведущий инженер свяжется с вами для предварительного расчета стоимости.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center text-orange-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Звоните нам</span>
                  <a href="tel:+79991234567" className="text-lg font-bold text-gray-900">+7 (999) 123-45-67</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center text-orange-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Пишите нам</span>
                  <a href="mailto:info@arkon.ru" className="text-lg font-bold text-gray-900">info@arkon.ru</a>
                </div>
              </div>
            </div>
          </div>

          <FeedbackForm />
        </div>
      </section>
    </div>
  );
}
