import { Service } from '@/types'
import Link from 'next/link'

interface ServiceCardProps {
  service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link href={`/services/${service.slug}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-8 h-full border-2 border-transparent hover:border-primary">
        {/* Icon */}
        {service.metadata?.icon && (
          <div className="text-5xl mb-4">{service.metadata.icon}</div>
        )}

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          {service.metadata?.service_name || service.title}
        </h3>

        {/* Description Preview */}
        {service.metadata?.description && (
          <div 
            className="text-gray-600 mb-4 line-clamp-3"
            dangerouslySetInnerHTML={{ 
              __html: service.metadata.description.replace(/<[^>]*>/g, '').substring(0, 150) + '...' 
            }}
          />
        )}

        {/* Starting Price */}
        {service.metadata?.starting_price && (
          <p className="text-primary font-semibold text-lg mb-4">
            Starting at {service.metadata.starting_price}
          </p>
        )}

        {/* Key Features Preview */}
        {service.metadata?.key_features && service.metadata.key_features.length > 0 && (
          <ul className="space-y-2 mb-6">
            {service.metadata.key_features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Learn More Link */}
        <span className="text-primary font-semibold inline-flex items-center gap-2">
          Learn More
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}