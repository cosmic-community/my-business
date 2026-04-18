import Link from 'next/link';
import { getPages, getMetafieldValue } from '@/lib/cosmic';

export const metadata = {
  title: 'Pages - Aya Labs AI',
};

export default async function PagesIndex() {
  const pages = await getPages();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="text-sm text-accent-light font-medium mb-2">Information</div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Pages</h1>
      </div>
      {pages.length === 0 ? (
        <div className="text-center py-20 text-muted">No pages yet.</div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {pages.map(page => {
            const title = getMetafieldValue(page.metadata?.page_title) || page.title;
            const image = page.metadata?.hero_image?.imgix_url;
            return (
              <Link
                key={page.id}
                href={`/pages/${page.slug}`}
                className="group block bg-surface border border-border rounded-2xl overflow-hidden hover:border-accent/50 transition-all"
              >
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
                  <h3 className="text-2xl font-semibold group-hover:text-gradient transition-all">
                    {title}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}