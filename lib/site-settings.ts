import { prismaReady, hasDatabaseUrl } from "@/lib/prisma"
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_NUMBER } from "@/lib/content"

export type SiteContactSettings = {
  phone: string
  phoneDisplay: string
  email: string
  whatsapp: string
  location: string
  websiteUrl: string
}

export type SiteStatsSettings = {
  students: string
  successRate: string
  duration: string
  locationLabel: string
}

export const DEFAULT_CONTACT: SiteContactSettings = {
  phone: PHONE_HREF.replace("tel:", ""),
  phoneDisplay: PHONE_DISPLAY,
  email: EMAIL,
  whatsapp: WHATSAPP_NUMBER,
  location: "Arab Pro Academy",
  websiteUrl: "",
}

export const DEFAULT_STATS: SiteStatsSettings = {
  students: "80+",
  successRate: "98%",
  duration: "3 Months",
  locationLabel: "In person",
}

async function getJsonSetting<T>(key: string, fallback: T): Promise<T> {
  if (!hasDatabaseUrl()) return fallback
  try {
    const prisma = await prismaReady()
    const row = await prisma.siteSetting.findUnique({ where: { key } })
    if (!row?.value) return fallback
    return { ...fallback, ...(row.value as object) } as T
  } catch {
    return fallback
  }
}

const legacyLocation = /^(?:riyadh(?:,\s*(?:saudi arabia|ksa))?|saudi arabia|ksa|الرياض(?:[،,]\s*السعودية)?|السعودية)$/i

export async function getContactSettings() {
  const contact = await getJsonSetting("contact", DEFAULT_CONTACT)
  return legacyLocation.test(contact.location.trim())
    ? { ...contact, location: DEFAULT_CONTACT.location }
    : contact
}

export async function getStatsSettings() {
  const stats = await getJsonSetting("stats", DEFAULT_STATS)
  return legacyLocation.test(stats.locationLabel.trim())
    ? { ...stats, locationLabel: DEFAULT_STATS.locationLabel }
    : stats
}

export async function upsertSetting(key: string, value: unknown) {
  const prisma = await prismaReady()
  const json = value as object
  await prisma.siteSetting.upsert({
    where: { key },
    update: { value: json },
    create: { key, value: json },
  })
}

export function whatsappDeepLink(waNumber: string, text?: string) {
  const digits = waNumber.replace(/\D/g, "")
  const q = text ? `?text=${encodeURIComponent(text)}` : ""
  return `https://wa.me/${digits}${q}`
}
