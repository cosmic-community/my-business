export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface ResearchProject extends CosmicObject {
  type: 'research-projects';
  metadata: {
    project_title?: string;
    short_description?: string;
    content?: string;
    research_area?: string;
    status?: string;
    publication_date?: string;
    featured_image?: { url: string; imgix_url: string };
    external_link?: string;
  };
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    service_name?: string;
    short_description?: string;
    details?: string;
    pricing_model?: string;
    service_image?: { url: string; imgix_url: string };
    featured?: boolean;
  };
}

export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    page_title?: string;
    content?: string;
    hero_image?: { url: string; imgix_url: string };
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    name?: string;
    role_company?: string;
    quote?: string;
    photo?: { url: string; imgix_url: string };
    featured?: boolean;
  };
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}