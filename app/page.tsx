import Link from 'next/link';
import Hero from '@/components/Hero';
import ResearchCard from '@/components/ResearchCard';
import ServiceCard from '@/components/ServiceCard';
import TestimonialCard from '@/components/TestimonialCard';
import { getResearchProjects, getServices, getFeaturedTestimonials } from '@/lib/cosmic';

export default async function HomePage() {
  const [projects, services, testimonials] = await Promise.all([
    getResearchProjects(),
    getServices(),
    getFeaturedTestimonials(),
  ]);

  const topProjects = projects.slice(0, 3);
  const topServices = services.slice(0, 3);
  const topTestimonials = testimonials.slice(0, 3);

  return (
    <>
      <Hero />

      {topProjects.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-sm text-accent-light font-medium mb-2">Research</div>
              <h2 className="text-3xl md:text-4xl font-bold">Recent Projects</h2>
            </div>
            <Link href="/research" className="text-sm text-muted hover:text-foreground transition-colors hidden md:block">
              View all →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topProjects.map(project => (
              <ResearchCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      {topServices.length > 0 && (
        <section className="bg-surface/30 border-y border-border">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="text-sm text-accent-light font-medium mb-2">Services</div>
                <h2 className="text-3xl md:text-4xl font-bold">How We Can Help</h2>
              </div>
              <Link href="/services" className="text-sm text-muted hover:text-foreground transition-colors hidden md:block">
                View all →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topServices.map(service => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}

      {topTestimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="mb-10">
            <div className="text-sm text-accent-light font-medium mb-2">Testimonials</div>
            <h2 className="text-3xl md:text-4xl font-bold">What People Say</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topTestimonials.map(t => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-purple rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial from-white/10 to-transparent" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Interested in collaborating?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Explore research partnerships, consulting opportunities, and frontier AI projects.
            </p>
            <Link
              href="/pages"
              className="inline-block px-8 py-3 rounded-lg bg-white text-accent-dark font-semibold hover:bg-white/90 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}