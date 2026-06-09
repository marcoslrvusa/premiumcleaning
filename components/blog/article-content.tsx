"use client"

import type React from "react"
import Link from "next/link"
import { Check, AlertTriangle, Lightbulb, ArrowRight } from "lucide-react"

interface ContentBlock {
  type: "paragraph" | "heading" | "list" | "callout" | "cta" | "image" | "quote"
  level?: number
  id?: string
  content?: string
  items?: string[]
  variant?: "tip" | "warning" | "info"
  title?: string
  description?: string
  buttonText?: string
  buttonHref?: string
  src?: string
  alt?: string
  caption?: string
  author?: string
}

interface ArticleContentProps {
  content: ContentBlock[]
}

export function ArticleContent({ content }: ArticleContentProps) {
  return (
    <div className="article-content">
      {content.map((block, index) => {
        switch (block.type) {
          case "heading":
            const HeadingTag = `h${block.level || 2}` as keyof React.JSX.IntrinsicElements
            return (
              <HeadingTag
                key={index}
                id={block.id}
                className={`scroll-mt-28 ${block.level === 2 ? "text-2xl md:text-3xl mt-12 mb-6" : "text-xl md:text-2xl mt-8 mb-4"} font-bold text-gray-900`}
              >
                {block.content}
              </HeadingTag>
            )

          case "paragraph":
            return (
              <p key={index} className="text-gray-700 leading-relaxed mb-6">
                {block.content}
              </p>
            )

          case "list":
            return (
              <ul key={index} className="space-y-3 mb-6 ml-2">
                {block.items?.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 text-[#008B8B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )

          case "callout":
            const variants = {
              tip: {
                bg: "bg-[#008B8B]/5",
                border: "border-[#008B8B]",
                icon: Lightbulb,
                iconBg: "bg-[#008B8B]",
              },
              warning: {
                bg: "bg-amber-50",
                border: "border-amber-400",
                icon: AlertTriangle,
                iconBg: "bg-amber-400",
              },
              info: {
                bg: "bg-blue-50",
                border: "border-blue-400",
                icon: Lightbulb,
                iconBg: "bg-blue-400",
              },
            }
            const variant = variants[block.variant || "tip"]
            const Icon = variant.icon

            return (
              <div
                key={index}
                className={`${variant.bg} border-l-4 ${variant.border} rounded-r-lg p-5 mb-6`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 ${variant.iconBg} rounded-lg flex items-center justify-center shrink-0`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    {block.title && (
                      <h4 className="font-bold text-gray-900 mb-1 !mt-0">{block.title}</h4>
                    )}
                    <p className="text-gray-700 !mb-0">{block.content}</p>
                  </div>
                </div>
              </div>
            )

          case "cta":
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-[#008B8B]/10 to-[#20B2AA]/10 border-2 border-[#20B2AA] rounded-xl p-8 my-10 text-center"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2 !mt-0 after:hidden">{block.title}</h3>
                <p className="text-gray-700 mb-6">{block.description}</p>
                <Link
                  href={block.buttonHref || "/#quote-section"}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#008B8B] hover:bg-[#00606a] text-white font-semibold rounded-lg transition-colors"
                >
                  {block.buttonText || "Get a Free Quote"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )

          case "quote":
            return (
              <blockquote
                key={index}
                className="border-l-4 border-[#008B8B] pl-6 py-2 my-8 italic"
              >
                <p className="text-gray-700 text-lg mb-2">&quot;{block.content}&quot;</p>
                {block.author && (
                  <cite className="text-gray-500 text-sm not-italic">— {block.author}</cite>
                )}
              </blockquote>
            )

          default:
            return null
        }
      })}
    </div>
  )
}
