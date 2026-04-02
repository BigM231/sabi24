"use client";

import { motion, type Variants } from "framer-motion";
import { BarChart3, Megaphone, ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

interface TraderMockup {
  type: "trader";
  header: string;
  items: { name: string; active: boolean }[];
  amount: string;
}

interface ContentMockup {
  type: "content";
  header: string;
  preview: string;
  platform: string;
}

interface FeatureData {
  icon: LucideIcon;
  title: string;
  description: string;
  cta: string;
  href: string;
  color: string;
  bgAccent: string;
  borderAccent: string;
  mockup: TraderMockup | ContentMockup;
}

const features: FeatureData[] = [
  {
    icon: BarChart3,
    title: "Track My Sales",
    description:
      "Record every sale in 2 taps. Know your daily profit instantly. See who owes you money. All offline.",
    cta: "Start Tracking",
    href: "/signup",
    color: "sabi-green",
    bgAccent: "bg-sabi-green/10",
    borderAccent: "border-sabi-green/20",
    mockup: {
      type: "trader",
      header: "RECORD SALE",
      items: [
        { name: "Ankara", active: true },
        { name: "Head tie", active: false },
        { name: "Lace", active: false },
      ],
      amount: "₦15,000",
    },
  },
  {
    icon: Megaphone,
    title: "Grow My Business",
    description:
      "AI writes social media posts for your business — in English, Pidgin, Yoruba, Hausa, Igbo, Swahili, or Zulu. Just approve and post.",
    cta: "Start Growing",
    href: "/signup",
    color: "sabi-gold",
    bgAccent: "bg-sabi-gold/10",
    borderAccent: "border-sabi-gold/20",
    mockup: {
      type: "content",
      header: "TODAY'S POST",
      preview:
        "Your ankara styles are not just fabric — they're confidence wrappers! 🔥",
      platform: "Instagram",
    },
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Two tools.{" "}
            <span className="bg-gradient-to-r from-sabi-green to-sabi-gold bg-clip-text text-transparent">
              Everything you need.
            </span>
          </h2>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className={`group relative rounded-3xl bg-bg-card border border-border-primary p-6 sm:p-8 hover:border-border-primary transition-all duration-300 overflow-hidden`}
            >
              {/* Background Glow */}
              <div
                className={`absolute top-0 right-0 w-[300px] h-[300px] ${
                  feature.color === "sabi-green"
                    ? "bg-sabi-green/5"
                    : "bg-sabi-gold/5"
                } rounded-full blur-[80px] pointer-events-none`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl ${feature.bgAccent} border ${feature.borderAccent} flex items-center justify-center mb-6`}
                >
                  <feature.icon
                    className={`w-7 h-7 ${
                      feature.color === "sabi-green"
                        ? "text-sabi-green"
                        : "text-sabi-gold"
                    }`}
                  />
                </div>

                {/* Text */}
                <h3 className="text-2xl font-bold text-text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-base text-text-secondary mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Mini Mockup */}
                <div
                  className={`rounded-2xl bg-bg-primary/80 border ${feature.borderAccent} p-4 mb-6`}
                >
                  <p className="text-[10px] tracking-wider text-text-muted font-semibold mb-3">
                    {feature.mockup.header}
                  </p>
                  {feature.mockup.type === "trader" ? (
                    <>
                      <div className="flex gap-2 mb-3">
                        {feature.mockup.items.map((item) => (
                          <span
                            key={item.name}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                              item.active
                                ? "bg-sabi-green/20 text-sabi-green border border-sabi-green/30"
                                : "hover:bg-bg-tertiary text-text-secondary border border-border-primary"
                            }`}
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                      <div className="text-center py-3">
                        <p className="text-2xl font-bold text-text-primary">
                          {feature.mockup.amount}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="text-sm text-text-primary leading-relaxed mb-3">
                        {feature.mockup.preview}
                      </p>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-sabi-gold" />
                        <span className="text-xs text-text-muted">
                          {feature.mockup.platform}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* CTA */}
                <Link
                  href={feature.href}
                  className={`inline-flex items-center gap-2 text-base font-semibold ${
                    feature.color === "sabi-green"
                      ? "text-sabi-green"
                      : "text-sabi-gold"
                  } group-hover:gap-3 transition-all`}
                >
                  {feature.cta}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
