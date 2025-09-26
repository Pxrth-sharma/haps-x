import Link from 'next/link';
import Image from 'next/image';
import { news } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

export default function LatestNews() {
  return (
    <section className="w-full py-20 md:py-32 bg-card/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Latest News
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/70">
            Stay updated with the latest happenings in the startup world.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((article) => {
            const image = PlaceHolderImages.find(
              (img) => img.id === article.image
            );
            return (
              <Card
                key={article.id}
                className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1"
              >
                {image && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={image.imageUrl}
                      alt={article.title}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="text-sm text-muted-foreground">
                    <span>{article.source}</span> &middot;{' '}
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-headline text-lg font-semibold leading-snug">
                    {article.title}
                  </h3>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-foreground/80">
                    {article.excerpt}
                  </p>
                </CardContent>
                <div className="p-6 pt-0">
                   <Button variant="link" asChild className="p-0 text-accent">
                    <Link href={`/news/${article.id}`} target="_blank" rel="noopener noreferrer">
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
