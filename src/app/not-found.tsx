import Link from "next/link";
import { Search, Home, LayoutDashboard } from "lucide-react";

export const metadata = {
  title: "Page Not Found | Sabi24",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-bg-card border border-border-primary rounded-3xl shadow-xl overflow-hidden p-8 text-center">
        
        <div className="w-20 h-20 bg-bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 border border-border-primary">
          <Search size={40} className="text-text-muted" />
        </div>
        
        <h1 className="text-4xl font-bold mb-3">404</h1>
        <h2 className="text-xl font-medium mb-4">Page not found</h2>
        <p className="text-text-secondary mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Link href="/" className="flex items-center gap-2 px-6 py-3 rounded-full bg-bg-secondary text-text-primary border border-border-primary hover:bg-bg-tertiary transition-colors font-medium w-full sm:w-auto justify-center">
            <Home size={18} />
            Go Home
          </Link>
          <Link href="/login" className="flex items-center gap-2 px-6 py-3 rounded-full sabi-gradient-green text-white font-medium shadow-md shadow-sabi-green/20 hover:shadow-sabi-green/40 transition-shadow w-full sm:w-auto justify-center">
            <LayoutDashboard size={18} />
            Go to Dashboard
          </Link>
        </div>
        
        <div className="p-4 bg-sabi-gold-bg border border-sabi-gold/20 rounded-xl">
          <p className="text-sm text-sabi-gold-dark font-medium">
            <strong>Pidgin:</strong> &quot;This page no dey o! Make you go back home.&quot;
          </p>
        </div>
      </div>
    </div>
  );
}
