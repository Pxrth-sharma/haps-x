import type { Investor } from '@/types';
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

type InvestorCardProps = {
  investor: Investor;
};

export default function InvestorCard({ investor }: InvestorCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === investor.image);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-16 w-16">
          {image && <AvatarImage src={image.imageUrl} alt={investor.name} data-ai-hint={image.imageHint} />}
          <AvatarFallback>{investor.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="font-headline text-xl">{investor.name}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{investor.bio}</CardDescription>
        <div className="mt-4 flex flex-wrap gap-2">
          {investor.interests.map((interest) => (
            <Badge key={interest} variant="secondary">
              {interest}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
