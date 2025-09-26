import InvestorCard from '@/components/InvestorCard';
import { investors } from '@/lib/data';

export default function InvestorsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Our Investors
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-foreground/70">
          Find the right investment partners to fuel your startup's growth.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {investors.map((investor) => (
          <InvestorCard key={investor.id} investor={investor} />
        ))}
      </div>
    </div>
  );
}
