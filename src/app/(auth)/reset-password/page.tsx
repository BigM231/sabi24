"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const isMatching = password && confirmPassword && password === confirmPassword;
  const isLengthOk = password.length >= 8;
  const canSubmit = isMatching && isLengthOk && !isLoading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    
    setIsLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({
      password: confirmPassword,
    });
    
    setIsLoading(false);
    
    if (error) {
      // Handle error state gracefully in future
      return;
    }

    setIsSuccess(true);
    setTimeout(() => {
      router.push("/login"); // Auto redirect
    }, 3000);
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
          {isSuccess ? (
             <div className="text-center py-6">
             <div className="w-16 h-16 rounded-full bg-sabi-green-bg flex items-center justify-center text-sabi-green mx-auto mb-6">
               <ShieldCheck size={32} />
             </div>
             <h2 className="text-2xl font-bold mb-3">Password Updated!</h2>
             <p className="text-text-secondary mb-8 text-sm">
               Your password has been successfully changed. Redirecting securely to login...
             </p>
             <div className="w-8 h-8 rounded-full border-t-2 border-r-2 border-sabi-green animate-spin mx-auto"></div>
           </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold mb-8 text-center">Set your new password</h1>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="pass" className="block text-sm font-medium text-text-primary mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted">
                      <Lock size={18} />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="pass"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-11 pr-11 py-3 rounded-xl bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-sabi-green/50 focus:border-sabi-green transition-all"
                      placeholder="Minimum 8 characters"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-text-muted hover:text-text-primary"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {password.length > 0 && (
                    <p className={`text-xs mt-2 font-medium ${isLengthOk ? 'text-sabi-green' : 'text-sabi-warning'}`}>
                      {isLengthOk ? "✓ 8 or more characters" : "Needs to be at least 8 characters"}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="confirm" className="block text-sm font-medium text-text-primary mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted">
                      <Lock size={18} />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="confirm"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-bg-secondary border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-sabi-green/50 transition-all ${
                        confirmPassword.length > 0 
                          ? isMatching 
                            ? 'border-sabi-green' 
                            : 'border-sabi-danger'
                          : 'border-border-primary focus:border-sabi-green'
                      }`}
                      placeholder="Repeat new password"
                      required
                    />
                  </div>
                  {confirmPassword.length > 0 && !isMatching && (
                    <p className="text-xs text-sabi-danger mt-2 font-medium">Passwords do not match</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="w-full py-3 rounded-full sabi-gradient-green text-white font-semibold shadow-md shadow-sabi-green/20 hover:shadow-sabi-green/40 disabled:opacity-70 disabled:cursor-not-allowed transition-all mt-6"
                >
                  {isLoading ? "Updating..." : "Update Password"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
