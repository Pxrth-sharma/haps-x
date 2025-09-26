import Image from 'next/image';
import type { Mentor } from '@/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

type MentorCardProps = {
  mentor: Mentor;
};

export default function MentorCard({ mentor }: MentorCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === mentor.image);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-16 w-16">
          {image && <AvatarImage src={image.imageUrl} alt={mentor.name} data-ai-hint={image.imageHint} />}
          <AvatarFallback>{mentor.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="font-headline text-xl">{mentor.name}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{mentor.bio}</CardDescription>
        <div className="mt-4 flex flex-wrap gap-2">
          {mentor.specialties.map((spec) => (
            <Badge key={spec} variant="secondary">
              {spec}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
