import Link from 'next/link'
import { ArrowRight, Target, Users, Lightbulb, Award } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-pink-900/10 to-orange-900/10"></div>
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute -left-40 top-10 w-[55vw] h-[55vw] rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(closest-side, rgba(37,99,235,0.35), rgba(37,99,235,0.0) 70%)' }}
          />
          <div
            className="absolute -right-40 -top-10 w-[55vw] h-[55vw] rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(closest-side, rgba(244,63,94,0.35), rgba(244,63,94,0.0) 70%)' }}
          />
        </div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
            About Teknolytx
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Where Technology Meets Analytics - Empowering businesses through innovative 
            solutions and cutting-edge technology
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-10 hover:border-pink-500/50 transition-all">
              <Target className="text-pink-400 mb-6" size={48} />
              <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                To empower organizations with transformative technology solutions that drive 
                innovation, efficiency, and sustainable growth. We strive to bridge the gap 
                between complex technology and business outcomes.
              </p>
            </div>

            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-10 hover:border-purple-500/50 transition-all">
              <Lightbulb className="text-purple-400 mb-6" size={48} />
              <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                To be the global leader in technology and analytics solutions, recognized for 
                our innovation, expertise, and commitment to delivering exceptional value to 
                our clients across all industries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-white mb-8 text-center">Our Story</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Teknolytx was founded with a simple yet powerful vision: to help businesses 
              harness the full potential of technology and data analytics. We recognized that 
              many organizations struggle to bridge the gap between technological capabilities 
              and business objectives.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Our team of experts brings together decades of experience in software development, 
              data science, cloud computing, and business strategy. We've worked with organizations 
              of all sizes, from startups to Fortune 500 companies, helping them navigate the 
              complex landscape of modern technology.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Today, we continue to push the boundaries of what's possible, delivering innovative 
              solutions that drive real business value and help our clients stay ahead in an 
              increasingly competitive marketplace.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-gray-950 border-t border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-pink-500/20 to-orange-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-pink-400" size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Excellence</h3>
              <p className="text-gray-400">
                We strive for excellence in everything we do, delivering solutions that exceed expectations
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="text-blue-400" size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Innovation</h3>
              <p className="text-gray-400">
                We embrace innovation and continuously explore new technologies and methodologies
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-purple-400" size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Collaboration</h3>
              <p className="text-gray-400">
                We believe in the power of collaboration, working closely with clients as partners
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-green-500/20 to-blue-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-green-400" size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Results</h3>
              <p className="text-gray-400">
                We are committed to delivering measurable results that drive business success
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Ready to transform your business with technology and analytics?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-purple-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all hover:scale-105 shadow-lg"
          >
            Get In Touch
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
