import type { Metadata } from "next"
import type { Locale } from "@/lib/locale"
import { trackingIds } from "@/lib/tracking"

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.AUTH_URL ||
  "https://arabproacademy.com"
).replace(/\/$/, "")

export const SITE_NAME = "Arab Pro Academy"
export const SITE_PHONE = "+966574915561"
export const SITE_EMAIL = "arabpacademy@gmail.com"

const TITLES: Record<Locale, string> = {
  en: "Spoken Arabic Crash Course for Expats | Arab Pro Academy",
  ar: "دورة عربية محكية مكثفة للمقيمين | أكاديمية عرب برو",
}

const DESCRIPTIONS: Record<Locale, string> = {
  en: "Build spoken Arabic skills in three months with classes three days a week, in person or live online. Enroll on WhatsApp.",
  ar: "طوّر مهارات المحادثة بالعربية خلال ثلاثة أشهر، بثلاثة أيام دراسية أسبوعياً حضورياً أو عبر الإنترنت مباشرة. التسجيل عبر واتساب.",
}

export const SEO_KEYWORDS = [
  "spoken Arabic classes",
  "Arabic crash course",
  "learn Arabic fast",
  "conversational Arabic for expats",
  "Arabic course for non-native speakers",
  "intensive Arabic classes",
  "live online spoken Arabic",
  "3 month Arabic crash course",
]

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path
  const clean = path.startsWith("/") ? path : `/${path}`
  return `${SITE_URL}${clean === "/" ? "" : clean}`
}

export function localizedUrl(path: string, locale: Locale) {
  const clean = !path || path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`
  if (locale === "ar") {
    return absoluteUrl(clean === "/" ? "/ar" : `/ar${clean}`)
  }
  return absoluteUrl(clean)
}

export function languageAlternates(path = "/") {
  return {
    en: localizedUrl(path, "en"),
    ar: localizedUrl(path, "ar"),
    "x-default": localizedUrl(path, "en"),
  }
}

type PageKey =
  | "home"
  | "placement"
  | "privacy"
  | "terms"
  | "verify"
  | "spokenArabic"
  | "crashCourse"
  | "learnFast"
  | "expats"
  | "onlineArabic"

const PAGE_COPY: Record<
  PageKey,
  { en: { title: string; description: string }; ar: { title: string; description: string } }
> = {
  home: {
    en: { title: TITLES.en, description: DESCRIPTIONS.en },
    ar: { title: TITLES.ar, description: DESCRIPTIONS.ar },
  },
  placement: {
    en: {
      title: "Spoken Arabic Placement Quiz for Beginners",
      description:
        "Take a two-minute placement quiz to find your level for in-person or online spoken Arabic classes, then enroll on WhatsApp.",
    },
    ar: {
      title: "اختبار تحديد مستوى العربية المحكية",
      description:
        "اختبار دقيقتين لغير الناطقين بالعربية. اعرف إن كان المبتدئ أو المتوسط مناسباً — ثم سجّل عبر واتساب.",
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy",
      description:
        "How Arab Pro Academy collects and uses enrollment details for spoken Arabic classes.",
    },
    ar: {
      title: "سياسة الخصوصية",
      description: "كيف تجمع أكاديمية عرب برو بيانات التسجيل لدورات العربية المحكية وتستخدمها.",
    },
  },
  terms: {
    en: {
      title: "Terms",
      description:
        "Enrollment, fees, and fluency guarantee for spoken Arabic classes at Arab Pro Academy.",
    },
    ar: {
      title: "الشروط",
      description: "التسجيل والرسوم وضمان الطلاقة لدورات العربية المحكية في أكاديمية عرب برو.",
    },
  },
  verify: {
    en: {
      title: "Verify Arabic Course Certificate",
      description:
        "Confirm a spoken Arabic certificate issued by Arab Pro Academy.",
    },
    ar: {
      title: "التحقق من شهادة دورة العربية",
      description: "تأكيد شهادة العربية المحكية الصادرة عن أكاديمية عرب برو.",
    },
  },
  spokenArabic: {
    en: {
      title: "Spoken Arabic Classes for Expats",
      description:
        "Practise spoken Arabic in small groups, in person or live online. Enroll on WhatsApp.",
    },
    ar: {
      title: "دورة العربية المحكية للمقيمين",
      description:
        "تدرّب على المحادثة بالعربية في دفعات صغيرة، حضورياً أو عبر الإنترنت مباشرة. التسجيل عبر واتساب.",
    },
  },
  crashCourse: {
    en: {
      title: "Arabic Crash Course | 3-Month Intensive",
      description:
        "Learn conversational Arabic in an intensive course that meets three days a week for three months. Enroll on WhatsApp.",
    },
    ar: {
      title: "دورة عربية مكثفة | 3 أشهر",
      description:
        "دورة مكثفة في العربية المحكية، ثلاثة أيام أسبوعياً لمدة ثلاثة أشهر. التسجيل عبر واتساب.",
    },
  },
  learnFast: {
    en: {
      title: "Learn Arabic Fast | Spoken Arabic Course",
      description:
        "Learn spoken Arabic for everyday life and work in a three-month beginner course, in person or live online. Enroll on WhatsApp.",
    },
    ar: {
      title: "تعلّم العربية بسرعة | دورة محكية",
      description:
        "تعلّم المحادثة بالعربية للحياة اليومية والعمل في مسار للمبتدئين مدّته ثلاثة أشهر، حضورياً أو عبر الإنترنت مباشرة. التسجيل عبر واتساب.",
    },
  },
  expats: {
    en: {
      title: "Arabic Classes for Expats | English Support",
      description:
        "Spoken Arabic with English support for expats. Practise conversations for daily life, clinic visits, and work. Enroll on WhatsApp.",
    },
    ar: {
      title: "دورة عربية للمقيمين مع دعم بالإنجليزية",
      description:
        "عربية محكية للمقيمين مع دعم بالإنجليزية. تدرّب على محادثات الحياة اليومية وزيارات العيادة والعمل. التسجيل عبر واتساب.",
    },
  },
  onlineArabic: {
    en: {
      title: "Live Online Spoken Arabic Classes",
      description:
        "Practise spoken Arabic in live online classes for beginner and intermediate learners. Enroll on WhatsApp.",
    },
    ar: {
      title: "دورة عربية محكية أونلاين مباشرة",
      description:
        "تدرّب على العربية المحكية في حصص مباشرة عبر الإنترنت للمستويين المبتدئ والمتوسط. التسجيل عبر واتساب.",
    },
  },
}

const PATH_BY_PAGE: Record<PageKey, string> = {
  home: "/",
  placement: "/placement",
  privacy: "/privacy",
  terms: "/terms",
  verify: "/verify",
  spokenArabic: "/spoken-arabic",
  crashCourse: "/arabic-crash-course",
  learnFast: "/learn-arabic-fast",
  expats: "/arabic-for-expats",
  onlineArabic: "/online-arabic",
}

export function buildPageMetadata(
  page: PageKey,
  locale: Locale,
  extraPath?: string,
): Metadata {
  const copy = PAGE_COPY[page][locale]
  const path = extraPath || PATH_BY_PAGE[page]
  const url = localizedUrl(path, locale)

  return {
    metadataBase: new URL(SITE_URL),
    title: copy.title,
    description: copy.description,
    keywords: SEO_KEYWORDS,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "education",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    verification: trackingIds().googleVerification
      ? { google: trackingIds().googleVerification }
      : undefined,
    alternates: {
      canonical: url,
      languages: languageAlternates(path === "/verify" ? "/verify" : path),
    },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: copy.title,
      description: copy.description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Spoken Arabic crash course for expats",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
    },
  }
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "أكاديمية عرب برو",
    url: SITE_URL,
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    description: DESCRIPTIONS.en,
    inLanguage: ["en", "ar"],
    knowsAbout: [
      "Spoken Arabic crash course",
      "Conversational Arabic for expats",
      "In-person Arabic classes",
      "Live online Arabic classes",
    ],
    audience: {
      "@type": "Audience",
      audienceType:
        "Expats and other non-native speakers learning spoken Arabic",
    },
    priceRange: "SAR",
    currenciesAccepted: "SAR",
    paymentAccepted: "Cash, Bank transfer, WhatsApp enrollment",
    openingHours: "Mo-Su 09:00-21:00",
  }
}

export function courseJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Spoken Arabic Crash Course for Expats",
    description:
      "Three-month intensive spoken Arabic course for non-native speakers, available in person or live online.",
    url: SITE_URL,
    inLanguage: "ar",
    availableLanguage: ["en", "ar"],
    educationalLevel: "Beginner to Intermediate",
    teaches: "Everyday spoken Arabic conversation",
    provider: { "@id": `${SITE_URL}/#organization` },
    offers: [
      {
        "@type": "Offer",
        name: "3-Month Spoken Arabic Crash Course",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/arabic-crash-course`,
      },
      {
        "@type": "Offer",
        name: "Monthly Spoken Arabic Package",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#pricing`,
      },
    ],
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        name: "In-person spoken Arabic",
        courseMode: "Onsite",
        location: {
          "@type": "Place",
          name: "Arab Pro Academy",
        },
      },
      {
        "@type": "CourseInstance",
        name: "Live online spoken Arabic",
        courseMode: "Online",
      },
    ],
  }
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  }
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: Locale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: localizedUrl(item.path, locale),
    })),
  }
}
