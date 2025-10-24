import Link from 'next/link'
import { Brain, Cloud, Cpu, Database, LineChart, Shield, ArrowRight } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Leverage artificial intelligence and machine learning to automate processes, gain insights, and make data-driven decisions.',
      features: [
        'Predictive Analytics',
        'Natural Language Processing',
        'Computer Vision',
        'Recommendation Systems'
      ],
      color: 'pink'
    },
    {
      icon: Database,
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights with our comprehensive analytics solutions.',
      features: [
        'Data Warehousing',
        'ETL Processes',
        'Real-time Analytics',
        'Data Visualization'
      ],
      color: 'green'
    },
    {
      icon: Cloud,
      title: 'Cloud Migration',
      description: 'Seamlessly migrate your infrastructure to the cloud with minimal downtime and maximum efficiency.',
      features: [
        'Cloud Strategy',
        'Migration Planning',
        'Infrastructure Setup',
        'Optimization'
      ],
      color: 'purple'
    },
    {
      icon: Cpu,
      title: 'Internet of Things',
      description: 'Connect devices and systems to gather data, automate processes, and improve operational efficiency.',
      features: [
        'IoT Architecture',
        'Device Integration',
        'Data Collection',
        'Real-time Monitoring'
      ],
      color: 'blue'
    },
    {
      icon: LineChart,
      title: 'Business Intelligence',
      description: 'Empower decision-makers with comprehensive BI solutions that provide real-time visibility.',
      features: [
        'Dashboard Development',
        'KPI Tracking',
        'Report Automation',
        'Performance Analytics'
      ],
      color: 'orange'
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Protect your digital assets with enterprise-grade security solutions and best practices.',
      features: [
        'Security Audits',
        'Threat Detection',
        'Compliance Management',
        'Incident Response'
      ],
      color: 'red'
    }
  ]

  const colorClasses = {
    pink: { bg: 'bg-gradient-to-br from-pink-500/20 to-orange-500/20', text: 'text-pink-400', border: 'hover:border-pink-500/50' },
    green: { bg: 'bg-gradient-to-br from-green-500/20 to-blue-500/20', text: 'text-green-400', border: 'hover:border-green-500/50' },
    purple: { bg: 'bg-gradient-to-br from-purple-500/20 to-pink-500/20', text: 'text-purple-400', border: 'hover:border-purple-500/50' },
    blue: { bg: 'bg-gradient-to-br from-blue-500/20 to-purple-500/20', text: 'text-blue-400', border: 'hover:border-blue-500/50' },
    orange: { bg: 'bg-gradient-to-br from-orange-500/20 to-red-500/20', text: 'text-orange-400', border: 'hover:border-orange-500/50' },
    red: { bg: 'bg-gradient-to-br from-red-500/20 to-pink-500/20', text: 'text-red-400', border: 'hover:border-red-500/50' }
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
            Our Services
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Comprehensive technology and analytics solutions tailored to your business needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              const colors = colorClasses[service.color as keyof typeof colorClasses]
              
              return (
                <div 
                  key={index}
                  className={`bg-gray-900/50 border border-gray-800 rounded-2xl p-8 transition-all ${colors.border}`}
                >
                  <div className={`${colors.bg} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className={colors.text} size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-300">
                        <span className={`w-2 h-2 ${colors.bg} rounded-full mr-3`}></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`inline-flex items-center gap-2 ${colors.text} font-semibold hover:gap-4 transition-all`}
                  >
                    Learn More
                    <ArrowRight size={18} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Our Process
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-pink-500 to-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Discovery</h3>
              <p className="text-gray-400">
                We understand your business needs and objectives
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Strategy</h3>
              <p className="text-gray-400">
                We develop a tailored solution strategy
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Implementation</h3>
              <p className="text-gray-400">
                We execute with precision and expertise
              </p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-green-500 to-blue-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Support</h3>
              <p className="text-gray-400">
                We provide ongoing support and optimization
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss how our services can help transform your business
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-purple-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all hover:scale-105 shadow-lg"
          >
            Contact Us Today
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
