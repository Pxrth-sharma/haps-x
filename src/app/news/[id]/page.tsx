import { news } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';

type NewsArticlePageProps = {
  params: {
    id: string;
  };
};

export default function NewsArticlePage({ params }: NewsArticlePageProps) {
  const article = news.find((item) => item.id === params.id);

  if (!article) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === article.image);

  return (
    <div className="container mx-auto px-4 py-16">
      <article className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <div className="text-sm text-muted-foreground mb-2">
            <span>{article.source}</span> &middot;{' '}
            <span>{article.date}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-headline">
            {article.title}
          </h1>
        </header>

        {image && (
          <div className="relative h-96 w-full rounded-lg overflow-hidden mb-8">
            <Image
              src={image.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
              priority
            />
          </div>
        )}

        <div className="prose prose-invert lg:prose-xl max-w-none mx-auto text-foreground/80">
          <p className='font-semibold'>{article.excerpt}</p>
          <p>{article.content}</p>
        </div>
      </article>
    </div>
  );
}

export function generateStaticParams() {
  return news.map((article) => ({
    id: article.id,
  }));
}
