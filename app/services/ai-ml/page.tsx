import Link from 'next/link'
import { ArrowRight, Brain, Bot, Image as ImageIcon } from 'lucide-react'

export default function AIML() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">AI & Machine Learning</h1>
          <p className="text-xl text-gray-300">
            Build intelligent apps with NLP, computer vision, and predictive modeling tailored to your business.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl grid md:grid-cols-3 gap-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <Bot className="text-pink-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Natural Language (NLP)</h3>
            <p className="text-gray-400">Search, summarize, and automate workflows with chatbots and language understanding.</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <ImageIcon className="text-purple-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Computer Vision</h3>
            <p className="text-gray-400">Detect, classify, and track with custom models for images and video streams.</p>
          </div>
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
            <Brain className="text-blue-400 mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">Predictive Modeling</h3>
            <p className="text-gray-400">Forecast outcomes, score risk, and personalize experiences with ML pipelines.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <p className="text-lg text-gray-300 mb-6">Exploring an AI use case?</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-purple-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition">
            Let's Talk <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
