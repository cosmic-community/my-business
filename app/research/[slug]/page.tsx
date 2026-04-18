// app/research/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getResearchProject } from '@/lib/cosmic';
import { getMetafieldValue } from '@/lib/cosmic';

export default async function ResearchProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getResearchProject(slug);

  if (!project) notFound();

  const title = getMetafieldValue(project.metadata?.project_title) || project.title;
  const description = getMetafieldValue(project.metadata?.short_description);
  const content = getMetafieldValue(project.metadata?.content);
  const area = getMetafieldValue(project.metadata?.research_area);
  const status = getMetafieldValue(project.metadata?.status);
  const publicationDate = getMetafieldValue(project.metadata?.publication_date);
  const externalLink = getMetafieldValue(project.metadata?.external_link);
  const image = project.metadata?.featured_image?.imgix_url;

  return (
    <article className="max-w-4xl mx-auto px-6 py-16">
      <Link href="/research" className="text-sm text-muted hover:text-foreground mb-8 inline-block">
        ← All research
      </Link>

      <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
        {area && (
          <span className="px-2 py-1 rounded-full bg-accent/10 text-accent-light border border-accent/20">
            {area}
          </span>
        )}
        {status && (
          <span className="px-2 py-1 rounded-full bg-surface-elevated text-muted border border-border">
            {status}
          </span>
        )}
        {publicationDate && (
          <span className="text-muted">
            {new Date(publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        )}
      </div>

      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{title}</h1>

      {description && (
        <p className="text-xl text-muted mb-10 leading-relaxed">{description}</p>
      )}

      {image && (
        <div className="rounded-2xl overflow-hidden mb-12 border border-border">
          <img
            src={`${image}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={title}
            width={1600}
            height={900}
            className="w-full"
          />
        </div>
      )}

      {content && (
        <div
          className="prose prose-invert prose-lg max-w-none prose-headings:text-foreground prose-p:text-foreground/90 prose-a:text-accent-light prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}

      {externalLink && (
        <div className="mt-12 pt-8 border-t border-border">
          <a
            href={externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-purple text-white font-medium hover:opacity-90 transition-opacity"
          >
            Read full paper
            <span>→</span>
          </a>
        </div>
      )}
    </article>
  );
}