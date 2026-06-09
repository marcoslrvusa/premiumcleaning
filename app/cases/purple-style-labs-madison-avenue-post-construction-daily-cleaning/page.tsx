import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { GHLForm } from "@/components/ghl-form"
import { QuotePopup } from "@/components/quote-popup"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import {
  ArrowRight,
  MapPin,
  CheckCircle2,
  Star,
  Clock,
  Shield,
  TrendingUp,
  Award,
  ChevronRight,
  Quote,
} from "lucide-react"

export const metadata: Metadata = {
  title:
    "Purple Style Labs Madison Avenue | Post-Construction & Daily Cleaning NYC | Premium Cleaning NJ",
  description:
    "How Premium Cleaning NJ prepared and now maintains the Purple Style Labs luxury fashion flagship on Madison Avenue, Manhattan. Full post-construction deep clean + ongoing daily janitorial service. White-glove results, zero disruption.",
  keywords:
    "post-construction cleaning Manhattan, luxury retail cleaning NYC, Madison Avenue cleaning services, post-construction deep clean New York, daily cleaning luxury boutique NYC, commercial cleaning luxury retail",
  openGraph: {
    title:
      "Purple Style Labs, Madison Avenue — Post-Construction + Daily Cleaning Case Study",
    description:
      "From construction dust to luxury-ready in under 72 hours. How Premium Cleaning NJ delivered white-glove post-construction and daily cleaning for a global fashion flagship on Madison Avenue.",
    type: "article",
    images: [{ url: "/cases/purple-style-labs-madison-avenue-hero.png" }],
  },
}

const phases = [
  {
    number: "01",
    title: "Site Assessment & Scope Mapping",
    description:
      "Before a single product entered the store, our team conducted a comprehensive walk-through with the store's project manager. We documented every surface type — Carrara marble floors, glass display cases, high-gloss lacquered walls, steel fixtures — and tailored our chemical selection and equipment protocols accordingly. No guesswork. No generic products.",
    image: "/cases/purple-style-labs-post-construction-before.png",
    imageAlt:
      "Purple Style Labs store interior covered in construction dust before post-construction cleaning",
    imageCaption: "State of the space before our intervention — thick construction dust coating every surface.",
  },
  {
    number: "02",
    title: "Post-Construction Deep Clean — Phase 1: Gross Contamination",
    description:
      "Post-construction dust is not ordinary dust. It contains silica, gypsum, and chemical particles that penetrate porous surfaces and damage delicate finishes. Our certified team deployed HEPA-filter industrial vacuums to capture airborne particles before surface work began. All air returns, light fixtures, and ceiling tracks were cleared first — working top-down to prevent recontamination of cleaned areas.",
    highlights: [
      "HEPA-filtered industrial vacuuming of all surfaces",
      "Air return vents and HVAC diffusers deep cleaned",
      "Ceiling tracks, crown molding, and fixtures cleared of debris",
      "Sealed bagging of all construction waste",
    ],
  },
  {
    number: "03",
    title: "Post-Construction Deep Clean — Phase 2: Surface Restoration",
    description:
      "With gross contamination removed, we moved to surface-level restoration. The Carrara marble floors required pH-neutral stone-safe cleaners — a detail most general cleaning companies overlook, often causing permanent etching. Glass display cases and mirrors were degreased and polished to optical clarity. Lacquered shelving and wall panels were wiped with microfiber systems that eliminated smearing.",
    image: "/cases/purple-style-labs-daily-cleaning.png",
    imageAlt: "Premium Cleaning NJ team performing post-construction deep clean in luxury boutique",
    imageCaption:
      "Our team executing the surface restoration phase — the right chemistry for the right surface, every time.",
    highlights: [
      "pH-neutral marble-safe deep cleaning of all stone floors",
      "Optical-grade glass and mirror polishing",
      "Lacquered surface cleaning with anti-smear microfiber",
      "Steel and metal fixture degreasing and polishing",
      "Restrooms sanitized to medical-grade standards",
    ],
  },
  {
    number: "04",
    title: "Final Detail Pass & Compliance Verification",
    description:
      "Before sign-off, our Quality Control Manager conducted a room-by-room inspection using our 78-point commercial cleaning checklist. Every surface was tested with a professional UV light for residual contamination. Floors were assessed for streak-free finish. The store manager then completed a walkthrough alongside our team — any item flagged was corrected before our crew left the premises.",
    highlights: [
      "78-point QC inspection completed room by room",
      "UV contamination testing on all high-touch surfaces",
      "Streak-free floor verification",
      "Client walkthrough and sign-off protocol",
      "Full OSHA and NYC health code compliance confirmed",
    ],
    image: "/cases/purple-style-labs-result-after.png",
    imageAlt: "Gleaming Carrara marble floors at Purple Style Labs after professional cleaning",
    imageCaption:
      "The result: Carrara marble floors with mirror-like reflection — ready for the world&apos;s most discerning shoppers.",
  },
  {
    number: "05",
    title: "Ongoing Daily Cleaning Program",
    description:
      "Post-construction is only the beginning. A flagship on Madison Avenue operates under constant scrutiny — from customers who expect perfection to brand managers who demand consistency. Premium Cleaning now maintains Purple Style Labs on a structured daily schedule, with pre-opening and post-closing service windows that ensure zero disruption to store staff or customers. Our team members assigned to this account are trained on luxury retail protocols — white gloves on certain surfaces, specific techniques for fashion display areas, and strict product-exclusion lists that protect proprietary finishes.",
    image: "/cases/purple-style-labs-daily-cleaning.png",
    imageAlt: "Daily cleaning service at Purple Style Labs Madison Avenue boutique",
    imageCaption:
      "Daily pre-opening service: every surface prepared to the same standard, every morning, without fail.",
    highlights: [
      "Pre-opening and post-closing service windows",
      "Zero overlap with store staff or customers",
      "Dedicated assigned team trained on luxury retail protocols",
      "Branded surface-specific product protocol",
      "Monthly manager reviews and quality checks",
    ],
  },
]

const results = [
  {
    icon: Clock,
    value: "< 72 hrs",
    label: "Post-Construction to Store-Ready",
    description: "From handover by contractors to fully clean, inspected, and approved for luxury retail.",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Compliance Score",
    description: "Passed all NYC health, safety, and commercial building codes on first inspection.",
  },
  {
    icon: TrendingUp,
    value: "0",
    label: "Disruptions to Operations",
    description: "Not a single service window has ever conflicted with store hours or client-facing activity.",
  },
  {
    icon: Award,
    value: "Ongoing",
    label: "Contract Since Day One",
    description:
      "Purple Style Labs retained Premium Cleaning as their exclusive facility service provider from opening day.",
  },
]

const faqs = [
  {
    question: "How long does a post-construction clean take for a luxury retail space?",
    answer:
      "For a space of the size and complexity of the Purple Style Labs flagship on Madison Avenue, our team completed the full post-construction deep clean in under 72 hours. Timeline varies by square footage, surface types, and the amount of construction debris present. We always conduct a pre-service assessment to provide an accurate commitment before work begins.",
  },
  {
    question: "Do you use different products for luxury surfaces like marble, lacquer, and glass?",
    answer:
      "Absolutely — and this is one of the most critical differentiators between a general cleaning contractor and a specialist like Premium Cleaning. Marble requires pH-neutral, stone-safe solutions to prevent etching. Lacquered surfaces need specific non-abrasive formulas. Glass in a luxury context requires optical-grade, streak-free cleaning systems. We map every surface type during our pre-service assessment and assign the correct protocol for each.",
  },
  {
    question: "Can you service a store that is already open and operating?",
    answer:
      "Yes — and this is precisely what our ongoing daily cleaning program for Purple Style Labs demonstrates. We operate exclusively during pre-opening and post-closing windows, completely invisible to customers and staff. Our teams are trained to work within strict time constraints and to leave no trace of their presence.",
  },
  {
    question: "Do you serve other luxury retail locations in Manhattan and NYC?",
    answer:
      "Yes. While our operational base is in New Jersey, Premium Cleaning regularly services commercial clients throughout Manhattan, Brooklyn, and the broader New York metro area. Post-construction cleaning and daily maintenance for luxury retail, hospitality, and corporate environments are among our core competencies.",
  },
  {
    question: "What makes your post-construction cleaning different from a standard cleaning service?",
    answer:
      "Post-construction contamination is a category of its own. Construction dust contains silica, gypsum, wood particulates, and chemical compounds that require industrial HEPA extraction before any surface work begins. Standard cleaning companies without post-construction expertise often spread contamination further. Our team uses a strict top-down, room-by-room protocol with specialized equipment, surface-appropriate chemistry, and a documented QC process that verifies results before sign-off.",
  },
]

export default function PurpleStyleLabsCasePage() {
  return (
    <>
      <SiteHeader />
      <QuotePopup />

      <main className="pt-20">
        {/* ── Hero ── */}
        <section className="relative bg-gray-900 overflow-hidden min-h-[85vh] flex items-end">
          <div className="absolute inset-0">
            <Image
              src="/cases/purple-style-labs-madison-avenue-hero.png"
              alt="Purple Style Labs Madison Avenue boutique after Premium Cleaning NJ post-construction deep clean"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-gray-900/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 container-custom pb-20 pt-32">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-white/60 text-sm mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/cases" className="hover:text-white transition-colors">Cases</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white/90">Purple Style Labs</span>
            </nav>

            <div className="max-w-3xl">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-[#f0ad4e] text-gray-900 text-xs font-bold rounded-full uppercase tracking-wider">
                  Case Study
                </span>
                <span className="px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-full border border-white/20 backdrop-blur-sm">
                  Post-Construction Cleaning
                </span>
                <span className="px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-full border border-white/20 backdrop-blur-sm">
                  Daily Janitorial
                </span>
                <span className="px-3 py-1 bg-white/10 text-white text-xs font-semibold rounded-full border border-white/20 backdrop-blur-sm">
                  Luxury Retail
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 text-balance">
                How a Global Luxury Fashion Brand Trusted Us to{" "}
                <span className="text-[#f0ad4e]">Launch Their Madison Avenue Flagship</span>
              </h1>

              <p className="text-xl text-white/85 leading-relaxed mb-8 max-w-2xl">
                Purple Style Labs — the India-based luxury fashion powerhouse behind Pernia&apos;s Pop-Up Shop — chose
                Premium Cleaning to prepare and maintain their first North American flagship on Madison Avenue, Manhattan.
                Post-construction deep clean. Ongoing daily service. Zero tolerance for anything less than perfect.
              </p>

              <div className="flex flex-wrap gap-6 text-white/70 text-sm">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#20B2AA]" />
                  Madison Avenue, Manhattan, NYC
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#20B2AA]" />
                  Post-Construction + Ongoing Daily Service
                </span>
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#20B2AA]" />
                  Luxury Retail — Global Brand
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Results Bar ── */}
        <section className="bg-[#008B8B]">
          <div className="container-custom">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
              {results.map((result) => {
                const Icon = result.icon
                return (
                  <div key={result.label} className="py-8 px-6 text-center">
                    <Icon className="w-6 h-6 text-[#f0ad4e] mx-auto mb-2" />
                    <p className="text-3xl font-bold text-white">{result.value}</p>
                    <p className="text-white/80 text-sm font-semibold mt-1">{result.label}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── Main Content + Sidebar ── */}
        <section className="bg-white py-20">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

              {/* Main Article */}
              <article className="lg:col-span-2">

                {/* Client Overview */}
                <div className="mb-14">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-[#f0ad4e] rounded-full" />
                    <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest">The Client</span>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 mb-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {[
                        { label: "Client", value: "Purple Style Labs" },
                        { label: "Industry", value: "Luxury Fashion Retail" },
                        { label: "Location", value: "Madison Avenue, Manhattan, NYC" },
                        { label: "Founded", value: "Mumbai, India (Global Expansion)" },
                        { label: "Brand Presence", value: "Pernia's Pop-Up Shop, The Stylist" },
                        { label: "Acquired via", value: "Organic Search + Industry Referrals" },
                      ].map((item) => (
                        <div key={item.label}>
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                            {item.label}
                          </p>
                          <p className="text-gray-900 font-semibold">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Slot para foto do cliente */}
                  <div className="relative w-full h-72 bg-gray-100 rounded-xl overflow-hidden border-2 border-dashed border-gray-300 flex items-center justify-center group">
                    <Image
                      src="/cases/purple-style-labs-madison-avenue-hero.png"
                      alt="Purple Style Labs Madison Avenue flagship — New York City"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white font-bold text-sm bg-black/50 px-4 py-2 rounded-lg">
                        Replace with client&apos;s actual photo
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                      <p className="text-xs font-bold text-gray-900">Purple Style Labs</p>
                      <p className="text-xs text-gray-500">Madison Avenue, Manhattan, NYC</p>
                    </div>
                  </div>
                </div>

                {/* The Challenge */}
                <div className="mb-14">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-[#f0ad4e] rounded-full" />
                    <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest">The Challenge</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden mb-4">
                    Opening a Luxury Flagship in One of the World&apos;s Most Competitive Retail Corridors
                  </h2>
                  <p className="text-gray-700 leading-relaxed text-lg mb-4">
                    Madison Avenue is not just an address. It is a statement. When Purple Style Labs — already
                    established as India&apos;s premier luxury fashion platform through their Pernia&apos;s Pop-Up Shop and
                    The Stylist brands — decided to make their first North American move, they chose one of the most
                    prestigious retail streets in the world.
                  </p>
                  <p className="text-gray-700 leading-relaxed text-lg mb-4">
                    The store was found through a combination of organic web search and industry referrals — proof that
                    when the stakes are highest, smart operators do their research and choose partners with a verifiable
                    reputation for excellence, not just the cheapest option on Craigslist.
                  </p>
                  <p className="text-gray-700 leading-relaxed text-lg mb-4">
                    The brief was straightforward but demanding: take a newly constructed retail space — still coated in
                    the fine silica dust and construction residue that every build leaves behind — and transform it into
                    a white-glove luxury environment worthy of the brand within 72 hours of contractor handover. Then
                    maintain it to that exact standard, every single day, without ever being seen by a customer.
                  </p>

                  <div className="bg-[#008B8B]/5 border-l-4 border-[#008B8B] rounded-r-xl p-6 my-8">
                    <div className="flex gap-3">
                      <Quote className="w-8 h-8 text-[#008B8B] shrink-0 mt-1" />
                      <div>
                        <p className="text-gray-800 text-lg leading-relaxed italic font-medium">
                          &ldquo;In luxury retail, the environment is part of the product. Customers who spend thousands
                          of dollars on a garment are buying an experience — and that experience begins the moment they
                          walk through the door. The floor, the glass, the air itself has to be perfect.&rdquo;
                        </p>
                        <p className="text-[#008B8B] font-bold mt-4 text-sm">
                          — Operations Director, Purple Style Labs Manhattan
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Why They Found Us */}
                <div className="mb-14">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-[#20B2AA] rounded-full" />
                    <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest">How We Were Found</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden mb-4">
                    Organic Search + Industry Referrals: The Trust Signal That Closed the Deal
                  </h2>
                  <p className="text-gray-700 leading-relaxed text-lg mb-4">
                    Premium Cleaning NJ was not selected through a random internet search for the cheapest contractor
                    available. The Purple Style Labs team found us through two of the most powerful signals in B2B
                    services: a prominent organic search presence for post-construction cleaning in Manhattan and NYC,
                    and direct referrals from within the commercial real estate and luxury retail network.
                  </p>
                  <p className="text-gray-700 leading-relaxed text-lg mb-6">
                    For a brand entering a new country with a flagship launch that had to be perfect on day one, those
                    two signals — verified search presence and trusted peer referrals — were the only references that
                    mattered.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { title: "Organic Search", desc: "Found via targeted search for post-construction cleaning specialists in Manhattan and NYC" },
                      { title: "Industry Referrals", desc: "Validated by peers within the commercial real estate and luxury retail network" },
                      { title: "Verified Track Record", desc: "Previous post-construction and luxury retail projects documented and visible online" },
                      { title: "Response Professionalism", desc: "Initial consultation and scoping call established immediate credibility and competence" },
                    ].map((item) => (
                      <div key={item.title} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                        <CheckCircle2 className="w-5 h-5 text-[#20B2AA] mb-2" />
                        <p className="font-bold text-gray-900 mb-1">{item.title}</p>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Our Approach — Phases */}
                <div className="mb-14">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-[#f0ad4e] rounded-full" />
                    <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest">Our Approach</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden mb-4">
                    A Five-Phase Protocol Engineered for Luxury Standards
                  </h2>
                  <p className="text-gray-700 leading-relaxed text-lg mb-10">
                    There is a significant difference between a cleaning company and a facility services partner. A
                    cleaning company shows up with mops and generic products. A facility services partner — what we are
                    — shows up with a documented protocol, surface-specific chemistry, calibrated equipment, and a
                    quality control system that does not release a space until it passes a formal inspection.
                  </p>

                  <div className="space-y-16">
                    {phases.map((phase) => (
                      <div key={phase.number} className="relative">
                        <div className="flex items-start gap-4 mb-6">
                          <div className="w-12 h-12 rounded-full bg-[#008B8B] flex items-center justify-center shrink-0">
                            <span className="text-white font-bold text-sm">{phase.number}</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 !mt-0 after:hidden">{phase.title}</h3>
                          </div>
                        </div>

                        <div className="pl-16">
                          <p className="text-gray-700 leading-relaxed text-lg mb-6">{phase.description}</p>

                          {phase.highlights && (
                            <div className="space-y-2 mb-6">
                              {phase.highlights.map((h) => (
                                <div key={h} className="flex items-start gap-3">
                                  <CheckCircle2 className="w-5 h-5 text-[#20B2AA] shrink-0 mt-0.5" />
                                  <span className="text-gray-800">{h}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          {phase.image && (
                            <div className="relative w-full rounded-xl overflow-hidden shadow-lg border border-gray-100">
                              <div className="relative h-80">
                                <Image
                                  src={phase.image}
                                  alt={phase.imageAlt}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              {phase.imageCaption && (
                                <div className="bg-gray-50 px-5 py-3 border-t border-gray-100">
                                  <p
                                    className="text-sm text-gray-500 italic"
                                    dangerouslySetInnerHTML={{ __html: phase.imageCaption }}
                                  />
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Before / After */}
                <div className="mb-14">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-[#f0ad4e] rounded-full" />
                    <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest">Visual Evidence</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden mb-8">
                    Before & After: The Transformation
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl overflow-hidden border border-gray-200 shadow-md">
                      <div className="relative h-72 bg-gray-100">
                        {/* SLOT FOR BEFORE PHOTO */}
                        <Image
                          src="/cases/purple-style-labs-post-construction-before.png"
                          alt="Before — Purple Style Labs post-construction: construction dust and debris"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
                            BEFORE
                          </span>
                        </div>
                      </div>
                      <div className="bg-gray-50 px-5 py-3">
                        <p className="text-sm text-gray-600 font-medium">Construction handover state</p>
                        <p className="text-xs text-gray-400">Replace with actual before photo</p>
                      </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-gray-200 shadow-md">
                      <div className="relative h-72 bg-gray-100">
                        {/* SLOT FOR AFTER PHOTO */}
                        <Image
                          src="/cases/purple-style-labs-result-after.png"
                          alt="After — Purple Style Labs post-construction cleaning: gleaming marble floors"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-[#008B8B] text-white text-xs font-bold rounded-full">
                            AFTER
                          </span>
                        </div>
                      </div>
                      <div className="bg-gray-50 px-5 py-3">
                        <p className="text-sm text-gray-600 font-medium">After Premium Cleaning intervention</p>
                        <p className="text-xs text-gray-400">Replace with actual after photo</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 italic mt-4 text-center">
                    Photo slots above — replace with actual client before/after images for maximum impact.
                  </p>
                </div>

                {/* Results */}
                <div className="mb-14">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-[#f0ad4e] rounded-full" />
                    <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest">The Results</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden mb-6">
                    Measured Outcomes, Not Just Good Reviews
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                    {results.map((result) => {
                      const Icon = result.icon
                      return (
                        <div
                          key={result.label}
                          className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start gap-4"
                        >
                          <div className="w-12 h-12 rounded-full bg-[#008B8B] flex items-center justify-center shrink-0">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-[#008B8B]">{result.value}</p>
                            <p className="font-bold text-gray-900 text-sm">{result.label}</p>
                            <p className="text-gray-600 text-sm mt-1">{result.description}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Testimonial */}
                  <div className="bg-[#00606a] rounded-2xl p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10">
                      <div className="flex gap-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-[#f0ad4e] text-[#f0ad4e]" />
                        ))}
                      </div>
                      {/* Slot para depoimento real do cliente */}
                      <div className="bg-white/10 border border-white/20 rounded-xl p-4 mb-6">
                        <p className="text-white/60 text-xs font-bold uppercase tracking-wider mb-2">
                          — Client Testimonial Slot —
                        </p>
                        <p className="text-white/80 italic text-lg leading-relaxed">
                          &ldquo;[Replace this with the actual quote from the Purple Style Labs operations or facilities
                          team. Ideally in their words, describing their experience with the post-construction process,
                          the team&apos;s professionalism, and the ongoing daily service quality.]&rdquo;
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        {/* Slot para foto do representante */}
                        <div className="w-14 h-14 rounded-full bg-white/20 border-2 border-dashed border-white/40 flex items-center justify-center shrink-0">
                          <span className="text-white/60 text-xs font-bold text-center leading-tight">Photo</span>
                        </div>
                        <div>
                          <p className="font-bold text-white">[Client Name]</p>
                          <p className="text-white/70 text-sm">Operations Director — Purple Style Labs</p>
                          <p className="text-[#f0ad4e] text-sm">Madison Avenue, Manhattan, NYC</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FAQ / AEO Block */}
                <div className="mb-14">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-[#20B2AA] rounded-full" />
                    <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest">
                      Frequently Asked Questions
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden mb-8">
                    Everything You Need to Know About Post-Construction Cleaning for Luxury Retail
                  </h2>
                  <div className="space-y-0 divide-y divide-gray-200 border-y border-gray-200">
                    {faqs.map((faq) => (
                      <div key={faq.question} className="py-7">
                        <h3 className="text-lg font-bold text-gray-900 mb-3 !mt-0 after:hidden flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-[#008B8B]/10 text-[#008B8B] flex items-center justify-center shrink-0 font-bold text-sm mt-0.5">
                            Q
                          </span>
                          {faq.question}
                        </h3>
                        <div className="pl-9">
                          <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inline CTA Form */}
                <GHLForm
                  variant="inline"
                  title="Planning a Post-Construction Clean or Need Daily Service?"
                  description="Tell us about your facility — we will have a custom proposal to you within 24 hours."
                />

                {/* Related Services */}
                <div className="mt-14">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-[#f0ad4e] rounded-full" />
                    <span className="text-xs text-[#008B8B] font-bold uppercase tracking-widest">
                      Related Services
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 !mt-0 after:hidden mb-6">
                    Every service deployed in this engagement
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "Post-Construction Cleaning", href: "/office-cleaning", desc: "Deep clean after builds and renovations — all surface types, HEPA filtration, QC sign-off." },
                      { label: "Commercial Office & Retail Cleaning", href: "/office-cleaning", desc: "Daily janitorial for commercial spaces — tailored protocols, dedicated teams, structured schedules." },
                      { label: "Tile & Grout Deep Cleaning", href: "/tile-grout-cleaning", desc: "High-pressure extraction and sealing for all commercial floor surfaces." },
                      { label: "Window Cleaning", href: "/window-cleaning", desc: "Optical-grade interior and exterior glass cleaning for luxury retail environments." },
                    ].map((service) => (
                      <Link
                        key={service.label}
                        href={service.href}
                        className="group flex items-start gap-3 p-5 bg-gray-50 rounded-xl border border-gray-100 hover:border-[#20B2AA] hover:shadow-md transition-all"
                      >
                        <ArrowRight className="w-5 h-5 text-[#20B2AA] shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                        <div>
                          <p className="font-bold text-gray-900 group-hover:text-[#008B8B] transition-colors">
                            {service.label}
                          </p>
                          <p className="text-gray-600 text-sm mt-1">{service.desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </article>

              {/* ── Sidebar ── */}
              <aside className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  {/* Quick Facts */}
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h3 className="font-bold text-gray-900 text-lg mb-5 !mt-0 after:hidden">Case at a Glance</h3>
                    <div className="space-y-4">
                      {[
                        { label: "Client", value: "Purple Style Labs" },
                        { label: "Location", value: "Madison Avenue, Manhattan, NYC" },
                        { label: "Services", value: "Post-Construction + Daily Cleaning" },
                        { label: "Timeline", value: "Store-ready in under 72 hrs" },
                        { label: "Status", value: "Active — Ongoing Daily Contract" },
                        { label: "Compliance", value: "100% — First Inspection Pass" },
                      ].map((item) => (
                        <div key={item.label} className="flex justify-between items-start gap-3 py-3 border-b border-gray-200 last:border-0">
                          <span className="text-gray-500 text-sm">{item.label}</span>
                          <span className="text-gray-900 font-semibold text-sm text-right max-w-[55%]">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sidebar logo slot */}
                  <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-6 text-center">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                      Client Logo
                    </p>
                    <div className="w-24 h-24 mx-auto bg-gray-100 rounded-xl flex items-center justify-center mb-3">
                      <span className="text-gray-400 text-xs text-center font-medium leading-tight">Replace with<br />client logo</span>
                    </div>
                    <p className="text-gray-600 font-semibold text-sm">Purple Style Labs</p>
                    <p className="text-gray-400 text-xs">purplestylelabs.com</p>
                  </div>

                  {/* Sidebar form */}
                  <GHLForm variant="sidebar" />

                  {/* Trust Signals */}
                  <div className="bg-[#008B8B]/5 rounded-2xl p-6 border border-[#008B8B]/20">
                    <h3 className="font-bold text-gray-900 text-sm mb-4 !mt-0 after:hidden uppercase tracking-wide">
                      Why Luxury Brands Trust Us
                    </h3>
                    <div className="space-y-3">
                      {[
                        "Surface-specific cleaning protocols",
                        "Trained & vetted staff only",
                        "24-hour response guarantee",
                        "OSHA + NYC code compliant",
                        "Fully bonded & insured",
                        "Documented QC on every job",
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-3 text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-[#20B2AA] shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Phone CTA */}
                  <a
                    href="tel:+19732042310"
                    className="flex items-center justify-center gap-3 w-full py-5 bg-[#f0ad4e] hover:bg-[#ec971f] text-gray-900 font-bold rounded-xl transition-colors shadow-lg text-lg"
                  >
                    (973) 204-2310
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section className="py-24 bg-gray-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#00606a] to-[#008B8B] rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
                }}
              />
              <div className="relative z-10">
                <p className="text-[#f0ad4e] text-sm font-bold uppercase tracking-widest mb-4">
                  Ready for the Same Standard?
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 !mt-0 after:hidden text-balance">
                  Your Location Opens Once. <br />
                  <span className="text-[#f0ad4e]">Make the First Impression Permanent.</span>
                </h2>
                <p className="text-white/85 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                  Whether you are preparing for a grand opening, recovering from a renovation, or maintaining the
                  standards your brand demands every single day — we are your partner.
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

        {/* Schema — Article + FAQ + Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Article",
                headline:
                  "How Premium Cleaning NJ Prepared and Maintains the Purple Style Labs Flagship on Madison Avenue, Manhattan",
                description:
                  "Full post-construction deep clean and ongoing daily cleaning service for a luxury fashion flagship on Madison Avenue, NYC. Delivered in under 72 hours, maintained to white-glove standards.",
                image: "https://premiumcleaningnj.com/cases/psl-boutique-interior-pristine.png",
                author: {
                  "@type": "Organization",
                  name: "Premium Cleaning NJ & NY",
                  url: "https://premiumcleaningnj.com",
                },
                publisher: {
                  "@type": "Organization",
                  name: "Premium Cleaning NJ & NY",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://premiumcleaningnj.com/premium-cleaning-services-nj-ny_.png",
                  },
                },
                mainEntityOfPage:
                  "https://premiumcleaningnj.com/cases/purple-style-labs-madison-avenue-post-construction-daily-cleaning",
                about: [
                  { "@type": "Thing", name: "Post-Construction Cleaning" },
                  { "@type": "Thing", name: "Luxury Retail Cleaning" },
                  { "@type": "Thing", name: "Daily Janitorial Service" },
                  { "@type": "Place", name: "Madison Avenue, Manhattan, New York City" },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                  },
                })),
              },
              {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                name: "Premium Cleaning NJ & NY",
                description:
                  "Professional commercial cleaning and post-construction cleaning services in New Jersey and New York, serving luxury retail, corporate, and hospitality clients.",
                url: "https://premiumcleaningnj.com",
                telephone: "+19732042310",
                email: "office@premiumccs.com",
                address: {
                  "@type": "PostalAddress",
                  addressRegion: "NJ",
                  addressCountry: "US",
                },
                areaServed: [
                  { "@type": "City", name: "New York City" },
                  { "@type": "Borough", name: "Manhattan" },
                  { "@type": "AdministrativeArea", name: "New Jersey" },
                ],
                serviceType: [
                  "Post-Construction Cleaning",
                  "Daily Commercial Cleaning",
                  "Luxury Retail Cleaning",
                  "Janitorial Services",
                ],
                priceRange: "$$",
              },
            ]),
          }}
        />
      </main>

      <SiteFooter />
    </>
  )
}
