'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { CountrySelect } from '@/components/shared/CountrySelect';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export function CountryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [country, setCountry] = useState('NG');
  const [isSaving, setIsSaving] = useState(false);
  const [isDone, setIsDone] = useState(false);
  
  const supabase = createClient();

  useEffect(() => {
    async function checkCountry() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { data: profile } = await supabase
        .from('profiles')
        .select('country')
        .eq('id', session.user.id)
        .single();

      // If no country is set, show the modal
      if (!profile || !profile.country) {
        setIsOpen(true);
      }
    }
    checkCountry();
  }, [supabase]);

  const handleSave = async () => {
    setIsSaving(true);
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { error } = await supabase
      .from('profiles')
      .update({ country })
      .eq('id', session.user.id);

    if (!error) {
      setIsDone(true);
      setTimeout(() => {
        setIsOpen(false);
        window.location.reload(); // Refresh to apply currency everywhere
      }, 1500);
    }
    setIsSaving(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-md bg-bg-card border border-border-primary rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden"
          >
            {isDone ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 rounded-full bg-sabi-green/20 text-sabi-green flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-2xl font-bold text-text-primary mb-2">You&apos;re all set!</h2>
                <p className="text-text-muted">Setting up your local currency...</p>
              </div>
            ) : (
              <>
                <div className="absolute top-0 right-0 w-32 h-32 bg-sabi-green/5 rounded-full -mr-16 -mt-16 animate-pulse" />
                
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl sabi-gradient-green flex items-center justify-center text-white shadow-lg">
                    <Sparkles size={32} />
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-center text-text-primary mb-2">Quick Setup</h2>
                <p className="text-center text-text-secondary mb-8 text-sm">
                  Welcome to Sabi24! Please select your country to set your automatic currency and local formats.
                </p>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">
                      Choose Your Country
                    </label>
                    <CountrySelect value={country} onChange={setCountry} />
                  </div>

                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="w-full h-14 rounded-2xl sabi-gradient-green text-white font-bold text-lg shadow-lg shadow-sabi-green/20 hover:shadow-sabi-green/40 transition-all flex items-center justify-center"
                  >
                    {isSaving ? "Saving..." : "Start Now"}
                  </button>
                  
                  <p className="text-center text-[10px] text-text-muted font-medium uppercase tracking-tight">
                    You can always change this later in settings.
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
