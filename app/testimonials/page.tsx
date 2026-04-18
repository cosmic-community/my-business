import TestimonialCard from '@/components/TestimonialCard';
import { getTestimonials } from '@/lib/cosmic';

export const metadata = {
  title: 'Testimonials - Aya Labs AI',
};

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="text-sm text-accent-light font-medium mb-2">Testimonials</div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">What Partners Say</h1>
        <p className="text-lg text-muted max-w-2xl">
          Feedback from researchers, collaborators, and clients.
        </p>
      </div>
      {testimonials.length === 0 ? (
        <div className="text-center py-20 text-muted">No testimonials yet.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      )}
    </div>
  );
}