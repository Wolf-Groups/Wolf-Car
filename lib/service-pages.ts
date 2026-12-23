import type { Locale } from "@/i18n/routing";
import type { BranchId } from "@/lib/branches";
import type { FaqItem } from "@/lib/schema";

/**
 * What the service pages (/services/<id>) say. Figures in {braces} come from
 * the dashboard when the page is shown (lib/service-prices.ts, programming.ts,
 * maintenance.ts); never type a price into the text. A sentence whose figure
 * is missing gives way to its "plain" twin, or is left out.
 */
export const SERVICE_PAGE_IDS = ["ppf", "window-tinting", "car-programming", "polishing-ceramic-coating", "maintenance", "home-service"] as const;
export type ServicePageId = (typeof SERVICE_PAGE_IDS)[number];

export const isServicePage = (id: string): id is ServicePageId => (SERVICE_PAGE_IDS as readonly string[]).includes(id);
export const servicePath = (id: ServicePageId): string => `/services/${id}`;

interface PageFacts {
  /** where it is done; the page's WhatsApp buttons lead there */
  branches: readonly BranchId[];
  /** our own photo, or the van when we have none of this work */
  image: string;
  /** a photo fills its half of the banner; the van stands in it */
  photo: boolean;
}

const BOTH = ["binomran", "gharrafa"] as const;
const BIN_OMRAN = ["binomran"] as const;
const VAN = "/assets/van-rtl-45.webp";

export const SERVICE_FACTS: Record<ServicePageId, PageFacts> = {
  ppf: { branches: BIN_OMRAN, image: "/assets/services/ppf.webp", photo: true },
  "window-tinting": { branches: BIN_OMRAN, image: VAN, photo: false },
  "car-programming": { branches: BOTH, image: "/assets/services/programming.webp", photo: true },
  "polishing-ceramic-coating": { branches: BIN_OMRAN, image: VAN, photo: false },
  maintenance: { branches: BOTH, image: "/assets/services/parts.webp", photo: true },
  "home-service": { branches: BOTH, image: VAN, photo: false },
};

export interface TextSection {
  title: string;
  paragraphs?: readonly string[];
  /** numbered when the order matters */
  steps?: readonly string[];
}

export interface ServicePageCopy {
  /** on cards, in the footer and in the breadcrumb */
  name: string;
  /** one line for cards */
  blurb: string;
  /** the page's own heading */
  title: string;
  metaTitle: string;
  metaDescription: string;
  metaPlain: string;
  /** the answer first: what it is, what it costs, where */
  lead: string;
  leadPlain: string;
  imageAlt: string;
  /** the topic a WhatsApp message opens with */
  topic: string;
  sections: readonly TextSection[];
  faqs: readonly FaqItem[];
}

const AR: Record<ServicePageId, ServicePageCopy> = {
  ppf: {
    name: "حماية PPF",
    blurb: "فيلم شفاف يحمي الصبغ من الحصى والخدوش، للسيارة كاملة أو للمقدمة.",
    title: "حماية الطلاء PPF في قطر",
    metaTitle: "حماية PPF في قطر: الأسعار والباقات | وولف كار",
    metaDescription:
      "حماية PPF كاملة من {ppfSedan} ريال للصالون و{ppfSuv} ريال للفورويل، وحماية المقدمة من {frontSedan} ريال. قائمة الأسعار كاملة، والتركيب في وولف كار بن عمران، الدوحة.",
    metaPlain: "باقات حماية الطلاء PPF في الدوحة وما تشمله كل باقة. التركيب في وولف كار فرع بن عمران، مع استلام السيارة من بيتك في الباقات الكاملة.",
    lead: "فيلم PPF طبقة شفافة توضع فوق صبغ السيارة وتتلقى عنه ضربات الحصى والخدوش. الحماية الكاملة في وولف كار من {ppfSedan} ريال للصالون و{ppfSuv} ريال للفورويل، وحماية المقدمة من {frontSedan} ريال. التركيب في فرع بن عمران.",
    leadPlain: "فيلم PPF طبقة شفافة توضع فوق صبغ السيارة وتتلقى عنه ضربات الحصى والخدوش. التركيب في فرع بن عمران، للسيارة كاملة أو لمقدمتها أو لقطع محددة منها.",
    imageAlt: "فريق وولف كار يركب فيلم حماية على سيارة بيضاء",
    topic: "حماية الطلاء PPF",
    sections: [
      {
        title: "حماية كاملة أم المقدمة فقط؟",
        paragraphs: [
          "حماية المقدمة تغطي الكبوت والرفارف والصدام والمرايا، وهي الأجزاء التي يصلها الحصى أكثر من غيرها على الطرق السريعة.",
          "الحماية الكاملة تغطي السيارة كلها، ومعها العازل الحراري وحماية الزجاج الأمامي والبولش والنانو سيراميك للرنجات.",
          "ويمكن حماية قطعة واحدة: باب أو صدام أو مرايا أو أنوار أو سقف، وأسعارها في الجدول.",
        ],
      },
      {
        title: "خطوات العمل",
        steps: [
          "أرسل لنا موديل السيارة على واتساب، ونتفق معك على الباقة والموعد.",
          "تحضر السيارة إلى فرع بن عمران، أو نستلمها من بيتك مجانًا مع الباقات الكاملة.",
          "نجهز سطح السيارة، ثم نركب الفيلم داخل الورشة.",
          "تستلم سيارتك من الفرع، أو نعيدها إلى بيتك مع الباقات الكاملة.",
        ],
      },
    ],
    faqs: [
      {
        q: "كم سعر PPF كامل في قطر؟",
        a: "في وولف كار من {ppfSedan} إلى {ppfSedanTop} ريال للصالون، ومن {ppfSuv} إلى {ppfSuvTop} ريال للفورويل، حسب الباقة. كل باقة تشمل عازلًا حراريًا CARONIC مجانًا.",
      },
      {
        q: "ما الفرق بين البكجات الثلاثة؟",
        a: "الخدمات التسع نفسها في البكجات الثلاثة، والفرق في نوع الفيلم وسعره: فيلم أمريكي في البكج الأول والثالث، وفيلم ألماني في البكج الثاني.",
      },
      {
        q: "كم سعر حماية مقدمة السيارة؟",
        a: "المقدمة كاملة من {frontSedan} ريال للصالون و{frontSuv} ريال للفورويل، وربع المقدمة من {quarterSedan} ريال للصالون.",
      },
      {
        q: "ما الفرق بين PPF والنانو سيراميك؟",
        a: "PPF فيلم سميك يتلقى ضربات الحصى والخدوش بدل الصبغ. النانو سيراميك طبقة سائلة رقيقة تزيد اللمعان وتسهل الغسيل، ولا توقف الحصى. سعر النانو سيراميك عندنا {nano} ريال.",
      },
      {
        q: "هل يمكن تركيب PPF في البيت؟",
        a: "لا. التركيب يحتاج ورشة مغلقة ونظيفة، لذلك ننفذه في فرع بن عمران فقط. مع الباقات الكاملة نستلم السيارة من بيتك ونعيدها مجانًا.",
      },
      {
        q: "هل تركبون PPF لكل السيارات؟",
        a: "نعم. نحن متخصصون في السيارات الصينية مثل ليوبارد وجيتور وتانك، والأسعار حسب الحجم، صالون أو فورويل، لكل الماركات.",
      },
      {
        q: "هل يمكن تقسيط PPF؟",
        a: "نعم عبر PayLater: 4 أقساط للطلبات من 300 إلى 5,999 ريال، و6 أقساط للطلبات من 6,000 إلى 9,999 ريال.",
      },
    ],
  },
  "window-tinting": {
    name: "التظليل والعازل الحراري",
    blurb: "أفلام CARONIC و SunTek و XPEL لزجاج السيارة، في الفرع أو في بيتك.",
    title: "تظليل السيارات والعازل الحراري في قطر",
    metaTitle: "تظليل السيارات في قطر: الأسعار وشروط التصريح | وولف كار",
    metaDescription:
      "أسعار تظليل السيارات والعازل الحراري في الدوحة: من {tintWindow} ريال للنافذة ومن {tintSedan} ريال للسيارة كاملة. ومعها شروط تصريح المخفي في قطر كما في النصوص الرسمية.",
    metaPlain: "تظليل السيارات والعازل الحراري في وولف كار بن عمران أو في بيتك، مع شروط تصريح المخفي في قطر كما في النصوص الرسمية.",
    lead: "نركب أفلام العازل الحراري والتظليل في فرع بن عمران أو في بيتك: من {tintWindow} ريال للنافذة الواحدة، ولزجاج السيارة كاملًا من {tintSedan} ريال للصالون و{tintSuv} ريال للفورويل. التظليل في قطر يحتاج تصريحًا من إدارة المرور قبل التركيب.",
    leadPlain: "نركب أفلام العازل الحراري والتظليل في فرع بن عمران أو في بيتك. التظليل في قطر يحتاج تصريحًا من إدارة المرور قبل التركيب.",
    imageAlt: "",
    topic: "التظليل والعازل الحراري",
    sections: [],
    faqs: [
      {
        q: "هل تظليل السيارات مسموح في قطر؟",
        a: "نعم، بتصريح كتابي من إدارة المرور. التصريح لزجاج الأبواب الخلفية الجانبية، ويكون الفيلم من النوع المظلل وليس العاكس. ويشمل كامل الزجاج بتقرير طبي من جهة مختصة أو لمركبات جهات حكومية ودبلوماسية.",
      },
      {
        q: "كيف أحصل على تصريح التظليل؟",
        a: "من الخدمات الإلكترونية لوزارة الداخلية أو تطبيق مطراش: الخدمات المرورية، ثم المركبات، ثم تصريح تركيب مخفي. رسم الخدمة 20 ريالًا بحسب منصة حكومي.",
      },
      {
        q: "كم سعر تظليل السيارة في قطر؟",
        a: "في وولف كار من {tintWindow} ريال للنافذة الواحدة. ولكامل الزجاج من {tintSedan} ريال للصالون ومن {tintSuv} ريال للفورويل، حسب نوع الفيلم.",
      },
      {
        q: "هل تركبون التظليل في البيت؟",
        a: "نعم، ضمن الخدمة المنزلية، ورسومها حسب المنطقة. ومن يفضل الفرع نستقبله في بن عمران.",
      },
    ],
  },
  "car-programming": {
    name: "برمجة السيارات",
    blurb: "تحديث الشاشات والأنظمة وتنزيل التطبيقات وبرمجة المفاتيح وفحص الأعطال.",
    title: "برمجة السيارات الصينية في قطر",
    metaTitle: "برمجة السيارات الصينية في قطر بالأسعار | وولف كار",
    metaDescription:
      "أسعار برمجة ليوبارد وجيتور وتانك وهافال وروكس وزيكر في قطر من {progFrom} ريال: تحديث الشاشات، تنزيل التطبيقات، بطاقات NFC وفحص الأعطال. في الفرعين أو في بيتك.",
    metaPlain: "برمجة ليوبارد وجيتور وتانك وهافال وروكس وزيكر في قطر: تحديث الشاشات، تنزيل التطبيقات، بطاقات NFC وفحص الأعطال. في الفرعين أو في بيتك.",
    lead: "نبرمج السيارات الصينية ونفحص أعطالها في فرعي الغرافة وبن عمران أو في بيتك: تحديث الشاشات والأنظمة، تنزيل التطبيقات، برمجة المفاتيح وبطاقات NFC، وتشخيص الأعطال بأجهزة Launch و Autel و VDS. الأسعار من {progFrom} ريال حسب السيارة والخدمة.",
    leadPlain:
      "نبرمج السيارات الصينية ونفحص أعطالها في فرعي الغرافة وبن عمران أو في بيتك: تحديث الشاشات والأنظمة، تنزيل التطبيقات، برمجة المفاتيح وبطاقات NFC، وتشخيص الأعطال بأجهزة Launch و Autel و VDS.",
    imageAlt: "جهاز تشخيص وبرمجة موصول بالسيارة",
    topic: "برمجة السيارة",
    sections: [
      {
        title: "كيف تحجز البرمجة؟",
        steps: [
          "أرسل لنا موديل السيارة وسنة الصنع وما تريد برمجته على واتساب.",
          "نؤكد لك الخدمة المناسبة لسيارتك وسعرها.",
          "تحضر إلى الفرع الأقرب لك، أو نصل إلى بيتك ضمن الخدمة المنزلية.",
        ],
      },
    ],
    faqs: [
      {
        q: "كم سعر برمجة ليوبارد في قطر؟",
        a: "من {leopardFrom} إلى {leopardTo} ريال حسب الخدمة. مثلًا تحديث الشاشات {leopardScreens} ريال، وتشخيص الأعطال {leopardCheck} ريال. القائمة كاملة في هذه الصفحة.",
      },
      {
        q: "كم سعر برمجة جيتور T2 و G700؟",
        a: "برمجة شاشة T1 و T2 بسعر {jetourScreen} ريال. وبرمجة G700 بسعر {g700Year} ريال للاشتراك السنوي أو {g700Life} ريال للاشتراك المفتوح.",
      },
      {
        q: "ما هو تطبيق الذيب WolfOS؟",
        a: "تطبيق من وولف كار لشاشات السيارة: تطبيقات على شاشة الراكب وشاشة العدادات، وبيانات السيارة المباشرة، وخلفيات. يعمل على ليوبارد وجيتور G700 وتانك 500 و 700 وهافال ودينزا وآي كار V27. سعره {wolfYear} ريال لسنة أو {wolfLife} ريال مدى الحياة لكل سيارة.",
      },
      {
        q: "هل تبرمجون السيارة في البيت؟",
        a: "نعم، البرمجة ضمن الخدمة المنزلية، ورسومها حسب المنطقة.",
      },
    ],
  },
  "polishing-ceramic-coating": {
    name: "التلميع والنانو سيراميك",
    blurb: "بولش داخلي وخارجي، ونانو سيراميك بضمان 5 سنوات.",
    title: "تلميع السيارات والنانو سيراميك في قطر",
    metaTitle: "نانو سيراميك وتلميع سيارات في قطر: الأسعار | وولف كار",
    metaDescription:
      "نانو سيراميك بسعر {nano} ريال وضمان 5 سنوات، وبولش كامل بسعر {polishFull} ريال، وبولش خارجي بسعر {polishOut} ريال. سعر واحد للصالون والفورويل في وولف كار بن عمران، الدوحة.",
    metaPlain: "بولش داخلي وخارجي ونانو سيراميك بضمان 5 سنوات في وولف كار بن عمران، الدوحة. سعر واحد للصالون والفورويل.",
    lead: "النانو سيراميك في وولف كار بسعر {nano} ريال مع ضمان 5 سنوات، والبولش الكامل بسعر {polishFull} ريال، والبولش الخارجي {polishOut} ريال والداخلي {polishIn} ريال. السعر واحد للصالون والفورويل، والعمل في فرع بن عمران.",
    leadPlain: "بولش داخلي وخارجي، ونانو سيراميك مع ضمان 5 سنوات. السعر واحد للصالون والفورويل، والعمل في فرع بن عمران.",
    imageAlt: "",
    topic: "التلميع والنانو سيراميك",
    sections: [],
    faqs: [
      {
        q: "ما الفرق بين البولش والنانو سيراميك؟",
        a: "البولش يزيل الخدوش السطحية ويعيد لمعان الصبغ. النانو سيراميك طبقة حماية توضع بعد البولش، فتحافظ على اللمعان وتسهل الغسيل.",
      },
      {
        q: "كم سعر النانو سيراميك في قطر؟",
        a: "في وولف كار {nano} ريال للصالون والفورويل، مع ضمان 5 سنوات. ويمكن تقسيطه على 4 أقساط عبر PayLater.",
      },
      {
        q: "كم سعر تلميع السيارة؟",
        a: "البولش الكامل {polishFull} ريال، والخارجي فقط {polishOut} ريال، والداخلي فقط {polishIn} ريال.",
      },
      {
        q: "هل يغني النانو سيراميك عن PPF؟",
        a: "لا. النانو سيراميك لا يوقف ضربات الحصى. لمن يقود كثيرًا على الطرق السريعة تناسبه حماية المقدمة بفيلم PPF، وسعرها من {frontSedan} ريال، ويمكن الجمع بينهما.",
      },
    ],
  },
  maintenance: {
    name: "الصيانة وتغيير الزيت",
    blurb: "زيوت وفلاتر وسفايف وجنبينات وفحص كمبيوتر، بقائمة أسعار واضحة.",
    title: "صيانة السيارات الصينية وتغيير الزيت في قطر",
    metaTitle: "صيانة السيارات الصينية وتغيير الزيت في قطر | وولف كار",
    metaDescription:
      "قائمة أسعار الصيانة في وولف كار: خدمة تغيير الزيت والفلتر {oilChange} ريال، السفايف {pads} ريال، زيت الجير من {gearOil} ريال. في الغرافة وبن عمران، للسيارات الصينية وغيرها.",
    metaPlain: "الصيانة الدورية للسيارات الصينية وغيرها في وولف كار: زيوت وفلاتر وسفايف وفحص كمبيوتر، في فرعي الغرافة وبن عمران.",
    lead: "الصيانة الدورية للسيارات الصينية وغيرها في فرعي الغرافة وبن عمران. خدمة تغيير زيت المحرك والفلتر {oilChange} ريال، وتبديل السفايف {pads} ريال، وتغيير زيت الجير من {gearOil} ريال. الزيوت والفلاتر والقطع لها أسعارها في كتالوجنا، ونؤكد لك الإجمالي قبل الموعد.",
    leadPlain: "الصيانة الدورية للسيارات الصينية وغيرها في فرعي الغرافة وبن عمران: زيوت وفلاتر وسفايف وجنبينات وفحص كمبيوتر. نؤكد لك السعر قبل الموعد.",
    imageAlt: "قطع غيار أمامية لسيارة في ورشة وولف كار",
    topic: "الصيانة",
    sections: [],
    faqs: [
      {
        q: "كم سعر تغيير الزيت في وولف كار؟",
        a: "خدمة تغيير زيت المحرك والفلتر {oilChange} ريال. أسعار الزيوت والفلاتر في قسم خدمات سريعة، ونؤكد لك الإجمالي حسب سيارتك قبل الموعد.",
      },
      {
        q: "هل تتوفر قطع غيار السيارات الصينية؟",
        a: "نعم. في الكتالوج فلاتر وسفايف وبواجي وزيوت لسيارات ليوبارد وجيتور وتانك وهافال وروكس وغيرها، بأسعارها.",
      },
      {
        q: "هل تصينون السيارات غير الصينية؟",
        a: "نعم. نحن متخصصون في السيارات الصينية، والصيانة وقطع الغيار متاحة لجميع السيارات.",
      },
      {
        q: "سيارتي لا تتحرك، كيف أوصلها إليكم؟",
        a: "نرسل السطحة وننقلها إلى فرعنا. النقل مجاني للفواتير فوق 1,000 ريال.",
      },
    ],
  },
  "home-service": {
    name: "الخدمة المنزلية والسطحة",
    blurb: "تركيب وتظليل وبرمجة في بيتك، وسطحة إلى فرعنا عند الحاجة.",
    title: "خدمة سيارات متنقلة في قطر",
    metaTitle: "خدمة سيارات متنقلة في قطر: تركيب وتظليل وبرمجة | وولف كار",
    metaDescription:
      "يصل فريق وولف كار إلى بيتك لتركيب الإكسسوارات والتظليل والبرمجة، والرسوم حسب المنطقة. وإذا احتاجت سيارتك الورشة ننقلها بالسطحة، مجانًا للفواتير فوق 1,000 ريال.",
    metaPlain: "يصل فريق وولف كار إلى بيتك لتركيب الإكسسوارات والتظليل والبرمجة، والرسوم حسب المنطقة. وإذا احتاجت سيارتك الورشة ننقلها بالسطحة.",
    lead: "يصل فريق وولف كار إلى بيتك لتركيب الإكسسوارات والتظليل والبرمجة، والرسوم حسب المنطقة. وإذا احتاجت سيارتك الورشة ننقلها بالسطحة إلى فرعنا، والنقل مجاني للفواتير فوق 1,000 ريال.",
    leadPlain: "يصل فريق وولف كار إلى بيتك لتركيب الإكسسوارات والتظليل والبرمجة، والرسوم حسب المنطقة. وإذا احتاجت سيارتك الورشة ننقلها بالسطحة إلى فرعنا، والنقل مجاني للفواتير فوق 1,000 ريال.",
    imageAlt: "",
    topic: "الخدمة المنزلية",
    sections: [
      {
        title: "كيف تطلب الخدمة؟",
        steps: [
          "أرسل لنا موديل السيارة وما تحتاجه وموقعك على واتساب.",
          "نخبرك بسعر الخدمة ورسوم الوصول إلى منطقتك، ونحدد الموعد.",
          "يصل الفريق إلى بيتك وينجز العمل، أو ننقل السيارة بالسطحة إلى الفرع إذا احتاجت الورشة.",
        ],
      },
    ],
    faqs: [
      { q: "كم رسوم الخدمة المنزلية؟", a: "حسب المنطقة، ونخبرك بها قبل تأكيد الموعد." },
      {
        q: "ما الخدمات التي تنجزونها في البيت؟",
        a: "تركيب الإكسسوارات والتظليل والبرمجة. حماية الطلاء PPF تحتاج ورشة مغلقة، فتكون في فرع بن عمران.",
      },
      {
        q: "كم سعر السطحة (البريكداون)؟",
        a: "مجانية للفواتير فوق 1,000 ريال. ولغير ذلك أرسل لنا موقعك وموديل السيارة ونخبرك بالسعر.",
      },
      { q: "هل تنقل السطحة السيارة إلى مكان آخر؟", a: "السطحة لنقل السيارة إلى فرعنا فقط." },
    ],
  },
};

const EN: Record<ServicePageId, ServicePageCopy> = {
  ppf: {
    name: "Paint protection film (PPF)",
    blurb: "A clear film that keeps stone chips and scratches off the paint, for the whole car or the front.",
    title: "PPF paint protection in Qatar",
    metaTitle: "PPF in Qatar: Prices and Packages | Wolf Car, Doha",
    metaDescription:
      "Full-car PPF from {ppfSedan} QAR for a sedan and {ppfSuv} QAR for an SUV, front protection from {frontSedan} QAR. Full price list, fitted at Wolf Car Bin Omran, Doha.",
    metaPlain: "PPF packages in Doha and what each one includes. Fitted at Wolf Car's Bin Omran branch, with pickup from your home on full packages.",
    lead: "PPF is a clear film laid over the paint that takes the stone chips and scratches in its place. Full-car protection at Wolf Car starts at {ppfSedan} QAR for a sedan and {ppfSuv} QAR for an SUV, and front protection at {frontSedan} QAR. It is fitted at our Bin Omran branch.",
    leadPlain: "PPF is a clear film laid over the paint that takes the stone chips and scratches in its place. We fit it at our Bin Omran branch, on the whole car, the front, or single parts.",
    imageAlt: "The Wolf Car team applying protective film to a white car",
    topic: "PPF paint protection",
    sections: [
      {
        title: "The whole car or only the front?",
        paragraphs: [
          "Front protection covers the hood, fenders, bumper and mirrors, the parts that catch most of the stones on fast roads.",
          "Full protection covers the whole car and comes with heat insulation, windshield protection, polishing and nano ceramic for the rims.",
          "You can also protect one part: a door, a bumper, the mirrors, the lights or the roof. Those prices are in the table.",
        ],
      },
      {
        title: "How it works",
        steps: [
          "Send us your car model on WhatsApp and we agree on the package and the date.",
          "Bring the car to Bin Omran, or we collect it from your home free with a full package.",
          "We prepare the surface, then fit the film inside the workshop.",
          "Pick the car up from the branch, or we bring it back to you with a full package.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much is full PPF in Qatar?",
        a: "At Wolf Car it is {ppfSedan} to {ppfSedanTop} QAR for a sedan and {ppfSuv} to {ppfSuvTop} QAR for an SUV, depending on the package. Every package includes free CARONIC heat insulation.",
      },
      {
        q: "What is the difference between the three packages?",
        a: "All three include the same nine services. The film and its price differ: American film in packages 1 and 3, and German film in package 2.",
      },
      {
        q: "How much is PPF for the front of the car?",
        a: "The full front is from {frontSedan} QAR for a sedan and {frontSuv} QAR for an SUV. A quarter front is from {quarterSedan} QAR for a sedan.",
      },
      {
        q: "What is the difference between PPF and ceramic coating?",
        a: "PPF is a thick film that takes stone chips and scratches instead of the paint. Ceramic is a thin liquid layer that adds shine and makes washing easier, but it does not stop stones. Our nano ceramic coating is {nano} QAR.",
      },
      {
        q: "Can you fit PPF at my home?",
        a: "No. It needs a closed, clean workshop, so we fit it at Bin Omran only. With a full package we collect the car from your home and bring it back free.",
      },
      {
        q: "Do you fit PPF on every car?",
        a: "Yes. We specialize in Chinese cars such as Leopard, Jetour and Tank, and the prices go by size, sedan or SUV, for every make.",
      },
      {
        q: "Can I pay for PPF in installments?",
        a: "Yes, with PayLater: 4 installments for orders from 300 to 5,999 QAR and 6 installments from 6,000 to 9,999 QAR.",
      },
    ],
  },
  "window-tinting": {
    name: "Window tinting",
    blurb: "CARONIC, SunTek and XPEL films for the car's glass, at the branch or at your home.",
    title: "Car window tinting in Qatar",
    metaTitle: "Car Window Tinting in Qatar: Prices and Permit Rules | Wolf Car",
    metaDescription:
      "Car window tinting and heat insulation in Doha: from {tintWindow} QAR a window and {tintSedan} QAR for the whole car. With Qatar's tint permit rules from the official texts.",
    metaPlain: "Car window tinting and heat insulation at Wolf Car Bin Omran or at your home, with Qatar's tint permit rules from the official texts.",
    lead: "We fit heat-insulation and tint films at our Bin Omran branch or at your home: from {tintWindow} QAR for one window, and for all windows from {tintSedan} QAR on a sedan and {tintSuv} QAR on an SUV. In Qatar tinting needs a permit from the traffic department before it is fitted.",
    leadPlain: "We fit heat-insulation and tint films at our Bin Omran branch or at your home. In Qatar tinting needs a permit from the traffic department before it is fitted.",
    imageAlt: "",
    topic: "window tinting",
    sections: [],
    faqs: [
      {
        q: "Is car window tinting allowed in Qatar?",
        a: "Yes, with a written permit from the traffic department. The permit is for the rear side door windows, and the film must be tinted, not reflective. All windows can be tinted with a medical report from a competent authority, or on vehicles of government and diplomatic bodies.",
      },
      {
        q: "How do I get a tint permit in Qatar?",
        a: "Through the Ministry of Interior's e-services or the Metrash app: Traffic Services, Vehicles, then Glass Tinting Permit. The service fee is 20 QAR according to the Hukoomi portal.",
      },
      {
        q: "How much does car tinting cost in Qatar?",
        a: "At Wolf Car it starts at {tintWindow} QAR for one window. All windows start at {tintSedan} QAR for a sedan and {tintSuv} QAR for an SUV, depending on the film.",
      },
      {
        q: "Do you tint cars at home?",
        a: "Yes, as part of our home service. The fee depends on the area. If you prefer a branch, tinting is done at Bin Omran.",
      },
    ],
  },
  "car-programming": {
    name: "Car programming",
    blurb: "Screen and system updates, app installation, key programming and fault diagnosis.",
    title: "Chinese car programming in Qatar",
    metaTitle: "Chinese Car Programming in Qatar, with Prices | Wolf Car",
    metaDescription:
      "Programming prices for Leopard, Jetour, Tank, Haval, ROX and Zeekr in Qatar from {progFrom} QAR: screen updates, apps, NFC cards and fault diagnosis. At both branches or at your home.",
    metaPlain: "Programming for Leopard, Jetour, Tank, Haval, ROX and Zeekr in Qatar: screen updates, apps, NFC cards and fault diagnosis. At both branches or at your home.",
    lead: "We program and diagnose Chinese cars at Al Gharrafa, Bin Omran or your home: screen and system updates, app installation, key and NFC card programming, and fault diagnosis with Launch, Autel and VDS tools. Prices start at {progFrom} QAR and depend on the car and the job.",
    leadPlain:
      "We program and diagnose Chinese cars at Al Gharrafa, Bin Omran or your home: screen and system updates, app installation, key and NFC card programming, and fault diagnosis with Launch, Autel and VDS tools.",
    imageAlt: "A diagnostic and programming tablet connected to a car",
    topic: "car programming",
    sections: [
      {
        title: "How to book",
        steps: [
          "Send us your car model, its year and what you want programmed on WhatsApp.",
          "We confirm the right service for your car and its price.",
          "Come to the branch nearest you, or we come to your home as part of our home service.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much is BYD Leopard programming in Qatar?",
        a: "Between {leopardFrom} and {leopardTo} QAR depending on the job. A screen software update, for example, is {leopardScreens} QAR and fault diagnosis is {leopardCheck} QAR. The full list is on this page.",
      },
      {
        q: "How much is Jetour T2 and G700 programming?",
        a: "T1 and T2 screen programming is {jetourScreen} QAR. G700 programming is {g700Year} QAR for one year or {g700Life} QAR for a lifetime subscription.",
      },
      {
        q: "What is WolfOS?",
        a: "Wolf Car's own app for the car's screens: apps on the passenger and instrument screens, live car data and wallpapers. It runs on BYD Leopard, Jetour G700, Tank 500 and 700, Haval, Denza and iCAR V27, and costs {wolfYear} QAR for a year or {wolfLife} QAR for the life of the car.",
      },
      { q: "Do you program cars at home?", a: "Yes, programming is part of our home service. The fee depends on the area." },
    ],
  },
  "polishing-ceramic-coating": {
    name: "Polishing and ceramic coating",
    blurb: "Interior and exterior polishing, and nano ceramic with a 5-year warranty.",
    title: "Car polishing and nano ceramic coating in Qatar",
    metaTitle: "Ceramic Coating and Car Polishing in Qatar: Prices | Wolf Car",
    metaDescription:
      "Nano ceramic coating for {nano} QAR with a 5-year warranty, full polish {polishFull} QAR, exterior polish {polishOut} QAR. One price for sedan and SUV at Wolf Car Bin Omran, Doha.",
    metaPlain: "Interior and exterior polishing and nano ceramic coating with a 5-year warranty at Wolf Car Bin Omran, Doha. One price for sedan and SUV.",
    lead: "Nano ceramic coating at Wolf Car is {nano} QAR with a 5-year warranty. A full polish is {polishFull} QAR, exterior only {polishOut} QAR and interior only {polishIn} QAR. The price is the same for a sedan and an SUV, and the work is done at Bin Omran.",
    leadPlain: "Interior and exterior polishing, and nano ceramic coating with a 5-year warranty. The price is the same for a sedan and an SUV, and the work is done at Bin Omran.",
    imageAlt: "",
    topic: "polishing and ceramic coating",
    sections: [],
    faqs: [
      {
        q: "What is the difference between polishing and ceramic coating?",
        a: "Polishing removes surface scratches and brings back the shine. Ceramic coating is a protective layer applied after polishing that keeps the shine and makes washing easier.",
      },
      {
        q: "How much is ceramic coating in Qatar?",
        a: "At Wolf Car it is {nano} QAR for a sedan or an SUV, with a 5-year warranty. You can split it into 4 installments with PayLater.",
      },
      {
        q: "How much is a car polish?",
        a: "A full polish is {polishFull} QAR, exterior only {polishOut} QAR and interior only {polishIn} QAR.",
      },
      {
        q: "Does ceramic coating replace PPF?",
        a: "No. Ceramic does not stop stone chips. If you drive a lot on fast roads, front PPF suits you better, from {frontSedan} QAR, and the two can be combined.",
      },
    ],
  },
  maintenance: {
    name: "Maintenance and oil change",
    blurb: "Oils, filters, brake pads, shock absorbers and computer checks, with a clear price list.",
    title: "Chinese car maintenance and oil change in Qatar",
    metaTitle: "Chinese Car Maintenance and Oil Change in Qatar | Wolf Car",
    metaDescription:
      "Wolf Car's maintenance price list: oil and filter change service {oilChange} QAR, brake pads {pads} QAR, gearbox oil from {gearOil} QAR. At Al Gharrafa and Bin Omran, for Chinese cars and every other make.",
    metaPlain: "Routine maintenance for Chinese cars and every other make at Wolf Car: oils, filters, brake pads and computer checks, at Al Gharrafa and Bin Omran.",
    lead: "Routine maintenance for Chinese cars and every other make at Al Gharrafa and Bin Omran. The engine oil and filter change service is {oilChange} QAR, brake pad replacement {pads} QAR and a gearbox oil change from {gearOil} QAR. Oils, filters and parts have their own prices in our catalogue, and we confirm the total before your appointment.",
    leadPlain: "Routine maintenance for Chinese cars and every other make at Al Gharrafa and Bin Omran: oils, filters, brake pads, shock absorbers and computer checks. We confirm the price before your appointment.",
    imageAlt: "Front-end spare parts for a car in the Wolf Car workshop",
    topic: "maintenance",
    sections: [],
    faqs: [
      {
        q: "How much is an oil change at Wolf Car?",
        a: "The engine oil and filter change service is {oilChange} QAR. Oil and filter prices are under Quick Service, and we confirm the total for your car before the appointment.",
      },
      {
        q: "Do you have spare parts for Chinese cars?",
        a: "Yes. The catalogue has filters, brake pads, spark plugs and oils for Leopard, Jetour, Tank, Haval, ROX and more, with prices.",
      },
      { q: "Do you service cars that are not Chinese?", a: "Yes. We specialize in Chinese cars, and maintenance and spare parts are available for every make." },
      { q: "My car does not move. How do I get it to you?", a: "We send a tow truck and bring it to our branch. Towing is free on bills over 1,000 QAR." },
    ],
  },
  "home-service": {
    name: "Home service and towing",
    blurb: "Fitting, tinting and programming at your home, and a tow to our branch when needed.",
    title: "Mobile car service in Qatar",
    metaTitle: "Mobile Car Service in Qatar: Fitting, Tinting, Programming | Wolf Car",
    metaDescription:
      "The Wolf Car team comes to your home for accessory fitting, tinting and programming; the fee depends on the area. If the car needs the workshop we tow it, free on bills over 1,000 QAR.",
    metaPlain: "The Wolf Car team comes to your home for accessory fitting, tinting and programming; the fee depends on the area. If the car needs the workshop we tow it.",
    lead: "The Wolf Car team comes to your home for accessory fitting, tinting and programming, and the fee depends on the area. If your car needs the workshop we tow it to our branch, free on bills over 1,000 QAR.",
    leadPlain: "The Wolf Car team comes to your home for accessory fitting, tinting and programming, and the fee depends on the area. If your car needs the workshop we tow it to our branch, free on bills over 1,000 QAR.",
    imageAlt: "",
    topic: "home service",
    sections: [
      {
        title: "How to order",
        steps: [
          "Send us your car model, what you need and your location on WhatsApp.",
          "We tell you the price and the fee for your area, and set the time.",
          "The team comes to your home and does the work, or we tow the car to the branch if it needs the workshop.",
        ],
      },
    ],
    faqs: [
      { q: "How much is the home service fee?", a: "It depends on the area, and we tell you before you confirm the appointment." },
      { q: "What do you do at home?", a: "Accessory fitting, tinting and programming. PPF needs a closed workshop, so it is done at Bin Omran." },
      { q: "How much is towing?", a: "Free on bills over 1,000 QAR. Otherwise send us your location and car model and we tell you the price." },
      { q: "Can you tow the car somewhere else?", a: "Our tow truck brings cars to our own branch only." },
    ],
  },
};

const PAGES: Record<Locale, Record<ServicePageId, ServicePageCopy>> = { ar: AR, en: EN };

export const getServicePage = (locale: Locale, id: ServicePageId): ServicePageCopy => PAGES[locale][id];

/**
 * Qatar's rules for tinted glass, for /services/window-tinting. Read in the
 * official texts on the date below; read them again before changing a word.
 */
export const TINT_RULES_READ = "2026-12-23";

export const tintSources = (locale: Locale) =>
  ({
    law: "https://almeezan.qa/legislations/84bbc496-bb03-4aca-b0d7-f2e884a332e8",
    regulation: "https://almeezan.qa/legislations/ministerial-decision/2010/6/general",
    permit: `https://hukoomi.gov.qa/${locale}/services/request-glass-tinting-permit-for-vehicles`,
  }) as const;

export interface TintRules {
  title: string;
  intro: string;
  rules: readonly string[];
  how: string;
  sources: { law: string; regulation: string; permit: string };
}

const TINT_RULES: Record<Locale, TintRules> = {
  ar: {
    title: "شروط تصريح تظليل السيارات (المخفي) في قطر",
    intro: "هذه الشروط من النصوص الرسمية، وآخر مراجعة لها في {date}.",
    rules: [
      "لصق أي مادة على زجاج المركبة يحتاج تصريحًا كتابيًا من إدارة المرور (المادة 74 من اللائحة التنفيذية).",
      "التصريح لزجاج الأبواب الخلفية الجانبية فقط، دون زجاج الأبواب الأمامية والزجاج الأمامي والخلفي (المادة 75).",
      "الفيلم من النوع المظلل وليس من النوع العاكس (المادة 75).",
      "يشمل التصريح كامل الزجاج في حالتين: تقرير طبي من جهة مختصة، أو مركبات جهات حكومية ودبلوماسية (المادة 76).",
      "قانون المرور الجديد رقم 19 لسنة 2026 يمنع إخفاء زجاج المركبة دون تصريح كتابي (المادة 76)، ويستمر العمل باللائحة الحالية بما لا يتعارض معه حتى تصدر لائحة جديدة.",
    ],
    how: "تطلب التصريح من الخدمات الإلكترونية لوزارة الداخلية: الخدمات المرورية، ثم المركبات، ثم تصريح تركيب مخفي، أو من تطبيق مطراش. رسم الخدمة 20 ريالًا.",
    sources: { law: "قانون المرور رقم 19 لسنة 2026", regulation: "اللائحة التنفيذية، قرار وزير الداخلية رقم 6 لسنة 2010", permit: "طلب تصريح تركيب مخفي على منصة حكومي" },
  },
  en: {
    title: "Car tint permit rules in Qatar",
    intro: "These rules are from the official texts, last read on {date}.",
    rules: [
      "Putting any material on a vehicle's glass needs a written permit from the traffic department (Article 74 of the traffic regulation).",
      "The permit is for the rear side door windows only, not the front doors, the windshield or the rear window (Article 75).",
      "The film must be tinted, not reflective (Article 75).",
      "All the glass can be covered in two cases: a medical report from a competent authority, or vehicles of government and diplomatic bodies (Article 76).",
      "The new Traffic Law No. 19 of 2026 bans hiding a vehicle's glass without a written permit (Article 76). The current regulation stays in force, where it does not conflict with the law, until a new one is issued.",
    ],
    how: "Apply through the Ministry of Interior's e-services: Traffic Services, Vehicles, then Glass Tinting Permit, or in the Metrash app. The service fee is 20 QAR.",
    sources: { law: "Traffic Law No. 19 of 2026 (Arabic)", regulation: "Traffic regulation, Ministerial Decision No. 6 of 2010 (Arabic)", permit: "Glass tinting permit on the Hukoomi portal" },
  },
};

export const getTintRules = (locale: Locale): TintRules => TINT_RULES[locale];
