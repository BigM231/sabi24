"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, TrendingUp, Wifi } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image 
        src="https://images.unsplash.com/photo-1590099033615-be195f8d575c?w=1920"
        alt="African market traders"
        fill
        priority
        className="object-cover"
      />
      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/80 to-[#0F172A]/50 z-0" />
      
      {/* Background Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-sabi-green/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-sabi-gold/8 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sabi-green/10 border border-sabi-green/20 text-sabi-green text-sm font-medium mb-6"
            >
              <Wifi className="w-4 h-4" />
              Works offline — No internet needed
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] mb-4">
              Know your sales.{" "}
              <span className="bg-gradient-to-r from-sabi-green to-emerald-400 bg-clip-text text-transparent">
                Grow your business.
              </span>
            </h1>

            <p className="text-lg text-sabi-gold font-medium italic mb-4">
              &ldquo;Sabi wetin dey happen for your business — even without
              internet&rdquo;
            </p>

            <p className="text-base sm:text-lg text-text-secondary max-w-xl mx-auto lg:mx-0 mb-8">
              Track your daily sales, know your profit, and create content that
              brings more customers. In your language. On your phone. Even
              offline.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/signup"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full sabi-gradient-green text-white text-lg font-bold shadow-xl shadow-sabi-green/25 hover:shadow-sabi-green/40 transition-all hover:scale-[1.03] active:scale-[0.97]"
              >
                Start Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-border-primary text-text-primary text-lg font-semibold hover:hover:bg-bg-tertiary transition-all hover:border-border-primary">
                <Play className="w-5 h-5 text-sabi-green" />
                Watch how it works
              </button>
            </div>

            {/* Trust Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-10 flex items-center gap-3 justify-center lg:justify-start text-text-muted text-sm"
            >
              <div className="flex -space-x-2">
                {[
                  "bg-sabi-green",
                  "bg-sabi-gold",
                  "bg-sabi-info",
                  "bg-emerald-500",
                ].map((bg, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${bg} border-2 border-sabi-dark flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {["A", "K", "N", "M"][i]}
                  </div>
                ))}
              </div>
              <span>Used by traders in Lagos, Nairobi, Onitsha, Kano</span>
            </motion.div>
          </motion.div>

          {/* Right: Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Green glow behind phone */}
              <div className="absolute inset-0 sabi-glow-green rounded-[40px] scale-105" />

              {/* Phone Frame */}
              <div className="relative w-[280px] sm:w-[320px] bg-bg-card rounded-[36px] border border-border-primary shadow-2xl shadow-black/40 overflow-hidden">
                {/* Status Bar */}
                <div className="flex items-center justify-between px-6 pt-4 pb-2">
                  <span className="text-xs text-text-secondary">9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="w-3.5 h-2 rounded-sm bg-sabi-green" />
                  </div>
                </div>

                {/* App Header */}
                <div className="px-5 py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-text-secondary">
                        TODAY&apos;S SALES
                      </p>
                      <p className="text-[10px] text-text-muted">
                        March 19, 2026
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-sabi-green/20 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-sabi-green" />
                    </div>
                  </div>
                </div>

                {/* Big Number */}
                <div className="text-center py-4">
                  <p className="text-4xl sm:text-5xl font-bold text-text-primary">
                    ₦45,200
                  </p>
                  <p className="text-sm text-text-secondary mt-1">
                    15 sales today
                  </p>
                </div>

                {/* Record Sale Button */}
                <div className="px-5 pb-3">
                  <div className="w-full py-3.5 rounded-2xl sabi-gradient-green text-white text-center font-bold text-sm shadow-lg shadow-sabi-green/30">
                    + RECORD SALE
                  </div>
                </div>

                {/* Profit */}
                <div className="mx-5 p-3 rounded-xl bg-sabi-green/10 border border-sabi-green/20 mb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-secondary">
                      Today&apos;s Profit
                    </span>
                    <span className="text-sm font-bold text-sabi-green">
                      ₦33,200 ✅
                    </span>
                  </div>
                </div>

                {/* Recent Sales */}
                <div className="px-5 pb-5">
                  <p className="text-xs text-text-muted mb-2 font-medium">
                    Recent Sales
                  </p>
                  {[
                    { item: "Ankara fabric", price: "₦15,000", icon: "💰" },
                    { item: "Head tie", price: "₦5,000", icon: "💰" },
                    { item: "Lace material", price: "₦8,000", icon: "📱" },
                    { item: "Aso-oke", price: "₦17,200", icon: "💳" },
                  ].map((sale, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-2 border-b border-border-primary last:border-0"
                    >
                      <span className="text-sm text-text-secondary">
                        {sale.item}
                      </span>
                      <span className="text-sm font-medium text-text-primary">
                        {sale.price} {sale.icon}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Navigation */}
                <div className="flex items-center justify-around py-3 border-t border-border-primary bg-bg-primary/40">
                  {["Home", "Sell", "Report", "Me"].map((tab, i) => (
                    <div key={tab} className="flex flex-col items-center gap-0.5">
                      <div
                        className={`w-5 h-5 rounded-full ${
                          i === 0 ? "bg-sabi-green" : "bg-sabi-text-hint/30"
                        }`}
                      />
                      <span
                        className={`text-[9px] ${
                          i === 0
                            ? "text-sabi-green font-medium"
                            : "text-text-muted"
                        }`}
                      >
                        {tab}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-6 top-1/4 px-3 py-2 rounded-xl sabi-glass text-sm"
              >
                <span className="text-sabi-green font-bold">+₦15,000</span>
                <span className="text-text-secondary ml-1.5 text-xs">just now</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -left-4 bottom-1/3 px-3 py-2 rounded-xl sabi-glass text-sm"
              >
                <span className="text-sabi-gold">🔥</span>
                <span className="text-text-secondary ml-1.5 text-xs">
                  5-day streak!
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-sabi-dark to-transparent pointer-events-none" />
    </section>
  );
}
