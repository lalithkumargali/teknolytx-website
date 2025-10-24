import Link from 'next/link'
import Image from 'next/image'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-transparent text-gray-400 py-12 border-t border-gray-900/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="mb-4">
              <Image src="/logo-transparent.png" alt="Teknolytx Logo" width={260} height={72} className="h-12 md:h-14 w-auto" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="hover:text-pink-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-pink-400 transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-pink-400 transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy" className="hover:text-pink-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-pink-400 transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-pink-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900/30 pt-6 pb-2 text-sm">
          <div className="flex items-center justify-between">
            {/* Left: Legal/Contact Links */}
            <div className="flex items-center gap-3">
              <Link href="/privacy-policy" className="hover:text-gray-200 transition-colors">Privacy Policy</Link>
              <span className="text-gray-600">|</span>
              <Link href="/terms" className="hover:text-gray-200 transition-colors">Terms And Condition</Link>
              <span className="text-gray-600">|</span>
              <Link href="/contact" className="hover:text-gray-200 transition-colors">Contact Us</Link>
            </div>

            {/* Center: Social circle */}
            <div className="flex-1 flex justify-center">
              <a
                href="https://www.linkedin.com/company/teknolytx" 
                target="_blank" 
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-gray-800/70 hover:bg-gray-700 text-gray-200 flex items-center justify-center"
              >
                <span className="font-semibold">in</span>
              </a>
            </div>

            {/* Right: Copyright + Up Arrow */}
            <div className="flex items-center gap-3">
              <p className="text-gray-500">Copyright {new Date().getFullYear()} Teknolytx.</p>
              <a href="#top" aria-label="Back to top" className="w-8 h-8 rounded-full bg-gray-800/70 hover:bg-gray-700 text-gray-200 flex items-center justify-center">
                <ArrowUp size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
