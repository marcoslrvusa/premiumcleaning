import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { QuotePopup } from "@/components/quote-popup"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { Clock, Calendar, User, ArrowLeft, ArrowRight, Share2, Linkedin, Twitter, Mail, ChevronRight } from "lucide-react"
import { ArticleContent } from "@/components/blog/article-content"
import { TableOfContents } from "@/components/blog/table-of-contents"
import { ArticleSidebar } from "@/components/blog/article-sidebar"
import { getArticleBySlug, getRelatedArticles } from "@/lib/articles"
import { notFound } from "next/navigation"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  
  if (!article) {
    return {
      title: "Article Not Found | Premium Cleaning NJ",
    }
  }

  return {
    title: `${article.title} | Premium Cleaning NJ Insights`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: [article.author.name],
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = getRelatedArticles(slug, article.cluster)

  return (
    <>
      <SiteHeader />
      <QuotePopup />

      <main className="pt-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="bg-gray-50 border-b border-gray-200">
          <div className="container-custom py-3">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link href="/" className="text-gray-500 hover:text-[#008B8B] transition-colors">
                  Home
                </Link>
              </li>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <li>
                <Link href="/insights" className="text-gray-500 hover:text-[#008B8B] transition-colors">
                  Insights
                </Link>
              </li>
              <ChevronRight className="w-4 h-4 text-gray-400" />
              <li className="text-gray-900 font-medium truncate max-w-[200px] md:max-w-none">
                {article.title}
              </li>
            </ol>
          </div>
        </nav>

        {/* Article Hero */}
        <header className="bg-white border-b border-gray-100 py-12">
          <div className="container-custom">
            <div className="max-w-4xl">
              {/* Category Badge */}
              <span className="inline-block px-4 py-1.5 bg-[#008B8B]/10 text-[#008B8B] text-sm font-semibold rounded-full mb-6">
                {article.category}
              </span>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight !mt-0">
                {article.title}
              </h1>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Updated: {article.dateModified}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{article.readTime}</span>
                </div>
              </div>

              {/* Author Block (E-E-A-T) */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#008B8B] to-[#00606a] flex items-center justify-center text-white font-bold text-xl shrink-0">
                  {article.author.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">{article.author.name}</span>
                    {article.author.verified && (
                      <span className="px-2 py-0.5 bg-[#008B8B] text-white text-xs rounded-full">Verified Expert</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{article.author.title}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="bg-white py-12">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Table of Contents - Desktop Sidebar */}
              <aside className="hidden lg:block lg:col-span-3">
                <div className="sticky top-24">
                  <TableOfContents sections={article.sections} />
                </div>
              </aside>

              {/* Article Body */}
              <article className="lg:col-span-6">
                {/* Key Takeaways Box (AEO Supremacy) */}
                <div className="bg-gradient-to-br from-[#008B8B]/5 to-[#20B2AA]/10 border-2 border-[#20B2AA] rounded-xl p-6 mb-10">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 !mt-0 after:hidden">
                    <span className="w-8 h-8 bg-[#008B8B] rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm font-bold">TL</span>
                    </span>
                    Key Takeaways
                  </h2>
                  <ul className="space-y-3">
                    {article.keyTakeaways.map((takeaway, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="w-6 h-6 bg-[#008B8B] text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-gray-700">{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Article Content */}
                <div className="prose prose-lg max-w-none">
                  <ArticleContent content={article.content} />
                </div>

                {/* FAQ Section (AEO - People Also Ask) */}
                {article.faqs && article.faqs.length > 0 && (
                  <section className="mt-16 pt-12 border-t border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 !mt-0">
                      Frequently Asked Questions
                    </h2>
                    <div className="space-y-6">
                      {article.faqs.map((faq, index) => (
                        <div key={index} className="faq-item">
                          <h3 className="faq-question !mt-0 !after:hidden">{faq.question}</h3>
                          <p className="text-gray-700">{faq.answer}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Share Section */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <span className="flex items-center gap-2 text-gray-600">
                      <Share2 className="w-5 h-5" />
                      Share this article:
                    </span>
                    <div className="flex items-center gap-3">
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://premiumcleaningnj.com/insights/${slug}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#0077B5] hover:bg-[#006399] text-white rounded-lg flex items-center justify-center transition-colors"
                        aria-label="Share on LinkedIn"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a
                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://premiumcleaningnj.com/insights/${slug}`)}&text=${encodeURIComponent(article.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#1DA1F2] hover:bg-[#0d95e8] text-white rounded-lg flex items-center justify-center transition-colors"
                        aria-label="Share on Twitter"
                      >
                        <Twitter className="w-5 h-5" />
                      </a>
                      <a
                        href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(`Check out this article: https://premiumcleaningnj.com/insights/${slug}`)}`}
                        className="w-10 h-10 bg-gray-600 hover:bg-gray-700 text-white rounded-lg flex items-center justify-center transition-colors"
                        aria-label="Share via Email"
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Back to Insights */}
                <div className="mt-8">
                  <Link
                    href="/insights"
                    className="inline-flex items-center gap-2 text-[#008B8B] hover:text-[#00606a] font-semibold transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to All Insights
                  </Link>
                </div>
              </article>

              {/* Right Sidebar - CTA */}
              <aside className="lg:col-span-3">
                <ArticleSidebar />
              </aside>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <section className="mt-16 pt-12 border-t border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 !mt-0 after:hidden">Related Articles</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedArticles.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/insights/${related.slug}`}
                      className="group bg-gray-50 hover:bg-white rounded-lg p-6 border border-gray-100 hover:border-[#20B2AA] hover:shadow-lg transition-all"
                    >
                      <span className="inline-block px-2 py-1 bg-gray-200 text-gray-600 text-xs font-medium rounded mb-3">
                        {related.category}
                      </span>
                      <h3 className="font-bold text-gray-900 group-hover:text-[#008B8B] transition-colors line-clamp-2 !mt-0 after:hidden">
                        {related.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-2 line-clamp-2">{related.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* JSON-LD Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Article",
                "headline": article.title,
                "description": article.excerpt,
                "datePublished": article.datePublished,
                "dateModified": article.dateModified,
                "author": {
                  "@type": "Person",
                  "name": article.author.name,
                  "jobTitle": article.author.title
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "Premium Cleaning NJ",
                  "url": "https://premiumcleaningnj.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://premiumcleaningnj.com/images/premium-1.png"
                  }
                },
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": `https://premiumcleaningnj.com/insights/${slug}`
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
                "priceRange": "$$",
                "telephone": "(201) 123-4567"
              },
              ...(article.faqs && article.faqs.length > 0 ? [{
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": article.faqs.map(faq => ({
                  "@type": "Question",
                  "name": faq.question,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.answer
                  }
                }))
              }] : [])
            ])
          }}
        />
      </main>

      <SiteFooter />
    </>
  )
}
