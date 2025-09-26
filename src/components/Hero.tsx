import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroBg = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center text-center overflow-hidden">
      {heroBg && (
        <Image
          src={heroBg.imageUrl}
          alt={heroBg.description}
          fill
          className="object-cover"
          data-ai-hint={heroBg.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-headline tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-300">
          The Entrepreneurial Hub
        </h1>
        <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
          Haps-X connects visionary startups with world-class mentors and savvy
          investors. Fuel your journey from idea to IPO with our AI-powered
          platform.
        </p>
      </div>
    </section>
  );
}
