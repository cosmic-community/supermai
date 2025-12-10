import { CaseStudy } from '@/types'
import Link from 'next/link'

interface CaseStudyCardProps {
  caseStudy: CaseStudy
}

export default function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <Link href={`/case-studies/${caseStudy.slug}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border-2 border-gray-200 hover:border-primary h-full">
        {/* Hero Image */}
        {caseStudy.metadata?.hero_image && (
          <div className="aspect-video overflow-hidden">
            <img 
              src={`${caseStudy.metadata.hero_image.imgix_url}?w=1200&h=600&fit=crop&auto=format,compress`}
              alt={caseStudy.title}
              className="w-full h-full object-cover"
              width={600}
              height={300}
            />
          </div>
        )}

        <div className="p-6">
          {/* Industry Tag */}
          {caseStudy.metadata?.industry && (
            <span className="inline-block bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold mb-3">
              {caseStudy.metadata.industry}
            </span>
          )}

          {/* Title */}
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {caseStudy.metadata?.project_name || caseStudy.title}
          </h3>

          {/* Client */}
          {caseStudy.metadata?.client && (
            <p className="text-gray-600 mb-4">
              Client: <span className="font-semibold">{caseStudy.metadata.client}</span>
            </p>
          )}

          {/* Challenge Preview */}
          {caseStudy.metadata?.challenge && (
            <p className="text-gray-600 line-clamp-3 mb-4">
              {caseStudy.metadata.challenge.replace(/<[^>]*>/g, '').substring(0, 150)}...
            </p>
          )}

          {/* Metrics Preview */}
          {caseStudy.metadata?.metrics && Object.keys(caseStudy.metadata.metrics).length > 0 && (
            <div className="flex flex-wrap gap-3 mb-4">
              {Object.entries(caseStudy.metadata.metrics).slice(0, 2).map(([key, value]) => (
                <div key={key} className="bg-green-50 px-3 py-2 rounded-lg">
                  <span className="text-primary font-bold">{value}</span>
                  <span className="text-xs text-gray-600 ml-1 capitalize">
                    {key.replace(/_/g, ' ').substring(0, 20)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Read More Link */}
          <span className="text-primary font-semibold inline-flex items-center gap-2">
            Read Full Case Study
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}