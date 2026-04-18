import ResearchCard from '@/components/ResearchCard';
import { getResearchProjects } from '@/lib/cosmic';

export const metadata = {
  title: 'Research - Aya Labs AI',
};

export default async function ResearchPage() {
  const projects = await getResearchProjects();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="text-sm text-accent-light font-medium mb-2">Research</div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Frontier Projects</h1>
        <p className="text-lg text-muted max-w-2xl">
          Exploring the boundaries of machine learning, alignment, and emerging AI systems.
        </p>
      </div>
      {projects.length === 0 ? (
        <div className="text-center py-20 text-muted">No research projects yet.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <ResearchCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}