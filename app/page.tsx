import { getServices, getTeamMembers, getTestimonials, getCaseStudies } from '@/lib/cosmic'
import { Service, TeamMember, Testimonial, CaseStudy } from '@/types'
import Hero from '@/components/Hero'
import ServicesSection from '@/components/ServicesSection'
import TeamSection from '@/components/TeamSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import CaseStudiesSection from '@/components/CaseStudiesSection'
import CTASection from '@/components/CTASection'

export const revalidate = 60 // Revalidate every 60 seconds

export default async function HomePage() {
  const [services, teamMembers, testimonials, caseStudies] = await Promise.all([
    getServices(),
    getTeamMembers(),
    getTestimonials(),
    getCaseStudies(),
  ])

  return (
    <div>
      <Hero />
      <ServicesSection services={services as Service[]} />
      <CaseStudiesSection caseStudies={caseStudies as CaseStudy[]} />
      <TestimonialsSection testimonials={testimonials as Testimonial[]} />
      <TeamSection teamMembers={teamMembers as TeamMember[]} />
      <CTASection />
    </div>
  )
}