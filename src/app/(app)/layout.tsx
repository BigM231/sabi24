"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import TopBar from "@/components/app/TopBar";
import BottomNav from "@/components/app/BottomNav";
import { useBackgroundSync } from "@/lib/hooks/useBackgroundSync";
import { trackEvent } from "@/lib/analytics/track";
import { CountryModal } from "@/components/shared/CountryModal";
import "@/lib/analytics/error-reporter"; 

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  useBackgroundSync();

  useEffect(() => {
    trackEvent('page_view', { path: pathname });
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary">
      <CountryModal />
      <TopBar />
      <main className="flex-1 w-full max-w-7xl mx-auto pb-20 md:pb-0 md:pl-20">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
