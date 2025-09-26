import { startups } from '@/lib/data';
import StartupCard from './StartupCard';
import { Button } from './ui/button';
import Link from 'next/link';

export default function FeaturedStartups() {
  const featured = startups.slice(0, 4);

  return (
    <section className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Featured Startups
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/70">
            Discover the innovative companies making waves on our platform.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((startup) => (
            <StartupCard key={startup.id} startup={startup} />
          ))}
        </div>
        <div className="text-center mt-16">
          <Button asChild size="lg" variant="outline">
            <Link href="/startups">View All Startups</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
