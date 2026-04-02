import { MarketingHero } from "@/components/shared/MarketingHero";
import { DynamicPrice } from "@/components/shared/DynamicPrice";
import { PRICING_TIERS } from "@/lib/utils/pricing";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function PricingPage() {
  return (
    <main>
      <MarketingHero
        imageSrc="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1920"
        altText="Successful African Entrepreneur"
        title={<>Simple pricing.<br />No surprises.</>}
        subtitle="Start for free. Upgrade when your business grows."
      />

      <section className="py-24 bg-bg-primary relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto -mt-32 relative z-20">
            {Object.values(PRICING_TIERS).map((tier, idx) => (
              <div 
                key={tier.name}
                className={`rounded-[32px] p-8 border ${
                  idx === 1 
                    ? 'bg-bg-card border-sabi-green shadow-2xl shadow-sabi-green/20 relative scale-105' 
                    : 'bg-bg-card/50 border-border-primary backdrop-blur-sm'
                } flex flex-col`}
              >
                {idx === 1 && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sabi-green text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-text-primary mb-2">{tier.name}</h3>
                <div className="text-4xl font-bold text-white mb-6 pt-4 pb-2 border-b border-border-primary">
                  <DynamicPrice usdCents={tier.priceUsdCents} period="/mo" />
                </div>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex gap-3 text-text-secondary text-sm items-start">
                      <CheckCircle2 className={`w-5 h-5 shrink-0 ${idx === 1 ? 'text-sabi-green' : 'text-text-muted'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  href="/signup"
                  className={`w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all ${
                    idx === 1
                      ? 'sabi-gradient-green text-white hover:shadow-lg shadow-sabi-green/30'
                      : 'hover:bg-bg-tertiary text-white hover:bg-white/10 border border-border-primary'
                  }`}
                >
                  {idx === 0 ? 'Start Free' : 'Upgrade Now'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
