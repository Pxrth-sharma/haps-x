import { startups } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Award, User, Briefcase, ArrowRight } from 'lucide-react';

type StartupPageProps = {
  params: {
    id: string;
  };
};

export default function StartupPage({ params }: StartupPageProps) {
  const startup = startups.find((item) => item.id === params.id);

  if (!startup) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === startup.image);

  return (
    <div className="bg-background text-foreground">
      <section className="relative h-[50vh] flex items-center justify-center text-center">
        {image && (
          <Image
            src={image.imageUrl}
            alt={startup.name}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm"></div>
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline">
            {startup.name}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
            {startup.description}
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <User className="h-10 w-10 text-accent mb-4" />
              <h3 className="font-headline text-lg font-semibold">Founder</h3>
              <p className="text-muted-foreground">{startup.founder}</p>
            </div>
            <div className="flex flex-col items-center">
              <Briefcase className="h-10 w-10 text-accent mb-4" />
              <h3 className="font-headline text-lg font-semibold">Industry</h3>
              <p className="text-muted-foreground">{startup.industry}</p>
            </div>
            <div className="flex flex-col items-center">
              <Award className="h-10 w-10 text-accent mb-4" />
              <h3 className="font-headline text-lg font-semibold">Achievements</h3>
              <p className="text-muted-foreground">{startup.achievements}</p>
            </div>
          </div>
          <div className="text-center mt-16">
            <Button asChild>
              <Link href={startup.pitchDeckUrl} target="_blank" rel="noopener noreferrer">
                View Pitch Deck <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function generateStaticParams() {
  return startups.map((startup) => ({
    id: startup.id,
  }));
}
