import Link from 'next/link';
import { Service } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ServiceCard({ service }: { service: Service }) {
  const name = getMetafieldValue(service.metadata?.service_name) || service.title;
  const description = getMetafieldValue(service.metadata?.short_description);
  const pricing = getMetafieldValue(service.metadata?.pricing_model);
  const image = service.metadata?.service_image?.imgix_url;
  const featured = service.metadata?.featured;

  return (
    <Link href={`/services/${service.slug}`} className="group block">
      <article className="relative bg-surface border border-border rounded-2xl p-6 hover:border-accent/50 transition-all duration-300 hover:-translate-y-1 h-full">
        {featured && (
          <span className="absolute top-4 right-4 px-2 py-1 rounded-full bg-gradient-purple text-white text-xs font-medium">
            Featured
          </span>
        )}
        {image && (
          <div className="w-14 h-14 rounded-xl overflow-hidden mb-4 bg-surface-elevated">
            <img
              src={`${image}?w=200&h=200&fit=crop&auto=format,compress`}
              alt={name}
              width={112}
              height={112}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <h3 className="text-xl font-semibold mb-2 group-hover:text-gradient transition-all">
          {name}
        </h3>
        {description && (
          <p className="text-muted text-sm mb-4 line-clamp-3">{description}</p>
        )}
        {pricing && (
          <div className="text-sm text-accent-light font-medium">{pricing}</div>
        )}
      </article>
    </Link>
  );
}