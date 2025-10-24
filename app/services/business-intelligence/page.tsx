import Link from 'next/link'
import { ArrowRight, LineChart, Gauge, Presentation } from 'lucide-react'

export default function BusinessIntelligence() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">Business Intelligence</h1>
          <p className="text-xl text-gray-300">
            Deliver executive dashboards, KPIs, and automated reporting for real‑time visibility across the business.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl grid md:grid-cols-3 gap-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <LineChart className="text-purple-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Interactive Dashboards</h3>
            <p className="text-gray-400">Build intuitive dashboards that surface the right insights to the right stakeholders.</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <Gauge className="text-blue-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">KPI Frameworks</h3>
            <p className="text-gray-400">Define and track KPIs that align to strategic goals with drill‑downs and alerts.</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <Presentation className="text-pink-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Automated Reporting</h3>
            <p className="text-gray-400">Automate recurring reports with versioning, distribution lists, and auditability.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <p className="text-lg text-gray-300 mb-6">Ready to modernize BI for faster decisions?</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-purple-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
