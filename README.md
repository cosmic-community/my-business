# Aya Labs AI

![App Preview](https://imgix.cosmicjs.com/152b8440-3b72-11f1-8948-413c2f327982-autopilot-photo-1580489944761-15a19d654956-1776549659261.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, sleek website for Aya Labs AI - a solo-operated AI labs focused on frontier research. Built with Next.js 16 and Cosmic CMS.

## Features

- 🔬 Research Projects showcase
- ⚡ Services catalog
- 📄 Dynamic pages
- 💬 Client testimonials
- 🎨 Dark futuristic design
- 📱 Fully responsive

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e3feb31e803e708f6aa92e&clone_repository=69e3ffba1e803e708f6aa965)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online business website with products or services, information pages, and customer testimonials.
> 
> User instructions: I'm building Aya Labs AI. A solo operated AI labs based on my work on frontier research"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Business". The content is managed in Cosmic CMS with the following object types: research-projects, services, pages, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: I'm building Aya Labs AI. A solo operated AI labs based on my work on frontier research

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic CMS SDK

## Getting Started

### Prerequisites
- Bun or Node.js 18+
- Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch research projects
const { objects } = await cosmic.objects
  .find({ type: 'research-projects' })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with Cosmic CMS to fetch:
- Research Projects with research areas and publications
- Services with pricing models
- Pages with hero images
- Testimonials with featured flags

## Deployment

Deploy on Vercel or Netlify. Set environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->