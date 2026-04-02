"use client";

import { motion } from "framer-motion";
import { MessageSquare, LayoutDashboard, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Tell Sabi24 about your business",
    description:
      "Just talk like you'd tell a friend. We'll figure out the rest.",
    color: "text-sabi-green",
    bg: "bg-sabi-green/10",
    border: "border-sabi-green/20",
  },
  {
    number: "02",
    icon: LayoutDashboard,
    title: "Start tracking sales or creating content",
    description:
      "Record every sale. Create social media posts. Two taps, done.",
    color: "text-sabi-gold",
    bg: "bg-sabi-gold/10",
    border: "border-sabi-gold/20",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Watch your business grow",
    description:
      "Get daily profits, weekly insights, and content that brings customers.",
    color: "text-sabi-green",
    bg: "bg-sabi-green/10",
    border: "border-sabi-green/20",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 relative bg-gradient-to-b from-sabi-dark via-[#0B1120] to-sabi-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            3 steps.{" "}
            <span className="text-sabi-gold">That&apos;s it.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-px bg-gradient-to-r from-sabi-green/30 via-sabi-gold/30 to-sabi-green/30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative text-center"
            >
              {/* Step Circle */}
              <div className="relative z-10 mx-auto mb-6">
                <div
                  className={`w-20 h-20 rounded-2xl ${step.bg} border ${step.border} flex items-center justify-center mx-auto relative`}
                >
                  <step.icon className={`w-8 h-8 ${step.color}`} />
                  <div
                    className={`absolute -top-2 -right-2 w-7 h-7 rounded-lg sabi-gradient-green flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {step.number}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-text-primary mb-3">
                {step.title}
              </h3>
              <p className="text-base text-text-secondary max-w-[280px] mx-auto leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
