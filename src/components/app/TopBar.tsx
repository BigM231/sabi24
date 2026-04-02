"use client";

import { usePathname } from "next/navigation";
import { Bell } from "lucide-react";
import SyncIndicator from "../trader/SyncIndicator";

// Replace local imports when ThemeToggle is standardized
import { ThemeToggle } from "../shared/ThemeToggle";

export default function TopBar() {
  const pathname = usePathname();
  
  // Clean headers for action screens
  if (pathname === '/trader/sell' || pathname === '/trader/expenses') return null;

  return (
    <header className="sticky top-0 left-0 right-0 h-16 bg-bg-primary/95 backdrop-blur-md border-b border-border-primary z-40 px-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
         <div className="w-9 h-9 rounded-xl sabi-gradient-green flex items-center justify-center font-bold text-white text-lg shadow-sm">S</div>
         <span className="font-bold text-text-primary text-lg tracking-tight hidden sm:block">Sabi<span className="text-sabi-green">24</span></span>
      </div>
      <div className="flex items-center gap-3">
        <SyncIndicator />
        <div className="hidden sm:block">
           <ThemeToggle />
        </div>
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-danger ring-2 ring-bg-primary"></span>
        </button>
      </div>
    </header>
  );
}
