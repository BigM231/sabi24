import { MarketingHero } from "@/components/shared/MarketingHero";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function TraderFeaturesPage() {
  const features = [
    { title: "Record sales in 2 taps", desc: "No complicated forms. Just enter amount and what you sold." },
    { title: "Know your profit instantly", desc: "Stop guessing. See exactly how much money you made today." },
    { title: "Track who owes you", desc: "Digital debt book so you never forget who bought on credit." },
    { title: "Works completely offline", desc: "No data? No internet? No problem. The app works 100% offline." },
  ];

  return (
    <main>
      <MarketingHero
        imageSrc="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1920"
        altText="African market woman"
        title={<>Track Every Sale.<br />Know Your Profit.</>}
        subtitle="For the market woman who wants to control her business without complicated spreadsheets."
      >
        <Link
          href="/signup"
          className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full sabi-gradient-green text-white text-lg font-bold shadow-xl shadow-sabi-green/25 hover:scale-[1.03] transition-all"
        >
          Start Tracking Free
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </MarketingHero>

      <section className="py-24 bg-bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 text-text-primary">
                Built specifically for your daily hustle.
              </h2>
              <div className="space-y-6">
                {features.map((f, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <CheckCircle2 className="w-6 h-6 text-sabi-green shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-text-primary mb-1">{f.title}</h3>
                      <p className="text-text-secondary">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Placeholder for phone mockups */}
            <div className="relative aspect-square rounded-[40px] border border-border-primary bg-bg-card flex items-center justify-center shadow-2xl overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-tr from-sabi-green/20 to-transparent opacity-50" />
               <p className="text-text-muted font-medium">Trader App Interface Preview</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
