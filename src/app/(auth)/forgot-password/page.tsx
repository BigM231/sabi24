"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    
    setIsLoading(false);
    
    if (error) {
      // In a real app we might show an error, but for security, 
      // often we just show success anyway to prevent email enumeration
      setSubmitted(true); 
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl sabi-gradient-green flex items-center justify-center font-bold text-white text-xl shadow-lg">
              S
            </div>
            <span className="text-2xl font-bold text-text-primary">
              Sabi<span className="text-sabi-green">24</span>
            </span>
          </div>
        </div>

        <div className="bg-bg-card border border-border-primary rounded-3xl p-6 sm:p-8 shadow-sm">
          {submitted ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-sabi-green-bg flex items-center justify-center text-sabi-green mx-auto mb-6">
                <CheckCircle size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-3">Check your email!</h2>
              <p className="text-text-secondary mb-8">
                We sent a link to reset your password to <strong>{email}</strong>. If you don&apos;t see it, check your spam folder.
              </p>
              <Link href="/login" className="block w-full py-3 rounded-full bg-bg-secondary text-text-primary border border-border-primary hover:bg-bg-tertiary transition-colors font-medium">
                Return to Login
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold mb-3 text-center">Forgot your password?</h1>
              <p className="text-text-secondary text-center mb-8">
                No wahala! Enter your email and we&apos;ll send you a link to reset it.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted">
                      <Mail size={18} />
                    </div>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 rounded-xl bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-sabi-green/50 focus:border-sabi-green transition-all"
                      placeholder="e.g. adeyemi@example.com"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !email}
                  className="w-full py-3 rounded-full sabi-gradient-green text-white font-semibold shadow-md shadow-sabi-green/20 hover:shadow-sabi-green/40 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                >
                  {isLoading ? "Sending..." : "Send Reset Link"}
                </button>
              </form>
            </>
          )}
        </div>

        <div className="mt-8 text-center">
          <Link href="/login" className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary transition-colors text-sm font-medium">
            <ArrowLeft size={16} />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
