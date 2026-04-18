// app/pages/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPage, getMetafieldValue } from '@/lib/cosmic';

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) notFound();

  const title = getMetafieldValue(page.metadata?.page_title) || page.title;
  const content = getMetafieldValue(page.metadata?.content);
  const heroImage = page.metadata?.hero_image?.imgix_url;

  return (
    <article>
      {heroImage && (
        <div className="relative h-[40vh] md:h-[60vh] overflow-hidden">
          <img
            src={`${heroImage}?w=2000&h=1200&fit=crop&auto=format,compress`}
            alt={title}
            width={2000}
            height={1200}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="max-w-4xl mx-auto px-6 pb-12">
              <h1 className="text-4xl md:text-6xl font-bold">{title}</h1>
            </div>
          </div>
        </div>
      )}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <Link href="/pages" className="text-sm text-muted hover:text-foreground mb-8 inline-block">
          ← All pages
        </Link>
        {!heroImage && <h1 className="text-4xl md:text-6xl font-bold mb-10">{title}</h1>}
        {content && (
          <div
            className="prose prose-invert prose-lg max-w-none prose-headings:text-foreground prose-p:text-foreground/90 prose-a:text-accent-light prose-strong:text-foreground"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}
      </div>
    </article>
  );
}