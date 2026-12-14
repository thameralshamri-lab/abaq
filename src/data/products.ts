// كتالوج السلع. كل سلعة تظهر في صفحة /products/ ببطاقة وزر شراء.
// key: نفس المفتاح في src/data/affiliate-links.json
// review: اسم ملف المراجعة (بدون .md) إن كانت لها مراجعة كاملة
// note: جملة قصيرة تقول لمن تناسب السلعة. لا تكتب أسعاراً ولا ادعاءات علاجية.
// pick: true لتظهر عليها شارة «اختيار النخبة» وفي قسم الاختيارات في الرئيسية
// bestseller: true فقط إن كانت فعلاً في قائمة الأكثر مبيعاً في المتجر وقت إضافتها

export const categories = [
  { slug: "men", name: "عطور رجالية", hint: "منعشة، خشبية، حلوة" },
  { slug: "women", name: "عطور نسائية", hint: "زهرية، حلوة، أنيقة" },
  { slug: "unisex", name: "عطور للجنسين", hint: "شرقية وعطور للجميع" },
  { slug: "skincare", name: "عناية بالبشرة", hint: "غسول، سيروم، مرطب، واقي شمس" },
  { slug: "makeup", name: "مكياج", hint: "ماسكارا، كونسيلر، شفاه، بودرة" },
  { slug: "electronics", name: "إلكترونيات", hint: "سماعات، شواحن، أجهزة ذكية" },
] as const;

export type CategoryName = (typeof categories)[number]["name"];

export interface Product {
  key: string;
  name: string;
  brand: string;
  category: CategoryName;
  note: string;
  review?: string;
  pick?: boolean;
  bestseller?: boolean;
}

export const products: Product[] = [
  // عطور رجالية
  {
    key: "dior-sauvage-edt",
    name: "ديور سوفاج أو دو تواليت",
    brand: "Dior",
    category: "عطور رجالية",
    note: "منعش حار بفوحان قوي، للاستخدام اليومي والطلعات.",
    review: "dior-sauvage-edt",
    pick: true,
  },
  {
    key: "dior-sauvage-elixir",
    name: "ديور سوفاج إلكسير ١٠٠ مل",
    brand: "Dior",
    category: "عطور رجالية",
    note: "أقوى وأدفأ إصدارات سوفاج، حار بالتوابل واللافندر، للمساء والشتاء.",
  },
  {
    key: "bleu-de-chanel-edp",
    name: "بلو دي شانيل أو دو بارفان",
    brand: "Chanel",
    category: "عطور رجالية",
    note: "خشبي أنيق وهادئ، مناسب للدوام والمناسبات الرسمية.",
    review: "bleu-de-chanel-edp",
    pick: true,
  },
  {
    key: "armani-acqua-di-gio-edt",
    name: "أرماني أكوا دي جيو أو دو تواليت",
    brand: "Giorgio Armani",
    category: "عطور رجالية",
    note: "مائي حمضي منعش، كلاسيكي للصيف والنهار.",
  },
  {
    key: "versace-eros-edt",
    name: "فرزاتشي إيروس أو دو تواليت",
    brand: "Versace",
    category: "عطور رجالية",
    note: "حلو منعش بالنعناع والفانيليا، شبابي ومناسب للمساء.",
  },
  {
    key: "ysl-y-edp",
    name: "إيف سان لوران Y أو دو بارفان",
    brand: "Yves Saint Laurent",
    category: "عطور رجالية",
    note: "منعش خشبي عصري، متعدد الاستخدام بين الدوام والطلعات.",
  },
  {
    key: "rasasi-hawas-him",
    name: "رصاصي هوس للرجال",
    brand: "Rasasi",
    category: "عطور رجالية",
    note: "مائي فاكهي بسعر اقتصادي، من علامة خليجية معروفة.",
  },

  // عطور نسائية
  {
    key: "ysl-libre-edp",
    name: "إيف سان لوران ليبر أو دو بارفان",
    brand: "Yves Saint Laurent",
    category: "عطور نسائية",
    note: "لافندر وزهر البرتقال مع فانيليا دافئة، جريء وأنيق.",
    review: "ysl-libre-edp",
    pick: true,
  },
  {
    key: "chanel-coco-mademoiselle-edp",
    name: "شانيل كوكو مادموزيل أو دو بارفان",
    brand: "Chanel",
    category: "عطور نسائية",
    note: "حمضيات وورد مع باتشولي، كلاسيكي أنيق لكل الأوقات.",
  },
  {
    key: "lancome-la-vie-est-belle-edp",
    name: "لانكوم لا في إي بيل",
    brand: "Lancôme",
    category: "عطور نسائية",
    note: "حلو بالبرالين والفانيليا، دافئ ومحبوب.",
  },
  {
    key: "dior-jadore-edp",
    name: "ديور جادور أو دو بارفان",
    brand: "Dior",
    category: "عطور نسائية",
    note: "باقة زهور فاخرة ومشرقة، مناسب للمناسبات.",
  },
  {
    key: "ch-good-girl-edp",
    name: "كارولينا هيريرا جود جيرل",
    brand: "Carolina Herrera",
    category: "عطور نسائية",
    note: "زهري حلو بلمسة دافئة، جريء ومناسب للمساء.",
  },

  // عطور للجنسين
  {
    key: "lattafa-khamrah",
    name: "لطافة خمرة",
    brand: "Lattafa",
    category: "عطور للجنسين",
    note: "شرقي حلو بالقرفة والتمر والفانيليا، بسعر اقتصادي.",
    review: "lattafa-khamrah",
    pick: true,
  },

  // عناية بالبشرة
  {
    key: "cerave-hydrating-cleanser",
    name: "غسول سيرافي المرطب",
    brand: "CeraVe",
    category: "عناية بالبشرة",
    note: "غسول لطيف للبشرة العادية إلى الجافة والحساسة.",
    review: "cerave-hydrating-cleanser",
    pick: true,
  },
  {
    key: "cerave-foaming-cleanser",
    name: "غسول سيرافي الرغوي",
    brand: "CeraVe",
    category: "عناية بالبشرة",
    note: "غسول رغوي للبشرة العادية إلى الدهنية.",
  },
  {
    key: "the-ordinary-niacinamide",
    name: "ذا أورديناري نياسيناميد ١٠٪ + زنك ١٪",
    brand: "The Ordinary",
    category: "عناية بالبشرة",
    note: "سيروم اقتصادي للبشرة الدهنية والمختلطة.",
    review: "the-ordinary-niacinamide",
    pick: true,
  },
  {
    key: "lrp-anthelios-uvmune-400",
    name: "لاروش بوزيه أنثيليوس UVMune 400 فلويد SPF50+‎",
    brand: "La Roche-Posay",
    category: "عناية بالبشرة",
    note: "واقي شمس خفيف القوام بحماية عالية، ضروري في الجو السعودي.",
    review: "lrp-anthelios-uvmune-400",
    pick: true,
  },
  {
    key: "cerave-moisturizing-cream",
    name: "كريم سيرافي المرطب",
    brand: "CeraVe",
    category: "عناية بالبشرة",
    note: "مرطب غني بالسيراميدات للوجه والجسم، للبشرة الجافة.",
  },
  {
    key: "the-ordinary-hyaluronic-acid",
    name: "ذا أورديناري هيالورونيك أسيد ٢٪ + B5",
    brand: "The Ordinary",
    category: "عناية بالبشرة",
    note: "سيروم ترطيب خفيف واقتصادي لكل أنواع البشرة.",
  },
  {
    key: "bioderma-sensibio-h2o",
    name: "بيوديرما سنسيبيو H2O",
    brand: "Bioderma",
    category: "عناية بالبشرة",
    note: "ماء ميسيلار لطيف لإزالة المكياج، للبشرة الحساسة.",
  },

  // مكياج
  {
    key: "maybelline-sky-high",
    name: "ماسكارا مايبيلين سكاي هاي",
    brand: "Maybelline",
    category: "مكياج",
    note: "ماسكارا للتطويل بسعر مناسب، ولها نسخة مقاومة للماء.",
    review: "maybelline-sky-high",
    pick: true,
  },
  {
    key: "nars-radiant-creamy-concealer",
    name: "نارس ريديانت كريمي كونسيلر",
    brand: "NARS",
    category: "مكياج",
    note: "كونسيلر كريمي بتغطية جيدة ودرجات كثيرة.",
  },
  {
    key: "fenty-gloss-bomb",
    name: "فنتي بيوتي جلوس بومب",
    brand: "Fenty Beauty",
    category: "مكياج",
    note: "ملمع شفاه لامع يناسب أغلب درجات البشرة.",
  },
  {
    key: "huda-easy-bake",
    name: "هدى بيوتي إيزي بيك",
    brand: "Huda Beauty",
    category: "مكياج",
    note: "بودرة سائبة لتثبيت المكياج، من علامة إماراتية.",
  },
];
