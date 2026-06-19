import React, { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation,
  useNavigate
} from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  Instagram, 
  Send, 
  Menu, 
  X, 
  ChevronRight,
  MapPin,
  Clock,
  ShieldCheck,
  Zap,
  Settings,
  LogOut,
  User as UserIcon,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from './types';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Supply from './pages/Supply';
import Works from './pages/Works';
import About from './pages/About';
import Contacts from './pages/Contacts';
import Admin from './pages/Admin';
import Login from './pages/Login';

// Components
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CallbackModal from './components/CallbackModal';

import ThinkingAssistant from './components/ThinkingAssistant';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        console.error("Auth check failed", err);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
        <Header onCallbackClick={() => setIsCallbackOpen(true)} user={user} />
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/supply" element={<Supply />} />
            <Route path="/works" element={<Works />} />
            <Route path="/about" element={<About />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin/*" element={<Admin user={user} />} />
          </Routes>
        </main>

        <Footer />
        
        <AnimatePresence>
          {isCallbackOpen && (
            <CallbackModal onClose={() => setIsCallbackOpen(false)} />
          )}
        </AnimatePresence>

        <ThinkingAssistant />

        {/* Floating Action Button for Callback */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsCallbackOpen(true)}
          className="fixed bottom-8 right-8 z-40 bg-orange-500 text-white p-4 rounded-full shadow-2xl hover:bg-orange-600 transition-colors"
        >
          <Phone className="w-6 h-6" />
        </motion.button>
      </div>
    </Router>
  );
}
