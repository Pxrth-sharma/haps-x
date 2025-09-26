import MentorCard from '@/components/MentorCard';
import { mentors } from '@/lib/data';

export default function MentorsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Our Mentors
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-foreground/70">
          Connect with experienced industry leaders and experts to guide your
          startup journey.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mentors.map((mentor) => (
          <MentorCard key={mentor.id} mentor={mentor} />
        ))}
      </div>
    </div>
  );
}
