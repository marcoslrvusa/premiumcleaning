import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { QuotePopup } from "@/components/quote-popup"
import Link from "next/link"
import type { Metadata } from "next"
import { Clock, User, ArrowRight, TrendingUp, Building2, Wind } from "lucide-react"

export const metadata: Metadata = {
  title: "Industry Insights | Commercial Cleaning Knowledge Hub | Premium Cleaning NJ",
  description:
    "Expert guides on facility management, commercial cleaning costs, OSHA compliance, carpet care, and HVAC maintenance for NJ & NY businesses. Data-driven insights for Facility Managers.",
  openGraph: {
    title: "Industry Insights | Premium Cleaning NJ",
    description: "Expert guides on facility management and commercial cleaning for NJ & NY businesses.",
    type: "website",
  },
}

// Article data organized by clusters
const clusters = [
  {
    id: "facility-management",
    title: "Facility Management, Costs & Compliance",
    description: "Strategic insights for facility managers on ROI, outsourcing, and regulatory compliance.",
    icon: Building2,
    color: "from-[#008B8B] to-[#00606a]",
    articles: [
      {
        slug: "commercial-cleaning-cost-nj-pricing-guide-2026",
        title: "How Much Does Commercial Cleaning Cost in NJ? (2026 Pricing Guide)",
        excerpt: "Complete breakdown of commercial cleaning costs in New Jersey, including per-square-foot rates, frequency pricing, and hidden fees to watch for.",
        category: "Cost/ROI",
        readTime: "8 min read",
        featured: true,
      },
      {
        slug: "in-house-vs-outsourced-cleaning-cost-benefit-analysis",
        title: "In-House Janitorial vs. Outsourced Cleaning: A Cost-Benefit Analysis for NY Offices",
        excerpt: "Detailed comparison of maintaining an in-house cleaning team versus outsourcing to a professional service.",
        category: "Comparison",
        readTime: "10 min read",
      },
      {
        slug: "osha-cdc-cleaning-guidelines-commercial-buildings-nj",
        title: "OSHA & CDC Cleaning Guidelines for Commercial Buildings in New Jersey",
        excerpt: "Essential compliance requirements every NJ facility manager must know to avoid fines and protect employees.",
        category: "Compliance",
        readTime: "12 min read",
      },
      {
        slug: "ultimate-office-cleaning-checklist-daily-weekly-monthly",
        title: "The Ultimate Daily, Weekly, and Monthly Office Cleaning Checklist",
        excerpt: "Comprehensive cleaning schedules for maintaining a healthy, productive work environment.",
        category: "Operations",
        readTime: "7 min read",
      },
      {
        slug: "hidden-costs-commercial-cleaning-contracts-nj",
        title: "Hidden Costs in Commercial Cleaning Contracts: What NJ Facility Managers Must Know",
        excerpt: "Uncover the fine print that could be costing your business thousands annually.",
        category: "Transparency",
        readTime: "9 min read",
      },
    ],
  },
  {
    id: "floor-carpet-care",
    title: "Commercial Floor & Carpet Care",
    description: "Protect your flooring investments with professional maintenance strategies.",
    icon: TrendingUp,
    color: "from-[#20B2AA] to-[#008B8B]",
    articles: [
      {
        slug: "vct-floor-stripping-waxing-roi-guide-nj",
        title: "VCT Floor Stripping and Waxing: The Complete ROI Guide for NJ Businesses",
        excerpt: "How proper VCT maintenance extends floor life by 10+ years and reduces replacement costs.",
        category: "VCT",
        readTime: "11 min read",
        featured: true,
      },
      {
        slug: "commercial-carpet-cleaning-vs-replacement",
        title: "Commercial Carpet Cleaning vs. Replacement: When to Call the Professionals",
        excerpt: "Decision framework for determining when to restore vs. replace commercial carpeting.",
        category: "Carpets/Cost",
        readTime: "8 min read",
      },
      {
        slug: "commercial-tile-grout-cleaning-high-traffic-restrooms",
        title: "Commercial Tile and Grout Cleaning for High-Traffic Restrooms in NYC/NJ",
        excerpt: "Specialized protocols for maintaining sanitary conditions in your busiest areas.",
        category: "Grout/Traffic",
        readTime: "7 min read",
      },
      {
        slug: "how-often-commercial-carpets-professionally-cleaned",
        title: "How Often Should Commercial Carpets Be Professionally Cleaned?",
        excerpt: "Industry-specific cleaning frequencies based on foot traffic and carpet type.",
        category: "Maintenance",
        readTime: "6 min read",
      },
      {
        slug: "dirty-office-carpets-employee-health-sick-days",
        title: "How Dirty Office Carpets Affect Employee Health and Sick Days",
        excerpt: "The hidden connection between carpet hygiene and workplace productivity.",
        category: "Health",
        readTime: "7 min read",
      },
    ],
  },
  {
    id: "hvac-air-quality",
    title: "HVAC & Commercial Air Duct Cleaning",
    description: "Indoor air quality solutions for healthier, more productive workplaces.",
    icon: Wind,
    color: "from-[#00606a] to-[#004d4d]",
    articles: [
      {
        slug: "commercial-air-duct-cleaning-indoor-air-quality-productivity",
        title: "How Commercial Air Duct Cleaning Improves Indoor Air Quality (IAQ) and Productivity",
        excerpt: "The science behind clean air ducts and their impact on employee health and performance.",
        category: "Health",
        readTime: "9 min read",
        featured: true,
      },
      {
        slug: "warning-signs-commercial-building-needs-air-duct-cleaning",
        title: "5 Warning Signs Your NJ Commercial Building Needs Immediate Air Duct Cleaning",
        excerpt: "Critical indicators that your HVAC system requires professional attention.",
        category: "Signs",
        readTime: "6 min read",
      },
      {
        slug: "post-construction-hvac-duct-cleaning-nyc-nj",
        title: "Why Post-Construction HVAC and Duct Cleaning is Non-Negotiable in NYC/NJ",
        excerpt: "Protecting your new investment from construction debris and contaminants.",
        category: "Post-Construction",
        readTime: "8 min read",
      },
      {
        slug: "nadca-standards-facility-managers-new-jersey",
        title: "NADCA Standards Explained for Facility Managers in New Jersey",
        excerpt: "Understanding industry certifications and what they mean for your building.",
        category: "Compliance",
        readTime: "10 min read",
      },
      {
        slug: "clean-air-ducts-reduce-hvac-energy-costs",
        title: "How Clean Air Ducts Reduce HVAC Energy Costs for Large Commercial Buildings",
        excerpt: "Calculate your potential energy savings with proper duct maintenance.",
        category: "Energy",
        readTime: "7 min read",
      },
    ],
  },
]

export default function InsightsPage() {
  // Get all featured articles
  const featuredArticles = clusters.flatMap(cluster => 
    cluster.articles.filter(article => article.featured).map(article => ({
      ...article,
      clusterTitle: cluster.title,
      clusterColor: cluster.color,
    }))
  )

  return (
    <>
      <SiteHeader />
      <QuotePopup />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#008B8B] via-[#00606a] to-[#004d4d] py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
          <div className="container-custom relative z-10">
            <div className="max-w-4xl">
              <span className="inline-block px-4 py-2 bg-white/10 text-white/90 text-sm font-medium rounded-full mb-6 backdrop-blur-sm">
                Premium Cleaning NJ Knowledge Hub
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Industry Insights for
                <span className="block text-[#f0ad4e]">Facility Managers</span>
              </h1>
              <p className="text-xl text-white/90 leading-relaxed max-w-2xl">
                Data-driven guides on commercial cleaning costs, compliance requirements, and best practices. 
                Expert knowledge to help NJ & NY businesses make informed decisions.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-[#f0ad4e] rounded-full" />
              <h2 className="text-2xl font-bold text-gray-900 !mt-0 after:hidden">Featured Guides</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden border border-gray-100"
                >
                  <div className={`h-2 bg-gradient-to-r ${article.clusterColor}`} />
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-[#008B8B]/10 text-[#008B8B] text-xs font-semibold rounded-full mb-3">
                      {article.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-[#008B8B] transition-colors line-clamp-2 !mt-0 after:hidden">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </span>
                      <span className="text-[#008B8B] font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Read <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Article Clusters */}
        {clusters.map((cluster, index) => (
          <section 
            key={cluster.id} 
            id={cluster.id}
            className={`py-16 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
          >
            <div className="container-custom">
              <div className="flex items-start gap-4 mb-8">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cluster.color} flex items-center justify-center shrink-0`}>
                  <cluster.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 !mt-0 after:hidden">{cluster.title}</h2>
                  <p className="text-gray-600 mt-1">{cluster.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cluster.articles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/insights/${article.slug}`}
                    className="group bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100 hover:border-[#20B2AA]"
                  >
                    <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded mb-3">
                      {article.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#008B8B] transition-colors line-clamp-2 !mt-0 after:hidden">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500 flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </span>
                      <span className="text-[#008B8B] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        Read →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#008B8B] via-[#00606a] to-[#004d4d] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
          <div className="container-custom relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 !mt-0 after:hidden">
              Ready to Elevate Your Facility Standards?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Get a customized cleaning plan backed by the expertise you&apos;ve read about.
            </p>
            <Link
              href="/#quote-section"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#f0ad4e] hover:bg-[#ec971f] text-gray-900 font-bold rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Get Your Free Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "CollectionPage",
                "name": "Industry Insights | Premium Cleaning NJ",
                "description": "Expert guides on facility management, commercial cleaning costs, OSHA compliance, carpet care, and HVAC maintenance for NJ & NY businesses.",
                "publisher": {
                  "@type": "Organization",
                  "name": "Premium Cleaning NJ",
                  "url": "https://premiumcleaningnj.com"
                },
                "mainEntity": {
                  "@type": "ItemList",
                  "itemListElement": clusters.flatMap((cluster, clusterIndex) => 
                    cluster.articles.map((article, articleIndex) => ({
                      "@type": "ListItem",
                      "position": clusterIndex * 10 + articleIndex + 1,
                      "url": `https://premiumcleaningnj.com/insights/${article.slug}`,
                      "name": article.title
                    }))
                  )
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "name": "Premium Cleaning NJ",
                "description": "Professional commercial cleaning services in New Jersey and New York.",
                "address": {
                  "@type": "PostalAddress",
                  "addressRegion": "NJ",
                  "addressCountry": "US"
                },
                "areaServed": ["New Jersey", "New York"],
                "priceRange": "$$"
              }
            ])
          }}
        />
      </main>

      <SiteFooter />
    </>
  )
}
