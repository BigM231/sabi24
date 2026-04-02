import { MarketingHero } from "@/components/shared/MarketingHero";
import LanguagesSection from "@/components/landing/Languages";

export default function LanguagesPage() {
  return (
    <main>
      <MarketingHero
        imageSrc="https://images.unsplash.com/photo-1590099033615-be195f8d575c?w=1920"
        altText="Group of Africans communicating"
        title={<>Your Business.<br />Your Language.</>}
        subtitle="Sabi24 speaks your language. Manage your sales and create content in the language you and your customers understand best."
      />

      <div className="pt-12 pb-24">
        {/* Reuse the interactive languages component without creating a new one */}
        <LanguagesSection />
      </div>
    </main>
  );
}
