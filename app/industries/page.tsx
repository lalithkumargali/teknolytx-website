import Link from 'next/link'
import { Building2, Briefcase, Heart, ShoppingCart, GraduationCap, Factory, ArrowRight } from 'lucide-react'

export default function Industries() {
  const industries = [
    {
      icon: Building2,
      title: 'Government & Public Sector',
      description: 'Enabling digital transformation in government with AI-powered solutions for improved service delivery and resource optimization.',
      color: 'pink'
    },
    {
      icon: Briefcase,
      title: 'Financial Services',
      description: 'Delivering secure, compliant technology solutions for banking, insurance, and fintech companies.',
      color: 'green'
    },
    {
      icon: Heart,
      title: 'Healthcare',
      description: 'Transforming patient care with data analytics, AI diagnostics, and healthcare management systems.',
      color: 'red'
    },
    {
      icon: ShoppingCart,
      title: 'Retail & E-Commerce',
      description: 'Powering retail innovation with personalized experiences, inventory optimization, and omnichannel solutions.',
      color: 'purple'
    },
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Revolutionizing learning with EdTech solutions, learning analytics, and digital classroom technologies.',
      color: 'blue'
    },
    {
      icon: Factory,
      title: 'Manufacturing',
      description: 'Driving Industry 4.0 with IoT, predictive maintenance, and smart manufacturing solutions.',
      color: 'orange'
    }
  ]

  const colorClasses = {
    pink: { bg: 'bg-gradient-to-br from-pink-500/20 to-orange-500/20', text: 'text-pink-400', border: 'border-gray-800 hover:border-pink-500/50' },
    green: { bg: 'bg-gradient-to-br from-green-500/20 to-blue-500/20', text: 'text-green-400', border: 'border-gray-800 hover:border-green-500/50' },
    red: { bg: 'bg-gradient-to-br from-red-500/20 to-pink-500/20', text: 'text-red-400', border: 'border-gray-800 hover:border-red-500/50' },
    purple: { bg: 'bg-gradient-to-br from-purple-500/20 to-pink-500/20', text: 'text-purple-400', border: 'border-gray-800 hover:border-purple-500/50' },
    blue: { bg: 'bg-gradient-to-br from-blue-500/20 to-purple-500/20', text: 'text-blue-400', border: 'border-gray-800 hover:border-blue-500/50' },
    orange: { bg: 'bg-gradient-to-br from-orange-500/20 to-red-500/20', text: 'text-orange-400', border: 'border-gray-800 hover:border-orange-500/50' }
  }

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
            Industries We Serve
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Delivering specialized technology and analytics solutions across diverse sectors
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => {
              const Icon = industry.icon
              const colors = colorClasses[industry.color as keyof typeof colorClasses]
              
              return (
                <div 
                  key={index}
                  className={`bg-gray-900/50 border ${colors.border} rounded-2xl p-8 transition-all`}
                >
                  <div className={`${colors.bg} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className={colors.text} size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {industry.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Why Organizations Choose Teknolytx
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-950/50 border border-gray-800 rounded-2xl p-8 hover:border-pink-500/50 transition-all">
              <h3 className="text-xl font-bold text-white mb-4">Industry Expertise</h3>
              <p className="text-gray-400 leading-relaxed">
                Deep understanding of sector-specific challenges and regulatory requirements
              </p>
            </div>
            <div className="bg-gray-950/50 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all">
              <h3 className="text-xl font-bold text-white mb-4">Proven Track Record</h3>
              <p className="text-gray-400 leading-relaxed">
                Successfully delivered hundreds of projects across multiple industries
              </p>
            </div>
            <div className="bg-gray-950/50 border border-gray-800 rounded-2xl p-8 hover:border-blue-500/50 transition-all">
              <h3 className="text-xl font-bold text-white mb-4">Scalable Solutions</h3>
              <p className="text-gray-400 leading-relaxed">
                Technology solutions that grow with your business and adapt to changing needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Industry?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Let's discuss how we can help your organization succeed
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-purple-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all hover:scale-105 shadow-lg"
          >
            Get Started
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
