import ServiceCard from '@/components/ServiceCard';
import { getServices } from '@/lib/cosmic';

export const metadata = {
  title: 'Services - Aya Labs AI',
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="text-sm text-accent-light font-medium mb-2">Services</div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">What We Offer</h1>
        <p className="text-lg text-muted max-w-2xl">
          AI research consulting, technical collaborations, and custom AI solutions.
        </p>
      </div>
      {services.length === 0 ? (
        <div className="text-center py-20 text-muted">No services listed yet.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}