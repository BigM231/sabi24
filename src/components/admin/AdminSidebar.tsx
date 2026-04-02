"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Users, BarChart3, Brain, 
  MessageSquare, AlertTriangle, Menu, X, ArrowLeft 
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const adminNavItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
  { icon: Users, label: 'Users', href: '/admin/users' },
  { icon: BarChart3, label: 'Analytics', href: '/admin/analytics' },
  { icon: Brain, label: 'AI Usage', href: '/admin/ai' },
  { icon: MessageSquare, label: 'Feedback', href: '/admin/feedback' },
  { icon: AlertTriangle, label: 'Errors', href: '/admin/errors' },
];

export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-bg-card border border-border-primary rounded-xl shadow-lg text-text-primary"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Content */}
      <AnimatePresence>
        {(isOpen || typeof window !== 'undefined' && window.innerWidth >= 1024) && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className={`fixed inset-y-0 left-0 w-64 bg-bg-card border-r border-border-primary z-40 lg:sticky flex flex-col p-6 h-screen ${isOpen ? 'block' : 'hidden lg:flex'}`}
          >
            <div className="flex items-center gap-2 mb-10">
              <div className="w-8 h-8 rounded-lg sabi-gradient-green flex items-center justify-center font-bold text-white text-sm">S</div>
              <span className="font-bold text-text-primary text-xl tracking-tight">Sabi<span className="text-sabi-green">Admin</span></span>
            </div>

            <nav className="flex-1 space-y-2">
              {adminNavItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      isActive 
                        ? 'bg-sabi-green text-white shadow-lg shadow-sabi-green/20' 
                        : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
                    }`}
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-border-primary">
              <Link
                href="/home"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-all"
              >
                <ArrowLeft size={20} />
                <span className="font-medium">Exit Admin</span>
              </Link>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
      
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-30 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
