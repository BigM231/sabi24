"use client";

import { motion } from "framer-motion";
import { Star, TrendingUp, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mama Adunni",
    business: "Ankara Fabrics",
    location: "Lagos, Nigeria",
    quote:
      "Before Sabi24, I no know say I dey lose money on Mondays. Now I sabi my profit every day! My sales don increase 40% since I start to track.",
    beforeMetric: "₦150K/month",
    afterMetric: "₦210K/month",
    language: "Pidgin",
    avatar: "👩🏾‍💼",
    rating: 5,
  },
  {
    name: "Kwame Asante",
    business: "TechBridge Solutions",
    location: "Nairobi, Kenya",
    quote:
      "I was spending 2 hours daily creating content. Sabi24's AI writes posts that sound exactly like our brand — in minutes. Our LinkedIn engagement went up 3x.",
    beforeMetric: "2 hrs/day on content",
    afterMetric: "15 mins/day",
    language: "English",
    avatar: "👨🏾‍💻",
    rating: 5,
  },
  {
    name: "Ngozi Okafor",
    business: "Spice & Seasoning",
    location: "Onitsha, Nigeria",
    quote:
      "Customers wey owe me money — Sabi24 help me track all of them. I don recover ₦180,000 wey I for forget. This app na correct helper!",
    beforeMetric: "₦180K in bad debts",
    afterMetric: "₦12K remaining",
    language: "Pidgin",
    avatar: "👩🏾‍🍳",
    rating: 5,
  },
  {
    name: "Fatima Ibrahim",
    business: "Fatima's Kitchen",
    location: "Kano, Nigeria",
    quote:
      "Na my daughter show me this app. I no go school but I fit use am well well. The voice feature and big buttons make everything easy!",
    beforeMetric: "No records",
    afterMetric: "Daily tracking",
    language: "Hausa",
    avatar: "👩🏾",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 relative bg-gradient-to-b from-sabi-dark via-[#0B1120] to-sabi-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            They started.{" "}
            <span className="text-sabi-green">They grew.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl bg-bg-card border border-border-primary p-6 flex flex-col hover:border-border-primary transition-colors"
            >
              {/* Top: Avatar + Stars */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-sabi-green/10 flex items-center justify-center text-2xl">
                  {t.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-text-primary">
                    {t.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {t.business}
                  </p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-sabi-gold text-sabi-gold"
                  />
                ))}
              </div>

              {/* Quote */}
              <div className="relative flex-1 mb-4">
                <Quote className="absolute -top-1 -left-1 w-5 h-5 text-sabi-green/20" />
                <p className="text-sm text-text-secondary leading-relaxed pl-5">
                  {t.quote}
                </p>
              </div>

              {/* Before/After */}
              <div className="rounded-xl bg-bg-primary/60 border border-border-primary p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-center flex-1">
                    <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">
                      Before
                    </p>
                    <p className="text-xs font-semibold text-text-secondary">
                      {t.beforeMetric}
                    </p>
                  </div>
                  <TrendingUp className="w-4 h-4 text-sabi-green flex-shrink-0" />
                  <div className="text-center flex-1">
                    <p className="text-[10px] text-text-muted uppercase tracking-wider mb-1">
                      After
                    </p>
                    <p className="text-xs font-bold text-sabi-green">
                      {t.afterMetric}
                    </p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <p className="text-[11px] text-text-muted mt-3">
                📍 {t.location}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
