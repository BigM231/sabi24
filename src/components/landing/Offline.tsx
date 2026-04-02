"use client";

import { motion } from "framer-motion";
import { WifiOff, Battery, Download, RefreshCw } from "lucide-react";

const offlineFeatures = [
  {
    icon: WifiOff,
    text: "Record sales with zero internet",
  },
  {
    icon: Download,
    text: "All data stored safely on your phone",
  },
  {
    icon: RefreshCw,
    text: "Auto-syncs when you reconnect",
  },
  {
    icon: Battery,
    text: "Light on battery, heavy on value",
  },
];

export default function Offline() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-sabi-card to-sabi-dark border border-border-primary overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left: Content */}
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-6">
                  <WifiOff className="w-4 h-4" />
                  No internet? No wahala.
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
                  Everything works{" "}
                  <span className="text-sabi-green">offline</span>
                </h2>

                <p className="text-base text-text-secondary mb-6 leading-relaxed">
                  Your sales, your content, your data — always on your phone.
                  Syncs when you&apos;re back online. No wahala.
                </p>

                <p className="text-sm text-sabi-gold italic mb-8">
                  &ldquo;Even if NEPA take light and data finish, Sabi24 still
                  dey work.&rdquo;
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {offlineFeatures.map((feat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-xl bg-sabi-green/10 border border-sabi-green/20 flex items-center justify-center flex-shrink-0">
                        <feat.icon className="w-5 h-5 text-sabi-green" />
                      </div>
                      <span className="text-sm text-text-secondary">
                        {feat.text}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex items-center justify-center p-8 sm:p-12"
            >
              <div className="relative">
                {/* Glow */}
                <div className="absolute inset-0 bg-sabi-green/10 rounded-full blur-[60px]" />

                {/* Phone showing offline state */}
                <div className="relative w-[240px] bg-bg-card rounded-[32px] border border-border-primary shadow-2xl shadow-black/40 overflow-hidden">
                  <div className="flex items-center justify-between px-5 pt-4 pb-2">
                    <span className="text-xs text-text-secondary">9:41</span>
                    <div className="flex items-center gap-1.5">
                      <WifiOff className="w-3 h-3 text-red-400" />
                      <div className="w-3.5 h-2 rounded-sm bg-sabi-green" />
                    </div>
                  </div>

                  {/* Offline Banner */}
                  <div className="mx-4 mb-3 px-3 py-2 rounded-lg bg-sabi-gold/10 border border-sabi-gold/20 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-sabi-gold animate-pulse" />
                    <span className="text-[11px] text-sabi-gold font-medium">
                      Offline — will sync later
                    </span>
                  </div>

                  <div className="text-center py-3">
                    <p className="text-3xl font-bold text-text-primary">₦45,200</p>
                    <p className="text-xs text-text-secondary mt-1">
                      15 sales today
                    </p>
                  </div>

                  <div className="mx-4 mb-4">
                    <div className="w-full py-3 rounded-2xl sabi-gradient-green text-white text-center font-bold text-sm">
                      + RECORD SALE
                    </div>
                  </div>

                  {/* Pending sync items */}
                  <div className="px-4 pb-5">
                    <p className="text-[10px] text-text-muted mb-2">
                      PENDING SYNC (3)
                    </p>
                    {["Ankara ₦15,000", "Head tie ₦5,000", "Lace ₦8,000"].map(
                      (item, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between py-1.5"
                        >
                          <span className="text-xs text-text-secondary">
                            {item}
                          </span>
                          <RefreshCw className="w-3 h-3 text-sabi-gold animate-spin" />
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
