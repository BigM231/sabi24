"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const emailRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  // Auto-focus email on load
  useEffect(() => {
    if (emailRef.current) {
      emailRef.current.focus();
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsLoading(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError("The password no correct o. Try again. (That password doesn't look right)");
      setIsLoading(false);
      return;
    }

    router.push("/home");
    router.refresh();
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center p-4 pt-12 md:pt-20">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-12 h-12 rounded-xl sabi-gradient-green flex items-center justify-center font-bold text-white text-2xl shadow-lg">
              S
            </div>
            <span className="text-3xl font-bold text-text-primary">
              Sabi<span className="text-sabi-green">24</span>
            </span>
          </Link>
        </div>

        <div className="bg-bg-card border border-border-primary rounded-3xl p-6 sm:p-8 shadow-sm">
          <h1 className="text-2xl font-bold mb-8 text-center">Welcome back</h1>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-danger-bg border border-danger/20 text-danger-text flex items-start gap-3">
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                Email Address
              </label>
              <input
                ref={emailRef}
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 h-12 rounded-xl bg-bg-secondary border border-border-primary text-text-primary text-lg placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-sabi-green/50 focus:border-sabi-green transition-all"
                placeholder="you@email.com"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="block text-sm font-medium text-text-primary">
                  Password
                </label>
                <Link href="/forgot-password" className="text-sm text-sabi-green font-medium hover:text-sabi-green-hover transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-4 pr-12 h-12 rounded-xl bg-bg-secondary border text-text-primary text-lg placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-sabi-green/50 transition-all ${error ? 'border-danger focus:border-danger' : 'border-border-primary focus:border-sabi-green'}`}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 px-4 flex items-center text-text-muted hover:text-text-primary"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || isGoogleLoading || !email || !password}
              className="w-full h-12 rounded-xl sabi-gradient-green text-white font-bold text-lg shadow-md shadow-sabi-green/20 hover:shadow-sabi-green/40 disabled:opacity-70 disabled:cursor-not-allowed transition-all mt-4 flex items-center justify-center"
            >
              {isLoading ? <Loader2 size={24} className="animate-spin" /> : "Log In"}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-primary"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-bg-card text-text-muted">— or —</span>
            </div>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={isLoading || isGoogleLoading}
            className="w-full h-12 rounded-xl bg-bg-primary text-text-primary border-2 border-border-primary hover:border-text-muted hover:bg-bg-secondary font-bold text-lg disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
          >
            {isGoogleLoading ? (
              <Loader2 size={24} className="animate-spin" />
            ) : (
              <>
                <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </>
            )}
          </button>
        </div>

        <div className="mt-8 text-center text-text-secondary">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-bold text-sabi-green hover:underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
