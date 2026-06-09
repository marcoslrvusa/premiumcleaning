import Link from "next/link"
import { BookOpen } from "lucide-react"

const services = [
  {
    title: "Office Cleaning & Janitorial",
    description: "Daily protocols for health, productivity, and corporate image. Green cleaning options available.",
    href: "/office-cleaning",
    linkText: "Explore Office Plans →",
  },
  {
    title: "Carpet Maintenance",
    description: "Extend asset life and improve IAQ with industrial Hot Water Extraction (HWE) restoration.",
    href: "/carpet-cleaning",
    linkText: "See Restoration Process →",
  },
  {
    title: "Floor & Grout Restoration",
    description: "Revitalize your floors with professional scrubbing and deep cleaning services. We remove embedded dirt and grime from tile and grout, restoring the fresh look of your lobbies and restrooms.",
    href: "/tile-grout-cleaning",
    linkText: "View Floor Services →",
  },
  {
    title: "Restaurant Cleaning",
    description: "Night shift cleaning to keep floors, restrooms, and kitchens spotless before guests arrive.",
    href: "/restaurant-cleaning",
    linkText: "View Restaurant Services →",
  },
  {
    title: "Hotel Cleaning",
    description: "Professional cleaning services to maintain spotless hotels with our dedicated team.",
    href: "/hotel-cleaning",
    linkText: "View Hotel Services →",
  },
]

export function ServiceCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
      {services.map((service) => (
        <div
          key={service.href}
          className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-xl transition-all hover:border-[#20B2AA] flex flex-col"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
          <p className="text-gray-600 flex-grow mb-4">{service.description}</p>
          <Link
            href={service.href}
            className="text-[#008B8B] font-semibold hover:text-[#20B2AA] transition-colors inline-flex items-center"
          >
            {service.linkText}
          </Link>
        </div>
      ))}
      
      {/* Blog CTA Card */}
      <Link
        href="/insights"
        className="group bg-gradient-to-br from-[#008B8B] to-[#00606a] border border-[#20B2AA] rounded-lg p-6 shadow-md hover:shadow-xl transition-all flex flex-col relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#20B2AA]/20 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#20B2AA]/10 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">Industry Insights</h3>
          </div>
          <p className="text-white/90 flex-grow mb-4">
            Expert guides on facility management, compliance, cost analysis, and best practices for NJ & NY businesses.
          </p>
          <span className="text-white font-semibold group-hover:text-[#f0ad4e] transition-colors inline-flex items-center">
            Explore Our Knowledge Hub →
          </span>
        </div>
      </Link>
    </div>
  )
}
