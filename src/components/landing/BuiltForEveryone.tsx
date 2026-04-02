"use client";

import { motion } from "framer-motion";

export default function BuiltForEveryone() {
  return (
    <section className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            From Balogun Market to{" "}
            <span className="bg-gradient-to-r from-sabi-green to-sabi-gold bg-clip-text text-transparent">
              Boardroom
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Market Trader */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-bg-card border border-border-primary overflow-hidden"
          >
            {/* Visual Header */}
            <div className="relative h-48 bg-gradient-to-br from-sabi-green/20 to-sabi-green/5 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">👩🏾‍💼</div>
                <p className="text-sm text-sabi-green font-semibold">
                  Simple Mode
                </p>
              </div>
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-sabi-green/20 text-sabi-green text-xs font-semibold">
                Trader
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-bold text-text-primary mb-2">
                Mama Adunni
              </h3>
              <p className="text-sm text-text-muted mb-4">
                Sells ankara in Balogun Market, Lagos
              </p>
              <div className="p-4 rounded-2xl bg-bg-primary/60 border border-sabi-green/10 mb-4">
                <p className="text-text-primary text-sm leading-relaxed">
                  &ldquo;Sabi24 tells her she made{" "}
                  <span className="text-sabi-green font-bold">
                    ₦33,200 profit
                  </span>{" "}
                  today. She doesn&apos;t need a calculator. She doesn&apos;t
                  need Excel. She just taps and sells.&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-1 flex-1 rounded-full bg-sabi-green/20">
                  <div className="h-full w-3/4 rounded-full sabi-gradient-green" />
                </div>
                <span className="text-xs text-text-secondary">
                  2 taps to record
                </span>
              </div>
            </div>
          </motion.div>

          {/* Professional */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-bg-card border border-border-primary overflow-hidden"
          >
            {/* Visual Header */}
            <div className="relative h-48 bg-gradient-to-br from-sabi-gold/20 to-sabi-gold/5 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">👨🏾‍💻</div>
                <p className="text-sm text-sabi-gold font-semibold">
                  Advanced Mode
                </p>
              </div>
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-sabi-gold/20 text-sabi-gold text-xs font-semibold">
                SME
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-bold text-text-primary mb-2">Kwame</h3>
              <p className="text-sm text-text-muted mb-4">
                Runs a tech startup in Nairobi, Kenya
              </p>
              <div className="p-4 rounded-2xl bg-bg-primary/60 border border-sabi-gold/10 mb-4">
                <p className="text-text-primary text-sm leading-relaxed">
                  &ldquo;Sabi24 creates his{" "}
                  <span className="text-sabi-gold font-bold">
                    LinkedIn content strategy
                  </span>
                  . Hook types, platform optimization, engagement analytics —
                  all tailored for East African tech audiences.&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-1 flex-1 rounded-full bg-sabi-gold/20">
                  <div className="h-full w-4/5 rounded-full sabi-gradient-gold" />
                </div>
                <span className="text-xs text-text-secondary">
                  21-day calendar
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Center Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full sabi-glass">
            <span className="text-text-primary font-semibold">Same app.</span>
            <span className="text-text-secondary">Same engine.</span>
            <span className="bg-gradient-to-r from-sabi-green to-sabi-gold bg-clip-text text-transparent font-bold">
              Your level.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
