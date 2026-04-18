import Link from 'next/link';
import { ResearchProject } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ResearchCard({ project }: { project: ResearchProject }) {
  const title = getMetafieldValue(project.metadata?.project_title) || project.title;
  const description = getMetafieldValue(project.metadata?.short_description);
  const area = getMetafieldValue(project.metadata?.research_area);
  const status = getMetafieldValue(project.metadata?.status);
  const image = project.metadata?.featured_image?.imgix_url;

  return (
    <Link href={`/research/${project.slug}`} className="group block">
      <article className="bg-surface border border-border rounded-2xl overflow-hidden hover:border-accent/50 transition-all duration-300 hover:-translate-y-1 h-full">
        {image && (
          <div className="aspect-video overflow-hidden bg-surface-elevated">
            <img
              src={`${image}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={title}
              width={800}
              height={450}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3 text-xs">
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
          </div>
          <h3 className="text-xl font-semibold mb-2 group-hover:text-gradient transition-all">
            {title}
          </h3>
          {description && (
            <p className="text-muted text-sm line-clamp-3">{description}</p>
          )}
        </div>
      </article>
    </Link>
  );
}