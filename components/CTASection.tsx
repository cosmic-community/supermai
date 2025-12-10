import Link from 'next/link'

export default function CTASection() {
  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-br from-primary to-blue-700 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl md:text-2xl mb-8 text-blue-100">
          Let's discuss how our professional services can help you achieve your business goals and drive measurable results.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/services"
            className="bg-white text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Explore Our Services
          </Link>
          <a
            href="mailto:contact@proservices.com"
            className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  )
}