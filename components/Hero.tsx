import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary to-blue-700 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Transform Your Business with Professional Services
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            We deliver exceptional business consulting, web development, and digital marketing services to help your company thrive in the digital age.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/services"
              className="bg-white text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors text-center"
            >
              Explore Our Services
            </Link>
            <Link
              href="/case-studies"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition-colors text-center"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
          <circle cx="300" cy="100" r="150" fill="white" />
          <circle cx="350" cy="300" r="100" fill="white" />
        </svg>
      </div>
    </section>
  )
}