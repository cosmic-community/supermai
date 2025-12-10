// app/case-studies/[slug]/page.tsx
import { getCaseStudy } from '@/lib/cosmic'
import { CaseStudy } from '@/types'
import Link from 'next/link'

export const revalidate = 60

export default async function CaseStudyPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)

  if (!caseStudy) {
    return (
      <div className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Case Study Not Found</h1>
          <p className="text-gray-600 mb-8">The case study you're looking for doesn't exist.</p>
          <Link 
            href="/case-studies"
            className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            View All Case Studies
          </Link>
        </div>
      </div>
    )
  }

  const typedCaseStudy = caseStudy as CaseStudy

  return (
    <div>
      {/* Hero Section */}
      {typedCaseStudy.metadata?.hero_image?.imgix_url && (
        <div className="relative h-96 bg-gray-900">
          <img 
            src={`${typedCaseStudy.metadata.hero_image.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
            alt={typedCaseStudy.title}
            className="w-full h-full object-cover opacity-60"
            width={2400}
            height={800}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {typedCaseStudy.metadata?.project_name || typedCaseStudy.title}
              </h1>
              {typedCaseStudy.metadata?.client && (
                <p className="text-xl">Client: {typedCaseStudy.metadata.client}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <Link 
            href="/case-studies"
            className="text-primary hover:text-blue-700 mb-8 inline-block"
          >
            ← Back to Case Studies
          </Link>

          {/* Industry */}
          {typedCaseStudy.metadata?.industry && (
            <div className="mb-8">
              <span className="inline-block bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                {typedCaseStudy.metadata.industry}
              </span>
            </div>
          )}

          {/* Challenge */}
          {typedCaseStudy.metadata?.challenge && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">The Challenge</h2>
              <div 
                className="prose prose-lg max-w-none text-gray-700"
                dangerouslySetInnerHTML={{ __html: typedCaseStudy.metadata.challenge }}
              />
            </section>
          )}

          {/* Solution */}
          {typedCaseStudy.metadata?.solution && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Solution</h2>
              <div 
                className="prose prose-lg max-w-none text-gray-700"
                dangerouslySetInnerHTML={{ __html: typedCaseStudy.metadata.solution }}
              />
            </section>
          )}

          {/* Results */}
          {typedCaseStudy.metadata?.results && (
            <section className="mb-12 bg-green-50 rounded-xl p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">The Results</h2>
              <div 
                className="prose prose-lg max-w-none text-gray-700"
                dangerouslySetInnerHTML={{ __html: typedCaseStudy.metadata.results }}
              />
            </section>
          )}

          {/* Metrics */}
          {typedCaseStudy.metadata?.metrics && Object.keys(typedCaseStudy.metadata.metrics).length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Metrics</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {Object.entries(typedCaseStudy.metadata.metrics).map(([key, value]) => (
                  <div key={key} className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{value}</div>
                    <div className="text-sm text-gray-600 capitalize">
                      {key.replace(/_/g, ' ')}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Gallery */}
          {typedCaseStudy.metadata?.gallery && typedCaseStudy.metadata.gallery.length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Project Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {typedCaseStudy.metadata.gallery.map((image, index) => (
                  image?.imgix_url && (
                    <div key={index} className="rounded-xl overflow-hidden">
                      <img 
                        src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                        alt={`Gallery image ${index + 1}`}
                        className="w-full h-64 object-cover"
                        width={800}
                        height={600}
                      />
                    </div>
                  )
                ))}
              </div>
            </section>
          )}

          {/* Related Services */}
          {typedCaseStudy.metadata?.related_services && typedCaseStudy.metadata.related_services.length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {typedCaseStudy.metadata.related_services.map((service) => (
                  <Link 
                    key={service.id}
                    href={`/services/${service.slug}`}
                    className="border-2 border-gray-200 rounded-xl p-6 hover:border-primary transition-colors"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      {service.metadata?.icon && (
                        <span className="text-4xl">{service.metadata.icon}</span>
                      )}
                      <h3 className="text-xl font-bold text-gray-900">
                        {service.metadata?.service_name || service.title}
                      </h3>
                    </div>
                    {service.metadata?.starting_price && (
                      <p className="text-primary font-semibold">
                        Starting at {service.metadata.starting_price}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <div className="text-center bg-primary text-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-4">Want Similar Results?</h3>
            <p className="text-lg mb-6">Let's discuss how we can help transform your business.</p>
            <Link
              href="/#contact"
              className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}