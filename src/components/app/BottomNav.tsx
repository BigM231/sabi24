"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, DollarSign, Sparkles, BarChart3, User } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();
  
  const isContentMode = pathname?.startsWith('/content');

  const navItems = [
    { icon: Home, label: 'Home', href: '/home', special: false },
    { 
      icon: DollarSign, 
      label: 'Sell', 
      href: '/trader/sell', 
      special: !isContentMode // Green accent only heavily if trader mode
    },
    { 
      icon: Sparkles, 
      label: 'Create', 
      href: '/content/create', 
      special: isContentMode 
    },
    { icon: BarChart3, label: 'Reports', href: '/trader/dashboard', special: false },
    { icon: User, label: 'Profile', href: '/profile', special: false },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-bg-card border-t border-border-primary z-50 px-2 sm:px-6 md:hidden flex items-center justify-between pb-safe">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
        const Icon = item.icon;
        
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
              item.special && isActive
                ? 'text-sabi-green'
                : item.special && !isActive
                ? 'text-sabi-green/60 hover:text-sabi-green active:scale-95'
                : isActive 
                ? 'text-text-primary' 
                : 'text-text-muted hover:text-text-secondary active:scale-95'
            }`}
          >
            <div className={`relative flex items-center justify-center ${
              item.special ? 'w-10 h-10 rounded-full ' + (isActive ? 'bg-sabi-green-bg' : 'bg-bg-secondary') : 'mb-1'
            }`}>
              <Icon size={item.special ? 22 : 20} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] sm:text-xs font-semibold ${item.special ? 'mt-0.5' : ''}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
