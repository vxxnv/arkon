import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Building2, 
  MessageSquare, 
  Users, 
  Settings, 
  Plus, 
  Trash2, 
  Edit2, 
  ExternalLink,
  CheckCircle2,
  XCircle,
  Clock,
  LogOut,
  Package,
  Image as ImageIcon,
  X,
  Upload,
  Phone,
  Mail,
  Edit3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, Work, Feedback, Product, Service } from '../types';
import { cn } from '../lib/utils';

interface AdminProps {
  user: UserProfile | null;
}

export default function Admin({ user }: AdminProps) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user || user.role !== 'admin') return null;

  const menuItems = [
    { name: 'Дашборд', path: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Работы', path: '/admin/works', icon: <Briefcase className="w-5 h-5" /> },
    { name: 'Услуги', path: '/admin/services', icon: <Building2 className="w-5 h-5" /> },
    { name: 'Снабжение', path: '/admin/products', icon: <Package className="w-5 h-5" /> },
    { name: 'Слайдер', path: '/admin/slides', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Заявки', path: '/admin/feedback', icon: <MessageSquare className="w-5 h-5" /> },
    { name: 'Настройки', path: '/admin/settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col sticky top-0 h-screen">
        <div className="p-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold">A</div>
            <span className="font-black tracking-tighter text-xl">АРКОН</span>
          </div>
          <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mt-1">Панель управления</p>
        </div>

        <nav className="flex-grow px-4 space-y-2">
          {menuItems.map((item) => (
            <Link 
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all",
                location.pathname === item.path 
                  ? "bg-orange-50 text-orange-500" 
                  : "text-gray-400 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
              {user.displayName?.[0] || 'A'}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-bold text-gray-900 truncate">{user.displayName || 'Admin'}</span>
              <span className="text-[10px] text-gray-400 truncate">{user.email}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 md:p-12 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/works" element={<ManageWorks />} />
          <Route path="/services" element={<ManageServices />} />
          <Route path="/products" element={<ManageProducts />} />
          <Route path="/slides" element={<ManageSlides />} />
          <Route path="/feedback" element={<ManageFeedback />} />
          <Route path="/settings" element={<ManageSettings />} />
        </Routes>
      </main>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="space-y-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Дашборд</h1>
        <p className="text-gray-500 text-sm">Общая статистика и последние события</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Всего работ', value: '156', icon: <Briefcase />, color: 'bg-blue-500' },
          { label: 'Новых заявок', value: '12', icon: <MessageSquare />, color: 'bg-orange-500' },
          { label: 'Услуг', value: '8', icon: <Building2 />, color: 'bg-purple-500' },
          { label: 'Товаров', value: '42', icon: <Package />, color: 'bg-green-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-6">
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg", stat.color)}>
              {stat.icon}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</span>
              <span className="text-2xl font-black text-gray-900">{stat.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Последние заявки</h2>
        <div className="text-center py-12 text-gray-400 italic">
          Здесь будут отображаться последние заявки от клиентов...
        </div>
      </div>
    </div>
  );
}

interface ItemModalProps {
  type: 'work' | 'service' | 'product' | 'slide';
  item?: any;
  onClose: () => void;
  onSave: () => void;
}

function ItemModal({ type, item, onClose, onSave }: ItemModalProps) {
  const [formData, setFormData] = useState(item || {
    title: '',
    name: '',
    subtitle: '',
    description: '',
    price: 0,
    imageUrl: '',
    location: '',
    category: '',
    unit: 'шт',
    amount: 0,
    buttonText: 'Подробнее',
    buttonLink: '/'
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formDataUpload = new FormData();
    formDataUpload.append('image', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formDataUpload
      });
      const data = await res.json();
      if (data.imageUrl) {
        setFormData({ ...formData, imageUrl: data.imageUrl });
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const collectionName = type === 'work' ? 'works' : type === 'service' ? 'services' : type === 'product' ? 'products' : 'slides';
    const url = item?.id ? `/api/${collectionName}/${item.id}` : `/api/${collectionName}`;
    const method = item?.id ? 'PUT' : 'POST';
    
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error('Failed to save');
      onSave();
      onClose();
    } catch (error) {
      console.error("Error saving item:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
            {item ? 'Редактировать' : 'Добавить'} {type === 'work' ? 'работу' : type === 'service' ? 'услугу' : type === 'product' ? 'товар' : 'слайд'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {type === 'product' ? (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Название товара</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Заголовок</label>
                <input 
                  type="text" 
                  required
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                />
              </div>
            )}

            {type === 'slide' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Подзаголовок</label>
                <input 
                  type="text" 
                  value={formData.subtitle}
                  onChange={e => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                />
              </div>
            )}

            {type === 'work' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Местоположение</label>
                <input 
                  type="text" 
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                />
              </div>
            )}

            {type === 'product' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Категория</label>
                <input 
                  type="text" 
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                />
              </div>
            )}

            {(type === 'work' || type === 'product' || type === 'service') && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Цена (₽)</label>
                <input 
                  type="number" 
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                  className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                />
              </div>
            )}

            {type === 'product' && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Единица измерения</label>
                  <input 
                    type="text" 
                    value={formData.unit}
                    onChange={e => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Количество/Вес</label>
                  <input 
                    type="number" 
                    value={formData.amount}
                    onChange={e => setFormData({ ...formData, amount: Number(e.target.value) })}
                    className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                  />
                </div>
              </>
            )}

            {type === 'slide' && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Текст кнопки</label>
                  <input 
                    type="text" 
                    value={formData.buttonText}
                    onChange={e => setFormData({ ...formData, buttonText: e.target.value })}
                    className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Ссылка кнопки</label>
                  <input 
                    type="text" 
                    value={formData.buttonLink}
                    onChange={e => setFormData({ ...formData, buttonLink: e.target.value })}
                    className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                  />
                </div>
              </>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase">Описание</label>
            <textarea 
              rows={4}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all resize-none"
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-gray-400 uppercase block">Изображение</label>
            <div className="flex items-center gap-4">
              <input 
                type="text" 
                placeholder="URL изображения или загрузите файл"
                value={formData.imageUrl}
                onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                className="flex-grow bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
              />
              <div className="relative">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  disabled={uploading}
                />
                <button 
                  type="button"
                  className={cn(
                    "bg-orange-500 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-2",
                    uploading && "opacity-50 cursor-not-allowed"
                  )}
                >
                  <Upload className="w-5 h-5" />
                  {uploading ? 'Загрузка...' : 'Загрузить'}
                </button>
              </div>
            </div>
            {formData.imageUrl && (
              <div className="mt-4 rounded-2xl overflow-hidden border border-gray-100 h-40">
                <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            )}
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="flex-grow bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20 disabled:opacity-50"
            >
              {loading ? 'Сохранение...' : 'Сохранить'}
            </button>
            <button 
              type="button" 
              onClick={onClose}
              className="px-8 py-4 border-2 border-gray-100 text-gray-400 rounded-xl font-bold hover:bg-gray-50 transition-all"
            >
              Отмена
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

function ManageWorks() {
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean, item?: Work }>({ open: false });

  const fetchWorks = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/works');
      const data = await res.json();
      setWorks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorks();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Удалить этот проект?")) {
      try {
        const res = await fetch(`/api/works/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        fetchWorks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Управление работами</h1>
          <p className="text-gray-500 text-sm">Добавление, редактирование и удаление проектов</p>
        </div>
        <button 
          onClick={() => setModal({ open: true })}
          className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-orange-600 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20"
        >
          <Plus className="w-5 h-5" />
          Добавить работу
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Проект</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Локация</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Стоимость</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr><td colSpan={4} className="px-8 py-12 text-center text-gray-400">Загрузка...</td></tr>
            ) : works.length === 0 ? (
              <tr><td colSpan={4} className="px-8 py-12 text-center text-gray-400">Работ пока нет</td></tr>
            ) : works.map((work) => (
              <tr key={work.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-4">
                  <div className="flex items-center gap-4">
                    <img src={work.imageUrl} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    <span className="font-bold text-gray-900">{work.title}</span>
                  </div>
                </td>
                <td className="px-8 py-4 text-sm text-gray-500">{work.location}</td>
                <td className="px-8 py-4 font-bold text-gray-900">{work.price.toLocaleString()} ₽</td>
                <td className="px-8 py-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setModal({ open: true, item: work })}
                      className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(work.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal.open && (
        <ItemModal 
          type="work" 
          item={modal.item} 
          onClose={() => setModal({ open: false })} 
          onSave={fetchWorks} 
        />
      )}
    </div>
  );
}

function ManageServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean, item?: Service }>({ open: false });

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/services');
      const data = await res.json();
      setServices(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Удалить эту услугу?")) {
      try {
        const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        fetchServices();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Управление услугами</h1>
          <p className="text-gray-500 text-sm">Настройка списка услуг и цен</p>
        </div>
        <button 
          onClick={() => setModal({ open: true })}
          className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-orange-600 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20"
        >
          <Plus className="w-5 h-5" />
          Добавить услугу
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Услуга</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Описание</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr><td colSpan={3} className="px-8 py-12 text-center text-gray-400">Загрузка...</td></tr>
            ) : services.length === 0 ? (
              <tr><td colSpan={3} className="px-8 py-12 text-center text-gray-400">Услуг пока нет</td></tr>
            ) : services.map((service) => (
              <tr key={service.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-4">
                  <div className="flex items-center gap-4">
                    <img src={service.icon || 'https://picsum.photos/seed/service/100/100'} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    <span className="font-bold text-gray-900">{service.title}</span>
                  </div>
                </td>
                <td className="px-8 py-4 text-sm text-gray-500 line-clamp-1">{service.description}</td>
                <td className="px-8 py-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setModal({ open: true, item: service })}
                      className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(service.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal.open && (
        <ItemModal 
          type="service" 
          item={modal.item} 
          onClose={() => setModal({ open: false })} 
          onSave={fetchServices} 
        />
      )}
    </div>
  );
}

function ManageProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean, item?: Product }>({ open: false });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Удалить этот товар?")) {
      try {
        const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        fetchProducts();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Управление снабжением</h1>
          <p className="text-gray-500 text-sm">Добавление товаров и материалов</p>
        </div>
        <button 
          onClick={() => setModal({ open: true })}
          className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-orange-600 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20"
        >
          <Plus className="w-5 h-5" />
          Добавить товар
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Товар</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Категория</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Наличие</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Цена</th>
              <th className="px-8 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr><td colSpan={5} className="px-8 py-12 text-center text-gray-400">Загрузка...</td></tr>
            ) : products.length === 0 ? (
              <tr><td colSpan={5} className="px-8 py-12 text-center text-gray-400">Товаров пока нет</td></tr>
            ) : products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-4">
                  <div className="flex items-center gap-4">
                    <img src={product.imageUrl} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    <span className="font-bold text-gray-900">{product.name}</span>
                  </div>
                </td>
                <td className="px-8 py-4 text-sm text-gray-500">{product.category}</td>
                <td className="px-8 py-4 text-sm font-bold text-gray-900">{product.amount} {product.unit}</td>
                <td className="px-8 py-4 font-bold text-gray-900">{product.price.toLocaleString()} ₽</td>
                <td className="px-8 py-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setModal({ open: true, item: product })}
                      className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal.open && (
        <ItemModal 
          type="product" 
          item={modal.item} 
          onClose={() => setModal({ open: false })} 
          onSave={fetchProducts} 
        />
      )}
    </div>
  );
}

function ManageFeedback() {
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedback = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/feedback');
      const data = await res.json();
      setFeedback(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Удалить эту заявку?")) {
      try {
        const res = await fetch(`/api/feedback/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        fetchFeedback();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Заявки от клиентов</h1>
        <p className="text-gray-500 text-sm">Обработка входящих запросов</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          <div className="text-center py-12 text-gray-400">Загрузка...</div>
        ) : feedback.length === 0 ? (
          <div className="text-center py-12 text-gray-400">Заявок пока нет</div>
        ) : feedback.map((item) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-8"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-orange-500 font-bold">
                  {item.firstName[0]}{item.lastName[0]}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{item.lastName} {item.firstName}</h3>
                  <p className="text-xs text-gray-400">{item.createdAt ? new Date(item.createdAt).toLocaleString() : 'Недавно'}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Phone className="w-4 h-4" />
                  {item.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Mail className="w-4 h-4" />
                  {item.email}
                </div>
              </div>
              <p className="text-gray-600 bg-gray-50 p-4 rounded-xl text-sm italic">
                "{item.comment}"
              </p>
            </div>
            <button 
              onClick={() => handleDelete(item.id)}
              className="p-4 text-red-500 hover:bg-red-50 rounded-2xl transition-colors"
            >
              <Trash2 className="w-6 h-6" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ManageSlides() {
  const [slides, setSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean, item?: any }>({ open: false });

  const fetchSlides = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/slides');
      const data = await res.json();
      setSlides(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Удалить этот слайд?")) {
      try {
        const res = await fetch(`/api/slides/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        fetchSlides();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Управление слайдером</h1>
          <p className="text-gray-500 text-sm">Настройка главного экрана сайта</p>
        </div>
        <button 
          onClick={() => setModal({ open: true })}
          className="bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20"
        >
          <Plus className="w-5 h-5" />
          Добавить слайд
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {loading ? (
          <div className="col-span-full text-center py-12 text-gray-400">Загрузка...</div>
        ) : slides.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-400">Слайдов пока нет</div>
        ) : slides.map((slide) => (
          <motion.div 
            key={slide.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group"
          >
            <div className="h-48 relative overflow-hidden">
              <img src={slide.imageUrl} alt={slide.title} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all gap-4">
                <button 
                  onClick={() => setModal({ open: true, item: slide })}
                  className="p-3 bg-white rounded-full text-gray-900 hover:bg-orange-500 hover:text-white transition-all"
                >
                  <Edit3 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleDelete(slide.id)}
                  className="p-3 bg-white rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-2">
              <h3 className="font-bold text-gray-900 truncate">{slide.title}</h3>
              <p className="text-xs text-gray-400 truncate">{slide.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {modal.open && (
          <ItemModal 
            type="slide"
            item={modal.item}
            onClose={() => setModal({ open: false })}
            onSave={fetchSlides}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ManageSettings() {
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      setSettings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (key: string, value: string) => {
    setSaving(true);
    try {
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value })
      });
      fetchSettings();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-12 text-gray-400">Загрузка...</div>;

  return (
    <div className="space-y-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Настройки сайта</h1>
        <p className="text-gray-500 text-sm">Конфигурация уведомлений и общих параметров</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-8">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Уведомления</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Email для получения заявок</label>
              <input 
                type="email" 
                defaultValue={settings.admin_notification_email}
                onBlur={(e) => handleSave('admin_notification_email', e.target.value)}
                className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-orange-500 transition-all"
                placeholder="example@mail.ru"
              />
            </div>
            <p className="text-xs text-gray-400 italic mb-4">
              На этот адрес будут приходить уведомления о новых заявках с сайта и запросах на обратный звонок.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Почтовый сервер (SMTP)</h2>
          <p className="text-sm text-gray-500 mb-6">
            Для отправки писем используются настройки из переменных окружения (.env). 
            Если письма не приходят, проверьте правильность SMTP настроек.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
              <span className="text-[10px] font-bold text-orange-500 uppercase block mb-1">Статус</span>
              <span className="text-sm font-bold text-gray-900">Настроено в .env</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

