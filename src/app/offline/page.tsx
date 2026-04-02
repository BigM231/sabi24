import Link from "next/link";
import { WifiOff, Calendar, ArrowRight, BarChart2 } from "lucide-react";

export const metadata = {
  title: "You are Offline | Sabi24",
  description: "Sabi24 works offline! You can still record sales.",
};

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-bg-card border border-border-primary rounded-3xl shadow-xl overflow-hidden p-8 text-center relative pointer-events-auto">
        
        {/* Decorative elements */}
        <div className="absolute top-0 inset-x-0 h-2 bg-sabi-gold"></div>
        
        <div className="w-20 h-20 bg-sabi-gold-bg rounded-full flex items-center justify-center mx-auto mb-6">
          <WifiOff size={40} className="text-sabi-gold" />
        </div>
        
        <h1 className="text-3xl font-bold mb-3">You&apos;re offline right now</h1>
        <p className="text-text-secondary mb-8">
          But don&apos;t worry &mdash; Sabi24 still works without internet!
        </p>
        
        <div className="bg-bg-secondary rounded-2xl p-5 text-left mb-6 border border-border-secondary">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <span className="text-sabi-green text-xl leading-none">✓</span> What you can do offline:
          </h3>
          <ul className="space-y-2 text-sm text-text-secondary mb-6 pl-6">
            <li className="relative before:absolute before:-left-4 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-text-muted before:rounded-full">Record sales</li>
            <li className="relative before:absolute before:-left-4 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-text-muted before:rounded-full">View your reports</li>
            <li className="relative before:absolute before:-left-4 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-text-muted before:rounded-full">Browse your content calendar</li>
            <li className="relative before:absolute before:-left-4 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-text-muted before:rounded-full">View saved posts</li>
          </ul>

          <h3 className="font-bold mb-3 flex items-center gap-2">
            <span className="text-sabi-gold text-xl leading-none">⏳</span> What needs internet:
          </h3>
          <ul className="space-y-2 text-sm text-text-secondary pl-6">
            <li className="relative before:absolute before:-left-4 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-text-muted before:rounded-full">Generate new AI content</li>
            <li className="relative before:absolute before:-left-4 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-text-muted before:rounded-full">Sync backup to cloud</li>
            <li className="relative before:absolute before:-left-4 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-text-muted before:rounded-full">View live admin dashboard</li>
          </ul>
        </div>

        <div className="space-y-3 mb-8">
          <Link href="/trader/dashboard" className="flex items-center justify-between w-full p-4 rounded-xl bg-bg-card border border-border-primary hover:border-sabi-green hover:shadow-sm transition-all group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sabi-green-bg flex items-center justify-center text-sabi-green">
                <BarChart2 size={20} />
              </div>
              <span className="font-medium">Go to Trader Dashboard</span>
            </div>
            <ArrowRight size={18} className="text-text-muted group-hover:text-sabi-green transform group-hover:translate-x-1 transition-all" />
          </Link>

          <Link href="/content/calendar" className="flex items-center justify-between w-full p-4 rounded-xl bg-bg-card border border-border-primary hover:border-info hover:shadow-sm transition-all group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-info-bg flex items-center justify-center text-info">
                <Calendar size={20} />
              </div>
              <span className="font-medium">Go to Content Calendar</span>
            </div>
            <ArrowRight size={18} className="text-text-muted group-hover:text-info transform group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
        
        <p className="text-xs text-text-hint">
          Everything will sync automatically when you&apos;re back online.
        </p>
      </div>

      <div className="mt-8 text-center text-sm text-text-muted max-w-sm">
        <p><strong>Pidgin:</strong> &quot;You no get internet now, but Sabi24 still dey work! You fit record sales, check your report, and see your content calendar. When internet come back, everything go sync.&quot;</p>
      </div>
    </div>
  );
}
