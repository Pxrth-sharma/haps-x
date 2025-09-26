import StartupCard from '@/components/StartupCard';
import { startups } from '@/lib/data';

export default function StartupsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Our Startups
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-foreground/70">
          Explore the diverse and innovative companies building the future on
          Haps-X.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {startups.map((startup) => (
          <StartupCard key={startup.id} startup={startup} />
        ))}
      </div>
    </div>
  );
}
