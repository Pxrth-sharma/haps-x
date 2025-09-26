import Image from 'next/image';
import type { Startup } from '@/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type StartupCardProps = {
  startup: Startup;
};

export default function StartupCard({ startup }: StartupCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === startup.image);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
      <Link href={`/startups/${startup.id}`} target="_blank" rel="noopener noreferrer" className="flex flex-col h-full">
        {image && (
          <div className="relative h-48 w-full">
            <Image
              src={image.imageUrl}
              alt={startup.name}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
        <CardHeader>
          <CardTitle className="font-headline text-xl">{startup.name}</CardTitle>
          <Badge variant="secondary" className="w-fit">{startup.industry}</Badge>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription>{startup.description}</CardDescription>
        </CardContent>
        <CardFooter>
          <div className="text-accent text-sm font-semibold flex items-center">
              View Details <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
