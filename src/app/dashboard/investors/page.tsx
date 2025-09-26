import InvestorFinder from '@/components/dashboard/InvestorFinder';

export default function InvestorsDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">AI Investor Intel</h1>
        <p className="text-muted-foreground mt-2">
          Identify and connect with investors most likely to fund your vision.
        </p>
      </div>
      <InvestorFinder />
    </div>
  );
}
