import { MarketingHero } from "@/components/shared/MarketingHero";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function ContentFeaturesPage() {
  const features = [
    { title: "Generate posts in 7 languages", desc: "Speak directly to your audience in English, Pidgin, Hausa, Yoruba, Igbo, Swahili, or Zulu." },
    { title: "4-month proven calendar", desc: "Stop guessing what to post. Follow a structured 84-day content plan that builds demand." },
    { title: "Never run out of ideas", desc: "The Content Engine learns about your business and suggests hooks tailored to your industry." },
    { title: "Works completely offline", desc: "Draft and plan your entire month's content even when you don't have internet." },
  ];

  return (
    <main>
      <MarketingHero
        imageSrc="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1920"
        altText="African SME owner"
        title={<>Content That Actually<br />Builds Demand.</>}
        subtitle="For the business owner who wants to be visible online, but doesn't know what to post."
      >
        <Link
          href="/signup"
          className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full sabi-gradient-green text-white text-lg font-bold shadow-xl shadow-sabi-green/25 hover:scale-[1.03] transition-all"
        >
          Create Content Free
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </MarketingHero>

      <section className="py-24 bg-bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Placeholder for AI mockups */}
            <div className="relative aspect-[4/3] rounded-[40px] border border-border-primary bg-bg-card flex items-center justify-center shadow-2xl overflow-hidden order-last md:order-first">
               <div className="absolute inset-0 bg-gradient-to-br from-sabi-gold/20 to-transparent opacity-50" />
               <p className="text-text-muted font-medium">AI Content Studio Preview</p>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 text-text-primary">
                Your AI Social Media Manager.
              </h2>
              <div className="space-y-6">
                {features.map((f, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <Sparkles className="w-6 h-6 text-sabi-gold shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-text-primary mb-1">{f.title}</h3>
                      <p className="text-text-secondary">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
