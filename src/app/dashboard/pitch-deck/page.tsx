import PitchDeckAdvisor from '@/components/dashboard/PitchDeckAdvisor';

export default function PitchDeckPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">AI Pitch Deck Guidance</h1>
        <p className="text-muted-foreground mt-2">
          Refine your narrative and create a compelling pitch that captivates investors.
        </p>
      </div>
      <PitchDeckAdvisor />
    </div>
  );
}
