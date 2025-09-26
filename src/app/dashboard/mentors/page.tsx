import MentorMatcher from '@/components/dashboard/MentorMatcher';

export default function MentorsDashboardPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold font-headline">AI Mentor Matchmaking</h1>
        <p className="text-muted-foreground mt-2">
          Find the perfect expert to guide your startup's journey.
        </p>
      </div>
      <MentorMatcher />
    </div>
  );
}
