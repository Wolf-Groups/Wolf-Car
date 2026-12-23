import type { Locale } from "@/i18n/routing";
import type { BranchId } from "@/lib/branches";
import type { FaqItem } from "@/lib/schema";
import type { ServicePageId } from "@/lib/service-pages";

/** What each branch's page says about it; its phone, hours and map come from lib/branches.ts. */
export interface BranchPageCopy {
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  photoAlt: string;
  faqs: readonly FaqItem[];
}

export const BRANCH_PHOTOS: Record<BranchId, string> = {
  binomran: "/assets/branches/binomran-night.webp",
  gharrafa: "/assets/branches/gharrafa.webp",
};

/** PPF and tinting are done at Bin Omran only, and packages are ordered from it. */
export const BRANCH_SERVICES: Record<BranchId, readonly ServicePageId[]> = {
  binomran: ["ppf", "window-tinting", "car-programming", "polishing-ceramic-coating", "maintenance", "home-service"],
  gharrafa: ["car-programming", "maintenance", "home-service"],
};

const COPY: Record<Locale, Record<BranchId, BranchPageCopy>> = {
  ar: {
    binomran: {
      title: "وولف كار بن عمران",
      metaTitle: "وولف كار بن عمران: الموقع والهاتف وأوقات العمل",
      metaDescription:
        "ورشة وولف كار في بن عمران، الدوحة: حماية PPF وتظليل وتلميع وبرمجة وصيانة وقطع غيار. الهاتف 7100 8939، من السبت إلى الخميس 10 صباحًا إلى 11 مساءً، والجمعة من 4 عصرًا.",
      lead: "فرع بن عمران في الدوحة هو ورشة وولف كار التي تضم كل خدماتنا: حماية الطلاء PPF والتظليل والتلميع والبرمجة والصيانة، مع قطع الغيار والإكسسوارات. افتتح في يوليو 2026.",
      photoAlt: "واجهة فرع وولف كار في بن عمران ليلًا",
      faqs: [
        { q: "متى يفتح فرع بن عمران؟", a: "من السبت إلى الخميس من 10 صباحًا إلى 11 مساءً، والجمعة من 4 عصرًا إلى 11 مساءً." },
        { q: "هل حماية PPF والتظليل في هذا الفرع؟", a: "نعم، حماية الطلاء PPF والتظليل يتم تركيبهما في فرع بن عمران." },
        { q: "هل تستلمون السيارة من البيت؟", a: "نعم مع باقات الحماية الكاملة، مجانًا. وإذا كانت سيارتك متعطلة نرسل السطحة، وهي مجانية للفواتير فوق 1,000 ريال." },
      ],
    },
    gharrafa: {
      title: "وولف كار الغرافة",
      metaTitle: "وولف كار الغرافة: الموقع والهاتف وأوقات العمل",
      metaDescription:
        "وولف كار في سوق الغرافة، الريان: إكسسوارات وقطع غيار السيارات الصينية والتركيب والبرمجة والصيانة. الهاتف 7100 7113، من السبت إلى الخميس 10 صباحًا إلى 11 مساءً، والجمعة من 4 عصرًا.",
      lead: "فرع الغرافة في سوق الغرافة بجانب وولف ستور: إكسسوارات وقطع غيار السيارات الصينية، مع التركيب والبرمجة والصيانة. حماية الطلاء PPF والتظليل في فرع بن عمران.",
      photoAlt: "واجهة فرع وولف كار في سوق الغرافة",
      faqs: [
        { q: "متى يفتح فرع الغرافة؟", a: "من السبت إلى الخميس من 10 صباحًا إلى 11 مساءً، والجمعة من 4 عصرًا إلى 11 مساءً." },
        { q: "هل يتم تركيب الإكسسوارات في الفرع؟", a: "نعم، في الفرع أو في بيتك ضمن الخدمة المنزلية، ورسومها حسب المنطقة." },
        { q: "هل يوجد PPF أو تظليل في الغرافة؟", a: "لا، حماية الطلاء PPF والتظليل في فرع بن عمران." },
      ],
    },
  },
  en: {
    binomran: {
      title: "Wolf Car Bin Omran",
      metaTitle: "Wolf Car Bin Omran, Doha: Location, Phone and Hours",
      metaDescription:
        "Wolf Car's workshop in Bin Omran, Doha: PPF, tinting, polishing, programming, maintenance and spare parts. Call 7100 8939. Saturday to Thursday 10 AM to 11 PM, Friday from 4 PM.",
      lead: "Our Bin Omran branch in Doha is the workshop with every Wolf Car service: PPF paint protection, tinting, polishing, programming and maintenance, plus parts and accessories. It opened in July 2026.",
      photoAlt: "The Wolf Car branch in Bin Omran at night",
      faqs: [
        { q: "When is the Bin Omran branch open?", a: "Saturday to Thursday from 10 AM to 11 PM, and Friday from 4 PM to 11 PM." },
        { q: "Are PPF and tinting done at this branch?", a: "Yes, PPF paint protection and tinting are fitted at Bin Omran." },
        { q: "Do you collect the car from my home?", a: "Yes, free with the full protection packages. If the car has broken down we send a tow truck, free on bills over 1,000 QAR." },
      ],
    },
    gharrafa: {
      title: "Wolf Car Al Gharrafa",
      metaTitle: "Wolf Car Al Gharrafa: Location, Phone and Hours",
      metaDescription:
        "Wolf Car in Al Gharrafa Souq, Al Rayyan: accessories and spare parts for Chinese cars, fitting, programming and maintenance. Call 7100 7113. Saturday to Thursday 10 AM to 11 PM, Friday from 4 PM.",
      lead: "Our Al Gharrafa branch is in Al Gharrafa Souq, next to Wolf Store: accessories and spare parts for Chinese cars, with fitting, programming and maintenance. PPF and tinting are at Bin Omran.",
      photoAlt: "The Wolf Car branch in Al Gharrafa Souq",
      faqs: [
        { q: "When is the Al Gharrafa branch open?", a: "Saturday to Thursday from 10 AM to 11 PM, and Friday from 4 PM to 11 PM." },
        { q: "Do you fit accessories at the branch?", a: "Yes, at the branch or at your home as part of our home service. The fee depends on the area." },
        { q: "Is there PPF or tinting at Al Gharrafa?", a: "No, PPF paint protection and tinting are at our Bin Omran branch." },
      ],
    },
  },
};

export const getBranchPage = (locale: Locale, id: BranchId): BranchPageCopy => COPY[locale][id];
