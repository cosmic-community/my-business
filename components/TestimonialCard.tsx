import { Testimonial } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const name = getMetafieldValue(testimonial.metadata?.name) || testimonial.title;
  const role = getMetafieldValue(testimonial.metadata?.role_company);
  const quote = getMetafieldValue(testimonial.metadata?.quote);
  const photo = testimonial.metadata?.photo?.imgix_url;

  return (
    <article className="bg-surface border border-border rounded-2xl p-6 h-full flex flex-col">
      <svg className="w-8 h-8 text-accent/40 mb-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z"/>
      </svg>
      {quote && (
        <p className="text-foreground/90 mb-6 flex-1 leading-relaxed">"{quote}"</p>
      )}
      <div className="flex items-center gap-3">
        {photo && (
          <img
            src={`${photo}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={name}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover border border-border"
          />
        )}
        <div>
          <div className="font-semibold text-sm">{name}</div>
          {role && <div className="text-xs text-muted">{role}</div>}
        </div>
      </div>
    </article>
  );
}