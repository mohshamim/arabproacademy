import type { Locale } from "@/lib/locale"

export const LANDING_SLUGS = [
  "spoken-arabic",
  "arabic-crash-course",
  "learn-arabic-fast",
  "arabic-for-expats",
  "online-arabic",
] as const

export type LandingSlug = (typeof LANDING_SLUGS)[number]

export type LandingCopy = {
  eyebrow: string
  h1: string
  h1Gold: string
  lead: string
  points: { title: string; body: string }[]
  whoTitle: string
  who: string[]
  faqs: { q: string; a: string }[]
  waMessage: string
  cta: string
  secondary: string
}

export const LANDINGS: Record<LandingSlug, Record<Locale, LandingCopy>> = {
  "spoken-arabic": {
    en: {
      eyebrow: "In-person classes · Live online",
      h1: "Spoken Arabic classes",
      h1Gold: "for everyday life",
      lead: "Conversational Arabic for expats who need to speak at work, in taxis, and at the supermarket. Join a small group in person or learn live online with the same teachers.",
      points: [
        {
          title: "Spoken first, not MSA textbooks",
          body: "You practise everyday Arabic for greetings, prices, directions, clinic visits, and office small talk.",
        },
        {
          title: "Built for non-native speakers",
          body: "Classes include support in English. Most students start from zero.",
        },
        {
          title: "In-person and live online classes",
          body: "Follow the same three-month course in person or live online.",
        },
      ],
      whoTitle: "This course fits you if",
      who: [
        "You need Arabic for daily life",
        "You are an expat learning Arabic as an additional language",
        "You want conversation, not university-style fus'ha",
        "You can attend 3 days a week, in person or live online",
      ],
      faqs: [
        {
          q: "Is this spoken Arabic or Modern Standard Arabic?",
          a: "We focus on speaking and listening for everyday conversations. You will also learn to recognize common signs and formal phrases.",
        },
        {
          q: "Where are in-person classes?",
          a: "At Arab Pro Academy. Message us on WhatsApp for the next batch time and classroom details.",
        },
        {
          q: "Can complete beginners join?",
          a: "Yes. Most students start from zero. We place you with a 2-minute quiz or a short WhatsApp voice chat.",
        },
      ],
      waMessage:
        "Hi, I want spoken Arabic classes. Please share the next batch and fees.",
      cta: "WhatsApp to enroll",
      secondary: "Take the 2-minute placement quiz",
    },
    ar: {
      eyebrow: "حصص حضورية · أونلاين مباشر",
      h1: "دورة العربية المحكية",
      h1Gold: "للحياة اليومية",
      lead: "عربية محكية للمقيمين تُستخدم في العمل وسيارات الأجرة والأسواق. تعلّم في دفعات صغيرة حضورياً أو أونلاين مباشرة مع المعلمين أنفسهم.",
      points: [
        {
          title: "محادثة أولاً لا كتب الفصحى",
          body: "تتدرّب على العربية اليومية في التحية والسؤال عن الأسعار والاتجاهات وزيارة العيادة والحديث في المكتب.",
        },
        {
          title: "لغير الناطقين بالعربية",
          body: "نقدّم الدعم بالإنجليزية في الحصص. يبدأ معظم الطلاب من الصفر.",
        },
        {
          title: "دفعات حضورية وأونلاين",
          body: "تابع المسار نفسه لمدة ثلاثة أشهر حضورياً أو عبر الإنترنت مباشرة.",
        },
      ],
      whoTitle: "هذه الدورة تناسبك إذا",
      who: [
        "تحتاج العربية في حياتك اليومية",
        "كنت مقيماً وتتعلّم العربية كلغة إضافية",
        "تريد المحادثة لا الفصحى الجامعية",
        "تستطيع 3 أيام في الأسبوع حضورياً أو أونلاين",
      ],
      faqs: [
        {
          q: "هل هي محكية أم فصحى؟",
          a: "نركّز على التحدث والاستماع في المحادثات اليومية. ستتعلّم أيضاً فهم اللافتات والعبارات الرسمية الشائعة.",
        },
        {
          q: "أين الحصص الحضورية؟",
          a: "في أكاديمية عرب برو. راسلنا على واتساب لمعرفة موعد الدفعة القادمة وموقع الصف.",
        },
        {
          q: "هل يقبل المبتدئ تماماً؟",
          a: "نعم. يبدأ معظم الطلاب من الصفر. نحدّد مستواك باختبار دقيقتين أو مكالمة واتساب قصيرة.",
        },
      ],
      waMessage: "مرحباً، أرغب بدورة العربية المحكية. أرسلوا موعد الدفعة والرسوم.",
      cta: "سجّل عبر واتساب",
      secondary: "اختبار تحديد المستوى خلال دقيقتين",
    },
  },
  "arabic-crash-course": {
    en: {
      eyebrow: "3 days a week · 3-month intensive",
      h1: "Arabic crash course",
      h1Gold: "in three months",
      lead: "A short, intensive spoken-Arabic path for expats who need results this quarter — not a two-year diploma. Three live classes a week, small batches, recordings if you miss a day. Most students pick the 3-month package.",
      points: [
        {
          title: "Crash pace, still structured",
          body: "Week-by-week: sounds and greetings → markets and taxis → workplace calls. No filler modules.",
        },
        {
          title: "Three months to conversation",
          body: "The 3-month package is the full crash path. Enquire on WhatsApp for current fees versus paying monthly.",
        },
        {
          title: "Intensive in-person classes",
          body: "Classroom speaking time beats apps. Live online uses the same teachers if you cannot commute.",
        },
      ],
      whoTitle: "Pick the crash course if",
      who: [
        "You need to speak Arabic for a job or family move this year",
        "You can commit 3 days a week for 12 weeks",
        "You already tried Duolingo or YouTube and stalled",
        "You want a certificate after the intensive, not after years",
      ],
      faqs: [
        {
          q: "How intensive is the crash course?",
          a: "Three classes a week for three months, plus WhatsApp practice. It is a job-friendly intensive, not an all-day bootcamp.",
        },
        {
          q: "Is the monthly plan a crash course too?",
          a: "Monthly is a one-month try-out. Fluency still needs the full 3-month crash path — enquire on WhatsApp and we will share both fees.",
        },
        {
          q: "What if I miss a week?",
          a: "Sessions are recorded. The WhatsApp group and a make-up slot help you catch the speaking drills.",
        },
      ],
      waMessage:
        "Hi, I want the 3-month Arabic crash course. Please share the next start date.",
      cta: "Reserve the crash course on WhatsApp",
      secondary: "Compare monthly vs 3-month packages",
    },
    ar: {
      eyebrow: "3 أيام أسبوعياً · مكثّف 3 أشهر",
      h1: "دورة عربية مكثفة",
      h1Gold: "في ثلاثة أشهر",
      lead: "مسار محكي قصير للمقيمين الذين يحتاجون نتيجة هذا الربع — لا دبلوما لسنتين. ثلاث حصص مباشرة أسبوعياً، دفعات صغيرة، وتسجيل إن غبت. معظم الطلاب يختارون باقة 3 أشهر.",
      points: [
        {
          title: "إيقاع مكثّف ومنظّم",
          body: "أسبوعياً: الأصوات والتحية → السوق والتاكسي → مكالمات العمل. بلا حشو.",
        },
        {
          title: "ثلاثة أشهر للمحادثة",
          body: "باقة 3 أشهر هي المسار المكثّف الكامل. استفسر عبر واتساب عن الرسوم الحالية مقابل الدفع الشهري.",
        },
        {
          title: "حصص حضورية مكثفة",
          body: "الكلام في الصف أقوى من التطبيقات. الأونلاين بنفس المعلمين إن تعذّر الحضور.",
        },
      ],
      whoTitle: "اختر المكثّف إذا",
      who: [
        "تحتاج العربية لوظيفة أو انتقال عائلي هذا العام",
        "تستطيع 3 أيام أسبوعياً لمدة 12 أسبوعاً",
        "جرّبت يوتيوب أو التطبيقات وتوقفت",
        "تريد شهادة بعد المكثّف لا بعد سنوات",
      ],
      faqs: [
        {
          q: "ما مدى كثافة الدورة؟",
          a: "ثلاث حصص أسبوعياً لثلاثة أشهر مع تدريب واتساب. مكثّف يناسب الموظفين، لا معسكراً طوال اليوم.",
        },
        {
          q: "هل الشهري مكثّف أيضاً؟",
          a: "الشهري لتجربة شهر. الطلاقة تحتاج مسار 3 أشهر — استفسر عبر واتساب وسنرسل رسوم الخيارين.",
        },
        {
          q: "ماذا لو غبت أسبوعاً؟",
          a: "الحصص مسجّلة. مجموعة واتساب وحصة تعويضية تعيدان تمارين الكلام.",
        },
      ],
      waMessage:
        "مرحباً، أرغب بالدورة المكثفة لمدة ثلاثة أشهر. أرسلوا تاريخ البداية القادم.",
      cta: "احجز المكثّف عبر واتساب",
      secondary: "قارن الباقة الشهرية وباقة 3 أشهر",
    },
  },
  "learn-arabic-fast": {
    en: {
      eyebrow: "Quick spoken Arabic · Beginner-friendly",
      h1: "Learn Arabic fast",
      h1Gold: "for daily conversation",
      lead: "A course for beginners who need practical phrases in the first few weeks and want to build confidence in conversation over three months. Join in person or live online.",
      points: [
        {
          title: "Speed comes from speaking hours",
          body: "You talk every class. Homework is voice notes on WhatsApp, not 40-page grammar PDFs.",
        },
        {
          title: "Beginner to daily life, then work",
          body: "Month 1: greetings, numbers, taxis. Month 2: shopping and appointments. Month 3: office and phone calls.",
        },
        {
          title: "Faster than apps, lighter than university",
          body: "New batches start when a small group fills.",
        },
      ],
      whoTitle: "For people who say “I need Arabic quickly”",
      who: [
        "New arrivals who need practical Arabic",
        "Professionals with a promotion or client-facing role",
        "Spouses who handle school, drivers, and clinics",
        "Anyone who wasted a year on apps and wants a deadline",
      ],
      faqs: [
        {
          q: "How fast will I speak?",
          a: "Most beginners use greetings and shopping phrases within the first weeks. Holding a short everyday conversation is the 3-month target — not native-level fluency.",
        },
        {
          q: "Is “learn Arabic fast” realistic?",
          a: "Yes for spoken survival and work small-talk if you attend and practise. No course makes you a news anchor in 30 days. We do not sell that.",
        },
        {
          q: "Do you offer a one-week crash only?",
          a: "Our intensive is the 3-month, 3-days-a-week path. Message WhatsApp if you only have a short stay — we will say honestly if a batch can help.",
        },
      ],
      waMessage:
        "Hi, I want to learn spoken Arabic quickly. I am a beginner. Please share the next batch details.",
      cta: "Start the quick track on WhatsApp",
      secondary: "See if you are beginner or intermediate",
    },
    ar: {
      eyebrow: "عربية محكية سريعة · للمبتدئين",
      h1: "تعلّم العربية بسرعة",
      h1Gold: "للمحادثة اليومية",
      lead: "مسار للمبتدئين لتعلّم عبارات عملية خلال أسابيع والتحدث بثقة خلال نحو ثلاثة أشهر. انضم حضورياً أو عبر الإنترنت مباشرة.",
      points: [
        {
          title: "السرعة من ساعات الكلام",
          body: "تتكلم في كل حصة. الواجب ملاحظات صوتية على واتساب لا ملفات نحو طويلة.",
        },
        {
          title: "من المبتدئ إلى العمل",
          body: "الشهر 1: تحية وأرقام وتاكسي. الشهر 2: تسوق ومواعيد. الشهر 3: مكتب ومكالمات.",
        },
        {
          title: "أسرع من التطبيقات وأخف من الجامعة",
          body: "تبدأ الدفعات الجديدة عند اكتمال مجموعة صغيرة.",
        },
      ],
      whoTitle: "لمن يقول «أحتاج العربية بسرعة»",
      who: [
        "مقيمون جدد يحتاجون العربية في حياتهم اليومية",
        "مهنيون في دور يواجه العملاء",
        "أزواج يتولون المدرسة والسائق والعيادة",
        "من ضيّع عاماً على التطبيقات ويريد موعداً نهائياً",
      ],
      faqs: [
        {
          q: "متى أتكلم؟",
          a: "معظم المبتدئين يستخدمون التحية وجمل السوق في الأسابيع الأولى. محادثة يومية قصيرة هدف 3 أشهر — ليست طلاقة أهل اللغة.",
        },
        {
          q: "هل «تعلّم سريع» واقعي؟",
          a: "نعم للبقاء اليومي وحديث العمل إن حضرت وتدرّبت. لا دورة تجعلك مذيعاً في 30 يوماً. لا نبيع ذلك.",
        },
        {
          q: "هل لديكم مكثّف لأسبوع واحد فقط؟",
          a: "مكثّفنا مسار 3 أشهر و3 أيام أسبوعياً. راسل واتساب إن إقامتك قصيرة — نقول بصراحة إن كانت دفعة تفيدك.",
        },
      ],
      waMessage:
        "مرحباً، أريد تعلّم العربية المحكية بسرعة. أنا مبتدئ. أرسلوا تفاصيل الدفعة القادمة.",
      cta: "ابدأ المسار السريع عبر واتساب",
      secondary: "اعرف إن كنت مبتدئاً أو متوسطاً",
    },
  },
  "arabic-for-expats": {
    en: {
      eyebrow: "Spoken Arabic for non-native speakers",
      h1: "Arabic for expats",
      h1Gold: "for everyday conversations",
      lead: "Spoken Arabic with support in English for people who did not grow up speaking Arabic. Practise the conversations you need at work, at the hospital, and with neighbours.",
      points: [
        {
          title: "You will not be the only non-Arab in class",
          body: "Batches are built for expats. Teachers explain in simple English, then lock the hour on speaking Arabic.",
        },
        {
          title: "Arabic for everyday situations",
          body: "Practise phrases for shopping, appointments, and polite conversations at work.",
        },
        {
          title: "The same course for family members online",
          body: "They can follow the same curriculum live online while you attend in person.",
        },
      ],
      whoTitle: "Made for non-native speakers",
      who: [
        "Professionals and families who need Arabic for daily life",
        "Healthcare and office staff who need Arabic at work",
        "New arrivals looking for conversational Arabic classes",
        "Anyone tired of MSA YouTube aimed at Arab school kids",
      ],
      faqs: [
        {
          q: "Do I need to read Arabic first?",
          a: "No. We start with sounds and speech. Reading comes in once you can already say the words you see.",
        },
        {
          q: "Are classes mixed nationalities?",
          a: "Yes. The common language in the room is English plus the Arabic you are learning. That is the point.",
        },
        {
          q: "Can my family join online?",
          a: "Yes — live online with the same teachers. Enrollment is still WhatsApp, no long checkout.",
        },
      ],
      waMessage:
        "Hi, I am an expat looking for spoken Arabic classes for non-native speakers. Please share the upcoming batches.",
      cta: "Ask about expat classes on WhatsApp",
      secondary: "View online course levels",
    },
    ar: {
      eyebrow: "عربية محكية لغير الناطقين بها",
      h1: "العربية للمقيمين",
      h1Gold: "للمحادثات اليومية",
      lead: "عربية محكية مع دعم بالإنجليزية لمن لم ينشأ على اللغة. تدرّب على المحادثات التي تحتاجها في العمل والمستشفى ومع الجيران.",
      points: [
        {
          title: "لن تكون غير العربي الوحيد",
          body: "الدفعات للمقيمين. المعلمون يشرحون بإنجليزية بسيطة ثم يثبّتون الساعة على الكلام بالعربية.",
        },
        {
          title: "العربية في المواقف اليومية",
          body: "تدرّب على عبارات التسوّق وحجز المواعيد والحديث بلباقة في العمل.",
        },
        {
          title: "نفس الدورة لأفراد العائلة أونلاين",
          body: "يمكنهم متابعة المنهج نفسه عبر الإنترنت مباشرة بينما تحضر الحصص في الصف.",
        },
      ],
      whoTitle: "لغير الناطقين بالعربية",
      who: [
        "مهنيون وعائلات يحتاجون العربية في الحياة اليومية",
        "عاملون في العيادات والمكاتب يحتاجون العربية في العمل",
        "مقيمون جدد يبحثون عن دورة محادثة بالعربية",
        "من ملّ يوتيوب الفصحى الموجّه لأطفال عرب",
      ],
      faqs: [
        {
          q: "هل يجب أن أقرأ العربية أولاً؟",
          a: "لا. نبدأ بالأصوات والكلام. القراءة تأتي بعد أن تقول الكلمات التي تراها.",
        },
        {
          q: "هل الصفوف مختلطة الجنسيات؟",
          a: "نعم. لغة الغرفة المشتركة الإنجليزية إضافة للعربية التي تتعلمها. هذا هو المقصود.",
        },
        {
          q: "هل يمكن لعائلتي الانضمام أونلاين؟",
          a: "نعم — أونلاين مباشر بنفس المعلمين. التسجيل عبر واتساب.",
        },
      ],
      waMessage:
        "مرحباً، أنا مقيم وأريد دورة عربية محكية لغير الناطقين بها. أرسلوا مواعيد الدفعات.",
      cta: "اسأل عن حصص المقيمين عبر واتساب",
      secondary: "اطّلع على مستويات الدورات أونلاين",
    },
  },
  "online-arabic": {
    en: {
      eyebrow: "Live online · Beginner and Intermediate",
      h1: "Online spoken Arabic",
      h1Gold: "with live instruction",
      lead: "Learn spoken Arabic over video with the same teachers and curriculum as our in-person classes.",
      points: [
        {
          title: "Live, not a pre-recorded dump",
          body: "Choose a live Beginner or Intermediate course or take the full three-month intensive course from home. Ask us for current fees.",
        },
        {
          title: "English support during class",
          body: "Practise everyday Arabic conversation. Teachers can help in English when needed.",
        },
        {
          title: "Recordings + WhatsApp group",
          body: "Miss a live hour because of shift work — watch the recording and send a voice note the same day.",
        },
      ],
      whoTitle: "Join online if you are",
      who: [
        "Unable to attend in person",
        "Looking for a live beginner or intermediate course",
        "Interested in practising conversation with a teacher",
        "Prefer to study from home after work",
      ],
      faqs: [
        {
          q: "Is the online course the same as the in-person crash course?",
          a: "Same teachers and spoken-first method. In-person has more room energy. Online 8-week levels are a lighter weekly load; ask WhatsApp which batch matches your deadline.",
        },
        {
          q: "What internet do I need?",
          a: "A phone or laptop and a stable connection. We use a simple video link — no campus login maze.",
        },
        {
          q: "Can I switch to in-person later?",
          a: "Yes. Contact admissions on WhatsApp to arrange a place in an in-person batch.",
        },
      ],
      waMessage:
        "Hi, I want live online spoken Arabic classes. Please share the beginner and intermediate options.",
      cta: "Enroll online on WhatsApp",
      secondary: "See beginner vs intermediate levels",
    },
    ar: {
      eyebrow: "أونلاين مباشر · مبتدئ ومتوسط",
      h1: "عربية محكية أونلاين",
      h1Gold: "مع معلمين في حصص مباشرة",
      lead: "تعلّم العربية المحكية عبر الفيديو مع معلمي الحصص الحضورية وبالمنهج نفسه.",
      points: [
        {
          title: "مباشر لا تسجيلات مكدّسة",
          body: "اختر مستوى المبتدئ أو المتوسط عبر الإنترنت، أو تابع المسار المكثف لثلاثة أشهر من المنزل. استفسر عن الرسوم الحالية.",
        },
        {
          title: "دعم بالإنجليزية أثناء الحصص",
          body: "تدرّب على المحادثات اليومية بالعربية. يساعدك المعلمون بالإنجليزية عند الحاجة.",
        },
        {
          title: "تسجيلات ومجموعة واتساب",
          body: "فاتتك ساعة بسبب الشفت — شاهد التسجيل وأرسل مذكرة صوتية في نفس اليوم.",
        },
      ],
      whoTitle: "انضم أونلاين إذا كنت",
      who: [
        "لا تستطيع حضور الحصص في الصف",
        "تبحث عن دورة مباشرة للمبتدئين أو للمستوى المتوسط",
        "تريد التدرّب على المحادثة مع معلم",
        "تفضّل الدراسة من المنزل بعد العمل",
      ],
      faqs: [
        {
          q: "هل الدورة أونلاين مثل الدورة المكثفة الحضورية؟",
          a: "نفس المعلمون ومنهج المحادثة. الحضوري فيه طاقة الصف. مستويات 8 أسابيع أخف أسبوعياً — اسأل واتساب أي دفعة تناسب مهلتك.",
        },
        {
          q: "ما الإنترنت المطلوب؟",
          a: "جوال أو لابتوب واتصال مستقر. رابط فيديو بسيط — بلا متاهة تسجيل جامعي.",
        },
        {
          q: "هل أنتقل للحضوري لاحقاً؟",
          a: "نعم. تواصل مع فريق القبول عبر واتساب للانضمام إلى دفعة حضورية.",
        },
      ],
      waMessage:
        "مرحباً، أريد حصص العربية المحكية أونلاين مباشرة. أرسلوا خيارات المبتدئ والمتوسط.",
      cta: "سجّل أونلاين عبر واتساب",
      secondary: "شاهد مستوى المبتدئ والمتوسط",
    },
  },
}

export const LANDING_NAV: { slug: LandingSlug; en: string; ar: string }[] = [
  { slug: "spoken-arabic", en: "Spoken Arabic", ar: "العربية المحكية" },
  { slug: "arabic-crash-course", en: "Crash course", ar: "دورة مكثفة" },
  { slug: "learn-arabic-fast", en: "Learn Arabic fast", ar: "تعلّم بسرعة" },
  { slug: "arabic-for-expats", en: "For expats", ar: "للمقيمين" },
  { slug: "online-arabic", en: "Online Arabic", ar: "العربية أونلاين" },
]
