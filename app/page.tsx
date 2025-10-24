import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Stats from '@/components/Stats'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="container mx-auto text-center max-w-5xl relative z-10">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in gradient-text">
            Crafting Business Triumphs Through Technological Brilliance
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto animate-slide-up leading-relaxed">
            Innovative Software Solutions Designed To Propel Your Business Forward. 
            Transform Your Digital Journey With Custom-Built Engineering Excellence
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-pink-500/50"
          >
            Contact Now
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>


      {/* Metrics Section */}
      <Stats />


      
    </div>
  )
}
