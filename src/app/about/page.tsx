import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';
import FeaturedStartups from '@/components/FeaturedStartups';

export default function AboutPage() {
  const aboutHeroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');

  const features = [
    'Connect with a curated network of startups, mentors, and investors.',
    'Leverage our AI assistant for data-driven startup ideas and insights.',
    'Receive personalized recommendations for mentor and investor matching.',
    'Get expert guidance to refine your pitch and business strategy.',
  ];

  return (
    <div className="bg-background text-foreground">
      <section className="relative h-[50vh] flex items-center justify-center text-center">
        {aboutHeroImage && (
          <Image
            src={aboutHeroImage.imageUrl}
            alt={aboutHeroImage.description}
            fill
            className="object-cover"
            data-ai-hint={aboutHeroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline">
            About Haps-X
          </h1>
          <p className="mt-4 text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
            We are building the ultimate ecosystem for entrepreneurial success.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="prose prose-invert lg:prose-xl max-w-none text-foreground/80">
              <h2 className="text-3xl font-headline font-bold text-foreground">
                Our Mission
              </h2>
              <p>
                At Haps-X, our mission is to democratize entrepreneurship. We believe that a great idea can come from anywhere, but turning that idea into a successful business requires a strong support system. We bridge the gap between inspiration and execution by connecting founders with the capital, mentorship, and resources they need to thrive.
              </p>
              <p>
                By integrating cutting-edge AI, we provide personalized, intelligent guidance at every step of the entrepreneurial journey—from ideation and market research to fundraising and scaling.
              </p>
            </div>
            <div>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      <FeaturedStartups />
    </div>
  );
}
