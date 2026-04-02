import Image from 'next/image';

interface MarketingHeroProps {
  imageSrc: string;
  altText: string;
  title: React.ReactNode;
  subtitle: React.ReactNode;
  children?: React.ReactNode;
  priority?: boolean;
}

export function MarketingHero({
  imageSrc,
  altText,
  title,
  subtitle,
  children,
  priority = true,
}: MarketingHeroProps) {
  return (
    <section className="relative h-[80vh] min-h-[500px] overflow-hidden">
      <Image
        src={imageSrc}
        alt={altText}
        fill
        priority={priority}
        className="object-cover"
        sizes="100vw"
      />
      {/* Dynamic overlay gradient from bottom -> top */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/60 to-white/30 dark:from-[#0F172A]/95 dark:via-[#0F172A]/60 dark:to-[#0F172A]/30" />
      
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 max-w-4xl mx-auto pt-16">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight drop-shadow-md">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-2xl font-medium drop-shadow">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          {children}
        </div>
      </div>
    </section>
  );
}
