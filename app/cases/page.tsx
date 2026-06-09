import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { QuotePopup } from "@/components/quote-popup"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { ArrowRight, MapPin, Building2, Sparkles, CheckCircle2, Star } from "lucide-react"

export const metadata: Metadata = {
  title: "Client Success Stories | Commercial Cleaning Cases | Premium Cleaning NJ & NY",
  description:
    "Real results for real businesses. See how Premium Cleaning NJ transformed luxury retail spaces, corporate offices, and high-end facilities in Manhattan and New Jersey. Post-construction, daily cleaning, and specialty services.",
  keywords:
    "commercial cleaning case studies, post-construction cleaning Manhattan, luxury retail cleaning NYC, office cleaning results NJ, janitorial service success stories",
  openGraph: {
    title: "Client Success Stories | Premium Cleaning NJ & NY",
    description:
      "Real results from real clients. Post-construction cleaning, daily janitorial, and specialty services in Manhattan and New Jersey.",
    type: "website",
    images: [{ url: "/cases/psl-boutique-interior-pristine.png" }],
  },
}

const cases = [
  {
    slug: "purple-style-labs-madison-avenue-post-construction-daily-cleaning",
    client: "Purple Style Labs",
    location: "Madison Avenue, Manhattan, NYC",
    category: "Post-Construction + Daily Cleaning",
    excerpt:
      "A global luxury fashion brand chose us to prepare and maintain their brand-new Madison Avenue flagship. From post-construction deep clean to ongoing daily service — white-glove standards, zero disruption.",
    tags: ["Post-Construction", "Daily Cleaning", "Luxury Retail", "Manhattan"],
    image: "/cases/purple-style-labs-madison-avenue-hero.png",
    results: [
      "Flagship ready in under 72 hours",
      "Zero disruption to store operations",
      "Perfect health & safety compliance",
    ],
    featured: true,
  },
  {
    slug: "corporate-headquarters-daily-office-cleaning-new-jersey",
    client: "Corporate Client — NJ HQ",
    location: "Newark, New Jersey",
    category: "Daily Office Cleaning",
    excerpt:
      "A Fortune 500 division trusted us with their New Jersey headquarters — 45,000 sq ft of daily janitorial, restroom maintenance, and common area care for 400+ employees.",
    tags: ["Daily Janitorial", "Corporate HQ", "New Jersey"],
    image: "/cases/corporate-office-clean.png",
    results: [
      "400+ employees served daily",
      "100% OSHA compliance maintained",
      "40% reduction in sick-day absenteeism",
    ],
    featured: false,
  },
  {
    slug: "restaurant-kitchen-deep-cleaning-health-compliance-nj",
    client: "Restaurant Group — NJ",
    location: "Bergen County, New Jersey",
    category: "Restaurant & Kitchen Deep Cleaning",
    excerpt:
      "A multi-location restaurant group called us in after failing a health inspection. We restored full compliance in 48 hours and now handle their ongoing deep cleaning schedule.",
    tags: ["Restaurant", "Health Compliance", "Kitchen Deep Clean"],
    image: "/cases/restaurant-commercial-clean.png",
    results: [
      "Health inspection passed in 48 hours",
      "100% compliance score achieved",
      "Ongoing contract for 4 locations",
    ],
    featured: false,
  },
]

const stats = [
  { value: "500+", label: "Facilities Serviced" },
  { value: "12+", label: "Years of Experience" },
  { value: "98%", label: "Client Retention Rate" },
  { value: "100%", label: "Compliance Record" },
]

export default function CasesPage() {
  const featuredCase = cases.find((c) => c.featured)
  const otherCases = cases.filter((c) => !c.featured)

  return (
    <>
      <SiteHeader />
      <QuotePopup />

      <main className="pt-20">
        {/* ── Hero ── */}
        <section className="relative bg-[#00606a] overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            }}
          />
          <div className="container-custom relative z-10 py-24">
            <div className="max-w-4xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white/90 text-sm font-semibold rounded-full mb-6 backdrop-blur-sm border border-white/20">
                <Sparkles className="w-4 h-4 text-[#f0ad4e]" />
                Resultados Comprovados em Campo
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
                When Reputation Is on the Line,{" "}
                <span className="text-[#f0ad4e]">Premium Standards</span>{" "}
                Are Non-Negotiable
              </h1>
              <p className="text-xl text-white/85 leading-relaxed max-w-3xl mb-10">
                From luxury fashion flagships on Madison Avenue to corporate headquarters in New Jersey — our
                clients chose us because a pristine environment is not a preference, it is a requirement. These are their
                stories.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#cases"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#f0ad4e] hover:bg-[#ec971f] text-gray-900 font-bold rounded-lg transition-colors shadow-lg"
                >
                  View All Cases
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/#quote-section"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors border border-white/30 backdrop-blur-sm"
                >
                  Get Your Free Quote
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats Bar ── */}
        <section className="bg-[#008B8B] border-y border-white/10">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              {stats.map((stat) => (
                <div key={stat.label} className="py-8 px-6 text-center">
                  <p className="text-3xl md:text-4xl font-bold text-[#f0ad4e]">{stat.value}</p>
                  <p className="text-white/80 text-sm font-medium mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Trust Signal Strip ── */}
        <section className="bg-gray-50 py-8 border-b border-gray-200">
          <div className="container-custom">
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600 font-medium">
              {[
                "Trusted by luxury brands in Manhattan",
                "Serving NJ & NYC since 2012",
                "OSHA-compliant protocols",
                "Bonded & fully insured",
                "24/7 emergency response",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#20B2AA] shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Case ── */}
        {featuredCase && (
          <section id="cases" className="py-20 bg-white">
            <div className="container-custom">
              <div className="flex items-center gap-3 mb-12">
                <div className="w-1 h-10 bg-[#f0ad4e] rounded-full" />
                <div>
                  <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest block mb-1">
                    Featured Case Study
                  </span>
                  <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden">Standout Success</h2>
                </div>
              </div>

              <Link
                href={`/cases/${featuredCase.slug}`}
                className="group block bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-gray-100 hover:border-[#20B2AA]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative h-72 lg:h-auto min-h-[380px] overflow-hidden">
                    <Image
                      src={featuredCase.image}
                      alt={`${featuredCase.client} — ${featuredCase.category}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                      {featuredCase.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-white/90 text-[#008B8B] text-xs font-bold rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-10 flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 bg-[#008B8B]/10 text-[#008B8B] text-xs font-bold rounded-full uppercase tracking-wider mb-4">
                        {featuredCase.category}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 !mt-0 after:hidden group-hover:text-[#008B8B] transition-colors">
                        {featuredCase.client}
                      </h3>
                      <p className="flex items-center gap-1 text-gray-500 text-sm mb-5">
                        <MapPin className="w-4 h-4" />
                        {featuredCase.location}
                      </p>
                      <p className="text-gray-700 leading-relaxed text-lg mb-8">{featuredCase.excerpt}</p>

                      <div className="space-y-3 mb-8">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Key Results</p>
                        {featuredCase.results.map((result) => (
                          <div key={result} className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full bg-[#008B8B]/10 flex items-center justify-center shrink-0">
                              <CheckCircle2 className="w-3 h-3 text-[#008B8B]" />
                            </div>
                            <span className="text-gray-800 font-medium">{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[#008B8B] font-bold group-hover:gap-4 transition-all">
                      Read the Full Case Study
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* ── Other Cases Grid ── */}
        <section className="py-20 bg-gray-50">
          <div className="container-custom">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-1 h-10 bg-[#20B2AA] rounded-full" />
              <div>
                <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest block mb-1">
                  More Success Stories
                </span>
                <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden">Every Client, Every Standard</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherCases.map((c) => (
                <Link
                  key={c.slug}
                  href={`/cases/${c.slug}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-[#20B2AA]"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={c.image}
                      alt={`${c.client} — ${c.category}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-[#008B8B] text-white text-xs font-bold rounded-full">
                        {c.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1 !mt-0 after:hidden group-hover:text-[#008B8B] transition-colors">
                      {c.client}
                    </h3>
                    <p className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                      <MapPin className="w-4 h-4" />
                      {c.location}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">{c.excerpt}</p>
                    <div className="space-y-2 mb-6">
                      {c.results.map((result) => (
                        <div key={result} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-[#20B2AA] shrink-0" />
                          {result}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-[#008B8B] font-semibold text-sm group-hover:gap-3 transition-all">
                      Read Case Study
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── What Our Clients Say ── */}
        <section className="py-20 bg-white">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest block mb-2">
                Social Proof
              </span>
              <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden">
                What Our Clients Say
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  quote:
                    "They handled our entire post-construction cleaning on Madison Avenue with absolute precision. We opened on time, the store was immaculate, and their team was invisible — exactly what luxury retail demands.",
                  author: "Operations Director",
                  company: "Purple Style Labs, Manhattan",
                },
                {
                  quote:
                    "We tried three cleaning companies before Premium Cleaning. The difference is night and day. Our employees actually comment on how clean the office is every morning.",
                  author: "Facilities Manager",
                  company: "Corporate HQ, Newark NJ",
                },
                {
                  quote:
                    "After a failed health inspection, they restored us to 100% compliance in 48 hours. They saved our business. Now they handle all four of our locations.",
                  author: "Owner",
                  company: "Restaurant Group, Bergen County NJ",
                },
              ].map((testimonial) => (
                <div
                  key={testimonial.author}
                  className="bg-gray-50 rounded-xl p-8 border border-gray-100 flex flex-col"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#f0ad4e] text-[#f0ad4e]" />
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed italic flex-1 mb-6">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.author}</p>
                    <p className="text-[#008B8B] text-sm">{testimonial.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Industries We Serve ── */}
        <section className="py-20 bg-[#00606a]">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white !mt-0 after:hidden">
                Industries We Serve with Distinction
              </h2>
              <p className="text-white/80 mt-3 text-lg">
                Every sector has unique standards. We exceed them all.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { icon: "🏬", label: "Luxury Retail" },
                { icon: "🏢", label: "Corporate Offices" },
                { icon: "🍽️", label: "Restaurants" },
                { icon: "🏨", label: "Hotels" },
                { icon: "🏗️", label: "Post-Construction" },
                { icon: "🏥", label: "Medical Facilities" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-5 text-center border border-white/10 hover:bg-white/20 transition-colors"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-white font-semibold text-sm">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Final ── */}
        <section className="py-24 bg-white">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#008B8B] to-[#00606a] rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
                }}
              />
              <div className="relative z-10">
                <Building2 className="w-14 h-14 text-[#f0ad4e] mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 !mt-0 after:hidden text-balance">
                  Your Facility Deserves to Be the Next Success Story
                </h2>
                <p className="text-white/85 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                  Whether you are opening a new location, maintaining daily standards, or recovering from a compliance
                  issue — we are the team that delivers.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link
                    href="/#quote-section"
                    className="inline-flex items-center gap-2 px-10 py-4 bg-[#f0ad4e] hover:bg-[#ec971f] text-gray-900 font-bold rounded-xl transition-colors shadow-xl text-lg"
                  >
                    Get a Free Assessment
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <a
                    href="tel:+19732042310"
                    className="inline-flex items-center gap-2 px-10 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors border border-white/30 text-lg"
                  >
                    (973) 204-2310
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              name: "Client Success Stories | Premium Cleaning NJ & NY",
              description:
                "Real results for real businesses. Post-construction cleaning, daily janitorial, and specialty services in Manhattan and New Jersey.",
              publisher: {
                "@type": "Organization",
                name: "Premium Cleaning NJ & NY",
                url: "https://premiumcleaningnj.com",
                telephone: "+19732042310",
              },
              mainEntity: {
                "@type": "ItemList",
                itemListElement: cases.map((c, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  url: `https://premiumcleaningnj.com/cases/${c.slug}`,
                  name: c.client,
                })),
              },
            }),
          }}
        />
      </main>

      <SiteFooter />
    </>
  )
}
