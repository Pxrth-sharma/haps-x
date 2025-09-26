import StartupIdeasGenerator from '@/components/dashboard/StartupIdeasGenerator';

export default function IdeasPage() {
  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold font-headline">AI Idea Generator</h1>
        <p className="text-muted-foreground mt-2">
          Spark your next big venture with AI-driven creativity.
        </p>
      </div>
      <StartupIdeasGenerator />
    </div>
  );
}
