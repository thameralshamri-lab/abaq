// اللغات: العربية في الجذر (/) والإنجليزية تحت /en/.
import { site } from "./site.config";

export type Lang = "ar" | "en";
export const LANGS: Lang[] = ["ar", "en"];

export function getLang(url: URL): Lang {
  return url.pathname === "/en" || url.pathname.startsWith("/en/") ? "en" : "ar";
}

/** يحوّل مساراً عربياً مثل /products/ إلى مسار اللغة المطلوبة. */
export function localize(path: string, lang: Lang): string {
  return lang === "en" ? `/en${path}` : path;
}

/** مسار الصفحة نفسها باللغة الأخرى. */
export function counterpart(url: URL): string {
  const p = url.pathname;
  return getLang(url) === "en" ? p.replace(/^\/en(?=\/|$)/, "") || "/" : `/en${p}`;
}

export const dir = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

export function siteText(lang: Lang) {
  return lang === "en"
    ? { name: site.nameEn, tagline: site.taglineEn, description: site.descriptionEn }
    : { name: site.name, tagline: site.tagline, description: site.description };
}

// أسماء المتاجر بالإنجليزية لزر الشراء في الصفحات الإنجليزية.
const STORE_EN: Record<string, string> = {
  أمازون: "Amazon",
  نون: "noon",
  نمشي: "Namshi",
  ميلورا: "Melora",
  "نايس ون": "NiceOne",
  "جولدن سنت": "Golden Scent",
  سيفورا: "Sephora",
};
export const storeName = (store: string, lang: Lang) => (lang === "en" ? STORE_EN[store] ?? store : store);

export const ui = {
  ar: {
    skip: "تخطَّ إلى المحتوى",
    construction: "تحت الإنشاء",
    home: "الرئيسية",
    homeLabel: "الصفحة الرئيسية",
    mainNav: "القائمة الرئيسية",
    products: "المنتجات",
    reviews: "المراجعات",
    compare: "المقارنات",
    methodology: "كيف نقيّم",
    methodologyFull: "منهجية المراجعة",
    about: "من نحن",
    disclosure: "إفصاح العمولة",
    privacy: "سياسة الخصوصية",
    contact: "تواصل معنا",
    switchLang: "English",
    switchLangLabel: "Switch to English",
    browse: "تصفّح",
    aboutSite: "عن الموقع",
    disclosureBar: (name: string) =>
      `${name} موقع مستقل. قد نحصل على عمولة عند الشراء عبر بعض روابطنا دون أي تكلفة إضافية عليك.`,
    readDisclosure: "اقرأ الإفصاح",
    footerDisclosure:
      "يحتوي هذا الموقع على روابط تسويق بالعمولة (أفلييت). عند الشراء عبرها قد نحصل على عمولة من المتجر دون أن يتغيّر السعر عليك. لا تؤثر العمولة على تقييماتنا، ولا نقبل مقابلاً لنشر مراجعة إيجابية.",
    footerPrices:
      "الأسعار والتوفّر يتغيّران باستمرار، فتحقق منهما في المتجر قبل الشراء. المحتوى لأغراض المعلومات العامة ولا يُغني عن استشارة طبيب الجلدية عند وجود حالة جلدية أو حساسية.",
    rights: "جميع الحقوق محفوظة. أسماء المنتجات والعلامات التجارية ملك لأصحابها.",
    disclosureLabel: "إفصاح",
    // أزرار وشارات
    checkPriceAt: (store: string) => `تحقق من السعر في ${store}`,
    checkPrice: "تحقق من السعر والتوفّر",
    linkSoon: "رابط الشراء قريباً",
    affiliateSr: " (رابط أفلييت، يفتح في نافذة جديدة)",
    bestseller: "الأكثر مبيعاً",
    pick: "اختيار النخبة",
    readReview: "اقرأ المراجعة",
    readFullReview: "اقرأ المراجعة الكاملة",
    // صناديق الإفصاح
    pageDisclosure: "تحتوي هذه الصفحة على روابط أفلييت. إن اشتريت عبرها قد نحصل على عمولة دون أي تكلفة إضافية عليك.",
    details: "التفاصيل",
    basisLabel: "طبيعة المراجعة",
    basisResearch:
      "مراجعة بحثية مبنية على المكونات والمعلومات المعلنة من الشركة المصنّعة ومعرفتنا بفئة المنتج، ولم نجرّب المنتج بأنفسنا بعد.",
    basisPersonal: "جرّبنا هذا المنتج بأنفسنا واشتريناه على حسابنا.",
    researchReview: "مراجعة بحثية",
    researchCompare: "مقارنة بحثية",
    personal: "تجربة شخصية",
    faq: "أسئلة شائعة",
    published: "نُشرت في",
    updated: "آخر تحديث",
    breadcrumbs: "مسار التصفح",
    crumbSep: "‹",
    // صفحة المراجعة
    quickSummary: "الخلاصة السريعة",
    suitsYou: "يناسبك إذا",
    notForYou: "قد لا يناسبك إذا",
    priceNote: "السعر يتغيّر بين المتاجر وفي العروض، فتحقق منه وقت الشراء.",
    prosCons: "الإيجابيات والسلبيات",
    pros: "الإيجابيات",
    cons: "السلبيات",
    decided: "قررت؟",
    // صفحة المقارنة
    vs: "ضد",
    atAGlance: "المقارنة باختصار",
    criterion: "المعيار",
    verdict: "الحكم: أيهما تختار؟",
    chooseIf: (name: string) => `اختر ${name} إذا`,
    // الرئيسية
    categories: "الأقسام",
    soon: "قريباً",
    allProducts: "كل المنتجات",
    allReviews: "كل المراجعات",
    allComparisons: "كل المقارنات",
    picks: "اختيارات النخبة",
    latestReviews: "أحدث المراجعات",
    comparisons: "مقارنات",
    whyTrust: (name: string) => `لماذا تثق في ${name}؟`,
    why: [
      ["نذكر السلبيات دائماً.", "لا يوجد منتج يناسب الجميع، وكل مراجعة فيها قسم «قد لا يناسبك إذا»."],
      ["نوضّح مصدر رأينا.", "نكتب على كل مراجعة إن كانت تجربة شخصية أو مراجعة بحثية."],
      ["نفصح عن العمولة.", "بعض روابطنا روابط أفلييت، ولا نقبل مقابلاً لتحسين تقييم."],
      ["نختار بدل أن نعرض كل شيء.", "نجمع لك أفضل المنتجات في مكان واحد، فلا تضيع وقتك في البحث بين المتاجر."],
      ["نكتب للسوق السعودي.", "نراعي الحرارة والرطوبة والمناسبات والذوق المحلي."],
    ],
    readMethodology: "اقرأ منهجية المراجعة كاملة",
    // صفحة المنتجات
    productsTitle: "المنتجات المختارة",
    productsDescription: (name: string) =>
      `منتجات عطور وتجميل وعناية بالبشرة اختارها ${name}، مع جملة توضّح لمن يناسب كل منتج ورابط للمراجعة الكاملة إن وُجدت.`,
    productsIntro:
      "اخترنا لك منتجات معروفة ومطلوبة في السوق السعودي، مع جملة قصيرة توضّح لمن يناسب كل منها، حتى لا تضيع وقتك في البحث بين المتاجر. شارة «اختيار النخبة» تعني أننا كتبنا للمنتج مراجعة كاملة بالإيجابيات والسلبيات، وشارة «الأكثر مبيعاً» تعني أنه كان ضمن قائمة الأكثر مبيعاً في المتجر وقت إضافته.",
    productsDisclosure:
      "أزرار الشراء روابط أفلييت، فإن اشتريت عبرها قد نحصل على عمولة دون أي تكلفة إضافية عليك. وجود المنتج هنا لا يعني أننا جرّبناه.",
    sections: "الأقسام",
    // فهرس المراجعات والمقارنات
    reviewsDescription:
      "مراجعات عربية مستقلة لعطور ومنتجات تجميل وعناية بالبشرة، مع الإيجابيات والسلبيات ولمن يناسب كل منتج.",
    reviewsIntroA: "كل مراجعة توضّح لمن يناسب المنتج ولمن لا يناسب، مع إيجابياته وسلبياته. نكتب على كل مراجعة إن كانت",
    reviewsIntroB: "أو",
    reviewsIntroC: "، وتفاصيل ذلك في",
    compareDescription:
      "مقارنات مباشرة بين عطور ومنتجات تجميل متقاربة، بمعايير واضحة وحكم صريح يساعدك على الاختيار.",
    compareIntro: "محتار بين منتجين؟ نقارن بينهما بالمعايير نفسها، ثم نقول لك بوضوح متى تختار كل واحد منهما.",
  },
  en: {
    skip: "Skip to content",
    construction: "Under construction",
    home: "Home",
    homeLabel: "Home page",
    mainNav: "Main menu",
    products: "Products",
    reviews: "Reviews",
    compare: "Comparisons",
    methodology: "How we review",
    methodologyFull: "Review methodology",
    about: "About",
    disclosure: "Affiliate disclosure",
    privacy: "Privacy policy",
    contact: "Contact",
    switchLang: "العربية",
    switchLangLabel: "التبديل إلى العربية",
    browse: "Browse",
    aboutSite: "About the site",
    disclosureBar: (name: string) =>
      `${name} is independent. We may earn a commission when you buy through some of our links, at no extra cost to you.`,
    readDisclosure: "Read the disclosure",
    footerDisclosure:
      "This site contains affiliate links. If you buy through them we may earn a commission from the store, and the price you pay does not change. Commissions never affect our ratings, and we do not accept payment for positive reviews.",
    footerPrices:
      "Prices and availability change constantly, so check them at the store before you buy. This content is general information and is not a substitute for seeing a dermatologist about a skin condition or allergy.",
    rights: "All rights reserved. Product names and trademarks belong to their owners.",
    disclosureLabel: "Disclosure",
    checkPriceAt: (store: string) => `Check the price at ${store}`,
    checkPrice: "Check price and availability",
    linkSoon: "Buy link coming soon",
    affiliateSr: " (affiliate link, opens in a new window)",
    bestseller: "Bestseller",
    pick: "Editor's pick",
    readReview: "Read the review",
    readFullReview: "Read the full review",
    pageDisclosure: "This page contains affiliate links. If you buy through them we may earn a commission, at no extra cost to you.",
    details: "Details",
    basisLabel: "About this review",
    basisResearch:
      "A research-based review built on the ingredients, the manufacturer's published information and our knowledge of the category. We have not tried this product ourselves yet.",
    basisPersonal: "We tried this product ourselves and bought it with our own money.",
    researchReview: "Research-based review",
    researchCompare: "Research-based comparison",
    personal: "Hands-on",
    faq: "FAQ",
    published: "Published",
    updated: "Updated",
    breadcrumbs: "Breadcrumbs",
    crumbSep: "›",
    quickSummary: "The short version",
    suitsYou: "Good for you if",
    notForYou: "Maybe not for you if",
    priceNote: "Prices vary between stores and sales, so check at the time of purchase.",
    prosCons: "Pros and cons",
    pros: "Pros",
    cons: "Cons",
    decided: "Decided?",
    vs: "vs",
    atAGlance: "At a glance",
    criterion: "Criterion",
    verdict: "The verdict: which one should you choose?",
    chooseIf: (name: string) => `Choose ${name} if`,
    categories: "Categories",
    soon: "Coming soon",
    allProducts: "All products",
    allReviews: "All reviews",
    allComparisons: "All comparisons",
    picks: "Editor's picks",
    latestReviews: "Latest reviews",
    comparisons: "Comparisons",
    whyTrust: (name: string) => `Why trust ${name}?`,
    why: [
      ["We always list the downsides.", "No product suits everyone, and every review has a “maybe not for you if” section."],
      ["We say where our opinion comes from.", "Every review is labelled as hands-on or research-based."],
      ["We disclose commissions.", "Some of our links are affiliate links, and we never accept payment to improve a rating."],
      ["We curate instead of listing everything.", "The best products in one place, so you don't waste time searching across stores."],
      ["We write for Saudi Arabia.", "We account for the heat, the humidity, local occasions and local taste."],
    ],
    readMethodology: "Read our full review methodology",
    productsTitle: "Curated products",
    productsDescription: (name: string) =>
      `Perfume, beauty and skincare products picked by ${name}, each with a line on who it suits and a link to the full review where there is one.`,
    productsIntro:
      "Well-known, in-demand products in Saudi Arabia, each with a short line on who it suits, so you don't waste time searching across stores. “Editor's pick” means we wrote a full review with pros and cons; “Bestseller” means it was on the store's bestseller list when we added it.",
    productsDisclosure:
      "Buy buttons are affiliate links: if you buy through them we may earn a commission at no extra cost to you. A product being listed here does not mean we have tried it.",
    sections: "Sections",
    reviewsDescription:
      "Independent reviews of perfumes, beauty and skincare products, with pros, cons and who each product suits.",
    reviewsIntroA: "Every review says who the product suits and who it doesn't, with its pros and cons. Each one is labelled as",
    reviewsIntroB: "or",
    reviewsIntroC: "; the details are in our",
    compareDescription:
      "Head-to-head comparisons of similar perfumes and beauty products, with clear criteria and a straight verdict.",
    compareIntro: "Torn between two products? We compare them on the same criteria, then tell you plainly when to choose each.",
  },
} as const;

export const t = (lang: Lang) => ui[lang];
