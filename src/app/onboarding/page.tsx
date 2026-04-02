"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle2, Mic, ArrowRight, BarChart2, MessageSquare, Loader2 } from "lucide-react";

export default function OnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [, setUserIpCountry] = useState<string>("NG");
  
  const [data, setData] = useState({
    language: "",
    feature: "",
    businessDesc: "",
    currency: "NGN", // Default, will auto-detect
  });

  const supabase = createClient();

  // Basic IP Geolocation simulation (in real app, use the API route built in Phase 2.5)
  useEffect(() => {
    fetch('/api/geo')
      .then(res => res.json())
      .then(geo => {
        if (geo.country) {
          setUserIpCountry(geo.country);
          // Set currency based on simple map
          const currencyMap: Record<string, string> = {
            'NG': 'NGN', 'KE': 'KES', 'ZA': 'ZAR', 'GH': 'GHS', 'TZ': 'TZS', 'UG': 'UGX'
          };
          if (currencyMap[geo.country]) {
            setData(d => ({ ...d, currency: currencyMap[geo.country] }));
          }
        }
      })
      .catch(console.error);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const handleLanguageSelect = (lang: string) => {
    setData({ ...data, language: lang });
    setTimeout(() => setStep(2), 500);
  };

  const handleFeatureSelect = (feat: string) => {
    setData({ ...data, feature: feat });
    setTimeout(() => setStep(3), 500);
  };

  const handleComplete = async () => {
    setIsLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
      await supabase
        .from('profiles')
        .update({
          preferred_language: data.language,
          primary_feature: data.feature,
          business_description: data.businessDesc,
          currency: data.currency,
          onboarding_completed: true,
        })
        .eq('id', user.id);
    }
    
    setIsLoading(false);
    
    if (data.feature === 'trader' || data.feature === 'both') {
      router.push('/trader/sell');
    } else {
      router.push('/content/dashboard');
    }
  };

  // --- STEPS UI ---
  const renderStep1 = () => (
    <div className="max-w-3xl mx-auto py-8 px-4 w-full">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Which language is most comfortable for you?</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { id: 'en', icon: '🇳🇬', label: 'English', native: 'English' },
          { id: 'yo', icon: '🇳🇬', label: 'Yoruba', native: 'Èdè Yorùbá' },
          { id: 'ha', icon: '🇳🇬', label: 'Hausa', native: 'Hausa' },
          { id: 'ig', icon: '🇳🇬', label: 'Igbo', native: 'Asụsụ Igbo' },
          { id: 'pcm', icon: '🇳🇬', label: 'Pidgin', native: 'Naijá' },
          { id: 'sw', icon: '🇰🇪', label: 'Kiswahili', native: 'Kiswahili' },
          { id: 'zu', icon: '🇿🇦', label: 'isiZulu', native: 'isiZulu' },
        ].map((lang) => (
          <button
            key={lang.id}
            onClick={() => handleLanguageSelect(lang.id)}
            className={`min-h-[100px] rounded-2xl border-2 transition-all p-4 flex flex-col items-center justify-center text-center relative ${
              data.language === lang.id 
                ? 'border-sabi-green bg-sabi-green/5' 
                : 'border-border-primary bg-bg-card hover:border-sabi-green/50'
            }`}
          >
            {data.language === lang.id && (
              <div className="absolute top-2 right-2 text-sabi-green">
                <CheckCircle2 size={18} className="fill-current bg-white rounded-full" />
              </div>
            )}
            <span className="text-3xl mb-2">{lang.icon}</span>
            <span className="font-bold text-text-primary">{lang.label}</span>
            <span className="text-xs text-text-muted mt-1">{lang.native}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="max-w-xl mx-auto py-8 px-4 w-full">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">What do you need Sabi24 to help with?</h2>
      <div className="space-y-4">
        {[
          { id: 'trader', title: 'Track My Sales', desc: '"I sell things and want to know my daily profit"', icon: <BarChart2 size={32} className="text-sabi-green" /> },
          { id: 'content', title: 'Grow My Business Online', desc: '"I want social media posts that bring customers"', icon: <MessageSquare size={32} className="text-info" /> },
          { id: 'both', title: 'Both!', desc: '"I want to track sales AND create content"', icon: <CheckCircle2 size={32} className="text-sabi-gold" /> },
        ].map((feat) => (
          <button
            key={feat.id}
            onClick={() => handleFeatureSelect(feat.id)}
            className={`w-full text-left rounded-3xl border-2 transition-all p-6 flex items-center gap-6 ${
              data.feature === feat.id 
                ? 'border-sabi-green bg-sabi-green/5' 
                : 'border-border-primary bg-bg-card hover:border-sabi-green/50 hover:bg-bg-tertiary'
            }`}
          >
            <div className="w-16 h-16 shrink-0 bg-bg-secondary rounded-full flex items-center justify-center shadow-sm">
              {feat.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1 text-text-primary">{feat.title}</h3>
              <p className="text-text-secondary leading-snug">{feat.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="max-w-xl mx-auto py-8 px-4 w-full flex flex-col h-full">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold mb-3">Tell me about your business.</h2>
        <p className="text-text-secondary text-lg">Just talk like you&apos;d tell a friend.</p>
      </div>
      
      <div className="relative mb-8">
        <textarea
          value={data.businessDesc}
          onChange={(e) => setData({ ...data, businessDesc: e.target.value })}
          className="w-full min-h-[160px] p-6 rounded-3xl bg-bg-card border-2 border-border-primary focus:border-sabi-green focus:ring-4 focus:ring-sabi-green/10 text-lg resize-none transition-all placeholder:text-text-muted"
          placeholder="I sell..."
        />
        <button className="absolute bottom-6 right-6 w-12 h-12 rounded-full sabi-gradient-green text-white flex items-center justify-center shadow-md shadow-sabi-green/20 hover:scale-105 transition-transform">
          <Mic size={20} />
        </button>
      </div>
      
      <div className="mb-12">
        <p className="text-sm font-bold text-text-muted mb-3 uppercase tracking-wider">Examples to help you:</p>
        <div className="flex flex-wrap gap-2">
          {['"I sell ankara fabric at Balogun Market"', '"I have a phone repair shop in Nairobi"', '"I make and sell beaded jewelry online"', '"I run a small restaurant in Kano"'].map((str, i) => (
            <button 
              key={i} 
              onClick={() => setData({ ...data, businessDesc: str.replace(/"/g, '') })}
              className="text-left bg-bg-secondary hover:bg-bg-tertiary text-text-secondary border border-border-primary px-4 py-2 rounded-xl text-sm transition-colors"
            >
              {str}
            </button>
          ))}
        </div>
      </div>
      
      <div className="mt-auto pt-8 border-t border-border-primary flex justify-end">
        <button 
          onClick={() => {
            if (data.feature === 'content') setStep(5);
            else setStep(4);
          }}
          disabled={data.businessDesc.length < 10}
          className="pl-8 pr-6 h-14 rounded-full sabi-gradient-green text-white font-bold shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 transition-all text-lg"
        >
          Next Step <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="max-w-md mx-auto py-8 px-4 w-full flex flex-col h-full items-center text-center justify-center pt-20">
      <h2 className="text-3xl font-bold mb-10">What currency do you use?</h2>
      
      <p className="text-text-secondary mb-4">We detected:</p>
      <div className="text-4xl font-bold text-sabi-green mb-12">
        {data.currency === 'NGN' && '🇳🇬 Naira (₦)'}
        {data.currency === 'KES' && '🇰🇪 Shilling (KSh)'}
        {data.currency === 'ZAR' && '🇿🇦 Rand (R)'}
        {data.currency === 'GHS' && '🇬🇭 Cedi (GH₵)'}
        {data.currency === 'TZS' && '🇹🇿 Shilling (TSh)'}
        {!['NGN', 'KES', 'ZAR', 'GHS', 'TZS'].includes(data.currency) && data.currency}
      </div>
      
      <div className="w-full space-y-4">
        <button 
          onClick={() => setStep(5)}
          className="w-full h-14 rounded-full sabi-gradient-green text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
        >
          <CheckCircle2 size={24} /> Yes, that&apos;s right
        </button>
        
        <div className="relative mt-4">
          <select 
            value={data.currency}
            onChange={(e) => setData({ ...data, currency: e.target.value })}
            className="w-full h-14 px-6 rounded-full bg-bg-secondary border-2 border-border-primary text-text-primary font-bold text-center appearance-none"
          >
            <option value="NGN">🇳🇬 NGN - Naira</option>
            <option value="KES">🇰🇪 KES - Kenyan Shilling</option>
            <option value="ZAR">🇿🇦 ZAR - South African Rand</option>
            <option value="GHS">🇬🇭 GHS - Ghanaian Cedi</option>
            <option value="TZS">🇹🇿 TZS - Tanzanian Shilling</option>
            <option value="UGX">🇺🇬 UGX - Ugandan Shilling</option>
            <option value="USD">🇺🇸 USD - US Dollar</option>
          </select>
          <div className="absolute inset-y-0 right-6 flex items-center pointer-events-none">
            ▼
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="max-w-xl mx-auto py-8 px-4 w-full flex flex-col h-full items-center text-center justify-center pt-10">
      <div className="w-24 h-24 rounded-full sabi-green-bg flex items-center justify-center text-sabi-green mb-8 animate-pulse-green">
        <CheckCircle2 size={48} className="fill-current bg-white rounded-full" />
      </div>
      
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">You&apos;re all set! 🎉</h2>
      
      {data.feature === 'content' ? (
        <>
          <p className="text-xl text-text-secondary mb-10">Here&apos;s your first post &mdash; Day 1 of 21!</p>
          <div className="bg-bg-card border-2 border-border-primary rounded-3xl p-6 text-left w-full mb-10 shadow-lg relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full sabi-gradient-gold text-white flex items-center justify-center shadow-md font-bold text-xl ring-4 ring-bg-primary">
              AI
            </div>
            <p className="text-text-primary text-lg leading-relaxed pt-2">
              &quot;Hi everyone! 👋 I’m so excited to finally be sharing the story behind {data.businessDesc.split(' ')[2] || 'my business'} with you all. It’s been a crazy journey getting here, and there’s so much more to come. Drop a ❤️ if you’ve ever followed a passion project!&quot;
            </p>
          </div>
          <button 
            onClick={handleComplete}
            disabled={isLoading}
            className="w-full h-16 rounded-full sabi-gradient-green text-white font-bold text-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all disabled:opacity-70 flex items-center justify-center gap-3"
          >
            {isLoading ? <Loader2 size={24} className="animate-spin" /> : <>Go to Dashboard <ArrowRight size={24} /></>}
          </button>
        </>
      ) : (
        <>
          <p className="text-xl text-text-secondary mb-12">Let&apos;s record your first sale.<br/>What did you sell today?</p>
          <button 
            onClick={handleComplete}
            disabled={isLoading}
            className="w-full max-w-sm h-16 rounded-full sabi-gradient-green text-white font-bold text-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all disabled:opacity-70 flex items-center justify-center gap-3"
          >
            {isLoading ? <Loader2 size={24} className="animate-spin" /> : <>Record My First Sale <ArrowRight size={24} /></>}
          </button>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col font-sans">
      {/* Top Progress Bar Area */}
      <div className="pt-12 pb-6 px-4">
        <div className="max-w-md mx-auto flex justify-center gap-3">
          {[1, 2, 3, 4, 5].map((dot) => (
            <button
              key={dot}
              onClick={() => dot < step && setStep(dot)}
              className={`rounded-full transition-all duration-300 ${
                dot === step ? 'w-4 h-4 bg-sabi-green ring-4 ring-sabi-green/20' :
                dot < step ? 'w-3 h-3 bg-sabi-green cursor-pointer hover:bg-sabi-green-hover' : 
                'w-3 h-3 bg-border-primary'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Slide Container */}
      <div className="flex-1 overflow-x-hidden relative flex">
        <AnimatePresence mode="wait" custom={1}>
          <motion.div
            key={step}
            custom={1}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 w-full h-full flex flex-col overflow-y-auto"
          >
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderStep4()}
            {step === 5 && renderStep5()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
