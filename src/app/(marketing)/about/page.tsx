import { MarketingHero } from "@/components/shared/MarketingHero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <main>
      <MarketingHero
        imageSrc="https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=1920"
        altText="Nairobi Cityscape"
        title={<>Built for the<br />African Hustle.</>}
        subtitle="Sabi24 ('To know 24/7') was built to give African merchants and creators the tools to track, grow, and thrive."
      >
        <Link
          href="/signup"
          className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full sabi-gradient-green text-white text-lg font-bold shadow-xl shadow-sabi-green/25 hover:scale-[1.03] transition-all"
        >
          Join Our Mission
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </MarketingHero>

      <section className="py-24 bg-bg-primary text-white max-w-4xl mx-auto px-4 sm:px-6">
        <div className="prose prose-invert prose-lg">
          <h2 className="text-3xl font-bold text-text-primary mb-6">Our Story</h2>
          <p className="text-text-secondary mb-6">
            Across Africa, millions of market traders, shop owners, and SMEs power the economy. 
            Yet, the tools built for them are often too complex, require constant high-speed internet, 
            or are entirely in English—ignoring the rich linguistic diversity of the continent.
          </p>
          <p className="text-text-secondary mb-6">
            <strong>Sabi24</strong> was created to bridge this gap. &quot;Sabi&quot; means &quot;to know&quot; in Nigerian Pidgin.
            We want you to know your sales, know your profit, and know exactly what to post to grow your audience&mdash;24/7.
          </p>
          <h2 className="text-3xl font-bold text-text-primary mt-12 mb-6">The Market Woman Test</h2>
          <p className="text-text-secondary mb-6">
            Every feature we build must pass our golden rule: <em>Can a market trader in Balogun Market, Lagos—who may have no formal education—use this without anyone explaining it to her?</em>
          </p>
          <p className="text-text-secondary">
            If it&apos;s not simple, we don&apos;t build it. If it doesn&apos;t work offline, we rethink it. 
            Welcome to simple software that respects your hustle.
          </p>
        </div>
      </section>
    </main>
  );
}
