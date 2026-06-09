"use client"

import Link from "next/link"
import { Phone, ArrowRight, CheckCircle2 } from "lucide-react"

export function ArticleSidebar() {
  return (
    <div className="sticky top-24 space-y-6">
      {/* Main CTA Card */}
      <div className="bg-gradient-to-br from-[#008B8B] to-[#00606a] rounded-xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-3 !mt-0 text-white after:hidden">
            Get a Custom Quote
          </h3>
          <p className="text-white/90 text-sm mb-4">
            Tailored cleaning solutions for your NJ/NY facility. Free assessment included.
          </p>
          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-2 text-sm text-white/90">
              <CheckCircle2 className="w-4 h-4 text-[#f0ad4e]" />
              No obligation estimate
            </li>
            <li className="flex items-center gap-2 text-sm text-white/90">
              <CheckCircle2 className="w-4 h-4 text-[#f0ad4e]" />
              Response within 24 hours
            </li>
            <li className="flex items-center gap-2 text-sm text-white/90">
              <CheckCircle2 className="w-4 h-4 text-[#f0ad4e]" />
              Customized cleaning plan
            </li>
          </ul>
          <Link
            href="/#quote-section"
            className="flex items-center justify-center gap-2 w-full py-3 bg-[#f0ad4e] hover:bg-[#ec971f] text-gray-900 font-bold rounded-lg transition-colors"
          >
            Request Your Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Phone CTA */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
        <p className="text-sm text-gray-600 mb-3">Need immediate assistance?</p>
        <a
          href="tel:+12011234567"
          className="flex items-center gap-3 text-[#008B8B] hover:text-[#00606a] font-bold transition-colors"
        >
          <div className="w-10 h-10 bg-[#008B8B]/10 rounded-lg flex items-center justify-center">
            <Phone className="w-5 h-5" />
          </div>
          <span>(201) 123-4567</span>
        </a>
      </div>

      {/* Trust Badges */}
      <div className="bg-white rounded-xl p-5 border border-gray-100">
        <h4 className="font-bold text-gray-900 mb-4 text-sm !mt-0 after:hidden">Why Choose Premium Cleaning?</h4>
        <ul className="space-y-3">
          <li className="flex items-start gap-3 text-sm">
            <span className="w-6 h-6 bg-[#008B8B]/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4 text-[#008B8B]" />
            </span>
            <span className="text-gray-700">15+ Years Serving NJ & NY</span>
          </li>
          <li className="flex items-start gap-3 text-sm">
            <span className="w-6 h-6 bg-[#008B8B]/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4 text-[#008B8B]" />
            </span>
            <span className="text-gray-700">Fully Insured & Bonded</span>
          </li>
          <li className="flex items-start gap-3 text-sm">
            <span className="w-6 h-6 bg-[#008B8B]/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4 text-[#008B8B]" />
            </span>
            <span className="text-gray-700">Green Cleaning Certified</span>
          </li>
          <li className="flex items-start gap-3 text-sm">
            <span className="w-6 h-6 bg-[#008B8B]/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4 text-[#008B8B]" />
            </span>
            <span className="text-gray-700">24/7 Support Available</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
