import { prismaReady, hasDatabaseUrl } from "@/lib/prisma"
import {
  FAQS,
  ONLINE_LEVELS,
  PRICING,
  STATS,
  TESTIMONIALS,
} from "@/lib/content"
import {
  getContactSettings,
  getStatsSettings,
  type SiteContactSettings,
} from "@/lib/site-settings"
import { whatsappCampaignUrl } from "@/lib/tracking"

export type PublicFaq = { q: string; a: string }
export type PublicTestimonial = {
  name: string
  role: string
  initial: string
  text: string
}
export type PublicPricing = {
  name: string
  price: string
  period: string
  desc: string
  features: string[]
  cta: string
  message: string
  popular: boolean
}
export type PublicOnlineLevel = {
  level: string
  name: string
  badgeColor: "teal" | "gold"
  monthlyPrice: string
  fullPrice: string
  features: string[]
  message: string
}

function asStringArray(value: unknown, fallback: readonly string[]): string[] {
  if (Array.isArray(value) && value.every((v) => typeof v === "string")) {
    return value
  }
  return [...fallback]
}

const legacyFaqQuestions = new Map([
  ["Is this course for non-native speakers and Indian expats?", "Is this course for non-native speakers?"],
  ["Can I join online from the UAE, Qatar, Kuwait, or India?", "Are live online classes available?"],
  ["Can I join a crash course online from Jeddah or Dammam?", "Can I take the crash course online?"],
])

const legacyTestimonialRoles = new Map([
  ["Project Manager, Riyadh", "Project Manager"],
  ["Business Owner, Jeddah", "Business Owner"],
])

const legacyTestimonialQuotes = new Map([
  ["As a nurse in Riyadh, speaking Arabic changed everything. Patients trust me instantly now. The teachers are patient and the small batches gave me real speaking time.", "As a nurse, speaking Arabic changed everything. Patients trust me instantly now. The teachers are patient and the small batches gave me real speaking time."],
  ["Moving to Saudi was daunting until I joined Arab Pro Academy. Within weeks I was handling daily life in Arabic — markets, taxis, schools. Highly recommend to every expat.", "Moving was daunting until I joined Arab Pro Academy. Within weeks I was handling daily life in Arabic — markets, taxis, schools. Highly recommend to every expat."],
])

export async function getPublicContent() {
  const contact = await getContactSettings()
  const statsSettings = await getStatsSettings()

  const stats = [
    { value: statsSettings.duration, label: "To Fluency" },
    { value: statsSettings.locationLabel, label: "Class Format" },
  ]

  let faqs: PublicFaq[] = FAQS.map((f) => ({ q: f.q, a: f.a }))
  let testimonials: PublicTestimonial[] = TESTIMONIALS.map((t) => ({ ...t }))
  let pricing: PublicPricing[] = PRICING.map((p) => ({
    name: p.name,
    price: p.price,
    period: p.period,
    desc: p.desc,
    features: [...p.features],
    cta: p.cta,
    message: p.message,
    popular: p.popular,
  }))
  let online: PublicOnlineLevel[] = ONLINE_LEVELS.map((t) => ({
    level: t.level,
    name: t.name,
    badgeColor: t.badgeColor,
    monthlyPrice: t.monthlyPrice,
    fullPrice: t.fullPrice,
    features: [...t.features],
    message: t.message,
  }))

  if (hasDatabaseUrl()) {
    try {
      const prisma = await prismaReady()
      const [dbFaqs, dbTestimonials, dbPricing, dbOnline] = await Promise.all([
        prisma.faqItem.findMany({
          where: { published: true },
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        }),
        prisma.testimonial.findMany({
          where: { published: true },
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        }),
        prisma.pricingPackage.findMany({
          where: { published: true },
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        }),
        prisma.onlineLevel.findMany({
          where: { published: true },
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        }),
      ])

      if (dbFaqs.length) {
        const staticByQ = new Map(FAQS.map((f) => [f.q.toLowerCase(), f.a]))
        faqs = dbFaqs.map((f) => {
          const q = legacyFaqQuestions.get(f.question) ?? f.question
          return { q, a: staticByQ.get(q.toLowerCase()) ?? f.answer }
        })
        const have = new Set(faqs.map((f) => f.q.toLowerCase()))
        for (const f of FAQS) {
          if (!have.has(f.q.toLowerCase())) {
            faqs.push({ q: f.q, a: f.a })
          }
        }
      }
      if (dbTestimonials.length) {
        testimonials = dbTestimonials.map((t) => ({
          name: t.name,
          role: legacyTestimonialRoles.get(t.role) ?? t.role,
          initial: t.initial,
          text: legacyTestimonialQuotes.get(t.text) ?? t.text,
        }))
      }
      if (dbPricing.length) {
        pricing = dbPricing.map((p, i) => ({
          name: p.name,
          price: p.price,
          period: p.period,
          desc: p.description,
          features: asStringArray(p.features, PRICING[i]?.features ?? []),
          cta: p.cta,
          message: p.whatsappMessage,
          popular: p.popular,
        }))
      }
      if (dbOnline.length) {
        online = dbOnline.map((t, i) => ({
          level: t.level,
          name: t.name,
          badgeColor: t.badgeColor === "gold" ? "gold" : "teal",
          monthlyPrice: t.monthlyPrice,
          fullPrice: t.fullPrice,
          features: asStringArray(t.features, ONLINE_LEVELS[i]?.features ?? []),
          message: t.whatsappMessage,
        }))
      }
    } catch (err) {
      console.error("[public-content] using static fallback", err)
    }
  }

  const whatsappUrl = whatsappCampaignUrl(
    "Hi, I want to enroll in spoken Arabic.",
    "homepage",
    contact.whatsapp,
  )
  const phoneHref = contact.phone.startsWith("tel:")
    ? contact.phone
    : `tel:${contact.phone}`

  return {
    contact,
    stats: stats.length ? stats : [...STATS],
    faqs,
    testimonials,
    pricing,
    online,
    whatsappUrl,
    phoneHref,
  }
}

export type PublicContent = Awaited<ReturnType<typeof getPublicContent>>
export type { SiteContactSettings }
