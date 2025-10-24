import Link from 'next/link'
import { ArrowRight, Database, BarChart3, PieChart } from 'lucide-react'

export default function DataAnalytics() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">Data Analytics</h1>
          <p className="text-xl text-gray-300">
            Turn raw data into actionable insights with scalable pipelines, warehousing, and real‑time analytics.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl grid md:grid-cols-3 gap-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <Database className="text-blue-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Data Warehousing</h3>
            <p className="text-gray-400">Design and implement modern warehouses and lakehouses to centralize, govern, and scale analytics.</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <BarChart3 className="text-pink-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">ELT/ETL Pipelines</h3>
            <p className="text-gray-400">Stream robust data ingestion with orchestration, quality checks, and lineage tracking.</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <PieChart className="text-purple-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Real‑time Analytics</h3>
            <p className="text-gray-400">Enable streaming insights and alerts to power faster, more confident decisions.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <p className="text-lg text-gray-300 mb-6">Want to unlock insights from your data?</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-purple-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition">
            Talk to Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
