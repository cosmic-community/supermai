# Professional Services Company Website

![App Preview](https://imgix.cosmicjs.com/e40c8f50-d5e9-11f0-9863-27fda22f5ed2-photo-1454165804606-c3d57bc86b40-1765386097701.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, full-featured company website built with Next.js 16 and Tailwind CSS, showcasing professional services, team members, client testimonials, and detailed case studies. This application leverages Cosmic CMS to deliver a dynamic, content-rich experience.

## Features

- 🏢 **Services Showcase** - Display all professional services with detailed information, pricing, and key features
- 👥 **Team Directory** - Present your team members with professional photos, bios, and social links
- 💬 **Client Testimonials** - Feature authentic client feedback with ratings and company information
- 📊 **Case Studies** - Showcase detailed project success stories with challenges, solutions, and measurable results
- 📱 **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- ⚡ **Performance Optimized** - Fast loading with Next.js 16 server components and image optimization
- 🎨 **Modern UI/UX** - Clean design with smooth animations and intuitive navigation
- ♿ **Accessibility** - WCAG compliant with proper semantic HTML and ARIA labels
- 🔍 **SEO Ready** - Structured data and meta tags for optimal search engine visibility

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6939a50729f51b74cc1d2c90&clone_repository=6939bf5f29f51b74cc1d2e13)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a company website with services, team members, testimonials, and case studies"

### Code Generation Prompt

> Based on the content model I created for "Create a content model for a company website with services, team members, testimonials, and case studies", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router and Server Components
- **TypeScript** - Type-safe development with strict mode enabled
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Cosmic CMS** - Headless CMS for content management
- **Bun** - Fast JavaScript runtime and package manager

## Getting Started

### Prerequisites

- Bun installed on your machine ([Install Bun](https://bun.sh))
- A Cosmic account with bucket credentials

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file in the root directory with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching Services

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Team Members

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: teamMembers } = await cosmic.objects
  .find({ type: 'team-members' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Case Studies with Related Services

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: caseStudies } = await cosmic.objects
  .find({ type: 'case-studies' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1) // Includes related services
```

## Cosmic CMS Integration

This application integrates with four main content types:

1. **Services** - Professional services offerings with descriptions, icons, pricing, and key features
2. **Team Members** - Employee profiles with photos, bios, roles, and social media links
3. **Testimonials** - Client feedback with ratings, photos, and company information
4. **Case Studies** - Detailed project stories with challenges, solutions, results, and related services

All content is fetched using the Cosmic SDK with proper TypeScript typing and error handling.

## Deployment Options

### Deploy to Vercel

The easiest way to deploy this Next.js application is through Vercel:

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository to Vercel
3. Add your environment variables in the Vercel dashboard
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Deploy to Netlify

Alternatively, you can deploy to Netlify:

1. Push your code to a Git repository
2. Import your repository to Netlify
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add your environment variables
6. Deploy!

### Environment Variables for Production

Make sure to set these environment variables in your hosting platform:

- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->