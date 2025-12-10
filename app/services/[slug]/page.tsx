// app/services/[slug]/page.tsx
import { getService } from '@/lib/cosmic'
import { Service } from '@/types'
import Link from 'next/link'

export const revalidate = 60

export default async function ServicePage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    return (
      <div className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Service Not Found</h1>
          <p className="text-gray-600 mb-8">The service you're looking for doesn't exist.</p>
          <Link 
            href="/services"
            className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            View All Services
          </Link>
        </div>
      </div>
    )
  }

  const typedService = service as Service

  return (
    <div className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link 
            href="/services"
            className="text-primary hover:text-blue-700 mb-6 inline-block"
          >
            ← Back to Services
          </Link>
          
          <div className="flex items-center gap-4 mb-4">
            {typedService.metadata?.icon && (
              <span className="text-6xl">{typedService.metadata.icon}</span>
            )}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              {typedService.metadata?.service_name || typedService.title}
            </h1>
          </div>

          {typedService.metadata?.starting_price && (
            <p className="text-2xl text-primary font-semibold">
              Starting at {typedService.metadata.starting_price}
            </p>
          )}
        </div>

        {/* Featured Image */}
        {typedService.metadata?.featured_image?.imgix_url && (
          <div className="mb-12 rounded-xl overflow-hidden">
            <img 
              src={`${typedService.metadata.featured_image.imgix_url}?w=1200&h=600&fit=crop&auto=format,compress`}
              alt={typedService.title}
              className="w-full h-96 object-cover"
              width={1200}
              height={600}
            />
          </div>
        )}

        {/* Description */}
        {typedService.metadata?.description && (
          <div 
            className="prose prose-lg max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: typedService.metadata.description }}
          />
        )}

        {/* Key Features */}
        {typedService.metadata?.key_features && typedService.metadata.key_features.length > 0 && (
          <div className="bg-gray-50 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {typedService.metadata.key_features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <svg 
                    className="w-6 h-6 text-primary flex-shrink-0" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M5 13l4 4L19 7" 
                    />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 text-center bg-primary text-white rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-lg mb-6">Let's discuss how we can help your business succeed.</p>
          <Link
            href="/#contact"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}