// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getService, getMetafieldValue } from '@/lib/cosmic';

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) notFound();

  const name = getMetafieldValue(service.metadata?.service_name) || service.title;
  const description = getMetafieldValue(service.metadata?.short_description);
  const details = getMetafieldValue(service.metadata?.details);
  const pricing = getMetafieldValue(service.metadata?.pricing_model);
  const image = service.metadata?.service_image?.imgix_url;

  return (
    <article className="max-w-4xl mx-auto px-6 py-16">
      <Link href="/services" className="text-sm text-muted hover:text-foreground mb-8 inline-block">
        ← All services
      </Link>

      <div className="grid md:grid-cols-[auto_1fr] gap-6 items-start mb-8">
        {image && (
          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-surface-elevated border border-border">
            <img
              src={`${image}?w=200&h=200&fit=crop&auto=format,compress`}
              alt={name}
              width={160}
              height={160}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{name}</h1>
          {description && <p className="text-xl text-muted">{description}</p>}
        </div>
      </div>

      {pricing && (
        <div className="inline-block px-4 py-2 rounded-lg bg-accent/10 border border-accent/20 text-accent-light font-medium mb-10">
          {pricing}
        </div>
      )}

      {details && (
        <div
          className="prose prose-invert prose-lg max-w-none prose-headings:text-foreground prose-p:text-foreground/90 prose-a:text-accent-light prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: details }}
        />
      )}

      <div className="mt-12 pt-8 border-t border-border">
        <Link
          href="/pages"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-purple text-white font-medium hover:opacity-90 transition-opacity"
        >
          Get in touch →
        </Link>
      </div>
    </article>
  );
}