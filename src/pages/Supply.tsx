import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  ShoppingCart, 
  Info, 
  Package, 
  Scale,
  ChevronDown,
  ArrowRight
} from 'lucide-react';
import { Product } from '../types';
import { cn } from '../lib/utils';

const categories = ['Все', 'Металлопрокат', 'Сэндвич-панели', 'Крепеж', 'Изоляция', 'Инструмент'];

export default function Supply() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Все');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesFilter = filter === 'Все' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gray-900 py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center opacity-20" />
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-orange-500 font-bold uppercase tracking-widest text-sm"
          >
            Снабжение и материалы
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none"
          >
            Качественные материалы <br /> для вашего строительства
          </motion.h1>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-20 z-20 bg-white border-b border-gray-100 py-6 px-6 md:px-12 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap",
                  filter === cat 
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" 
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text"
              placeholder="Поиск материалов..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all"
            />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-6 md:px-12 bg-white flex-grow">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex justify-center py-20">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full"
              />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <Package className="w-16 h-16 text-gray-200 mx-auto" />
              <p className="text-gray-400 font-medium">Товары не найдены</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col group"
                >
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={product.imageUrl || 'https://picsum.photos/seed/construction/400/300'} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-orange-500 shadow-sm">
                      {product.category}
                    </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col gap-4">
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-gray-900 leading-tight">{product.name}</h3>
                      <p className="text-xs text-gray-400 line-clamp-2">{product.description || 'Высококачественный материал для промышленного строительства.'}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                          <Scale className="w-4 h-4 text-orange-500" />
                          <span className="font-medium">Наличие:</span>
                        </div>
                        <span className="font-bold text-gray-900">{product.amount} {product.unit}</span>
                      </div>
                      
                      {/* Weight Scale Visualizer */}
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min((product.amount / 1000) * 100, 100)}%` }}
                          className="h-full bg-orange-500 rounded-full"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-50 flex items-center justify-between mt-auto">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Цена</span>
                        <span className="text-xl font-black text-gray-900">{product.price.toLocaleString()} ₽</span>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-gray-100 hover:text-gray-900 transition-all">
                          <Info className="w-5 h-5" />
                        </button>
                        <button className="p-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20">
                          <ShoppingCart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-none">Нужна оптовая партия?</h2>
            <p className="text-gray-400 text-lg">Свяжитесь с отделом снабжения для получения индивидуальных условий.</p>
          </div>
          <button className="bg-orange-500 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/20 flex items-center gap-3">
            Запросить прайс
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>
    </div>
  );
}
