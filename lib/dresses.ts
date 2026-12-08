
export type Dress = {
  id: string;
  slug: string;
  name: string;
  code: string;
  category: string;
  image: string;
  images: string[];
  description: string;
  details: string;
  price?: number;
  sizes: string[];
  colors: string[];
  availability: string;
  featured: boolean;
};

// الاسم الجديد للنوع مع الحفاظ على التوافق مع الملفات القديمة
export type Abaya = Dress;

export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "black-abayas",
    name: "عبايات سوداء",
    description: "عبايات خليجية سوداء بتصاميم أنيقة وتفاصيل راقية.",
    image: "https://i.pinimg.com/736x/af/7a/97/af7a97a85d2327f9342b30957bc12fd4.jpg",
  },
  {
    slug: "colored-abayas",
    name: "عبايات ملونة",
    description: "تشكيلة من الألوان الهادئة والتصاميم العصرية.",
    image: "https://i.pinimg.com/736x/d1/2d/89/d12d89400e92bf46f0b67ccdc01eb64f.jpg",
  },
  {
    slug: "embroidered-abayas",
    name: "عبايات مطرزة",
    description: "تفاصيل وتطريزات تضيف لمسة من الفخامة والأناقة.",
    image: "/images/abayas/category-embroidered.jpg",
  },
  {
    slug: "luxury-abayas",
    name: "عبايات فاخرة",
    description: "اختيارات مميزة للمناسبات والإطلالات الخاصة.",
    image: "/images/abayas/category-luxury.jpg",
  },
];

/* =================================================
   منتجات Twins Store
   الأسعار والمقاسات والألوان تُضاف بعد
   استلام بيانات المنتجات الفعلية من المتجر.
================================================= */

const abayaData = [
  // القسم الأول: العبايات السوداء
  {
    slug: "classic-black",
    name: "العباية الكلاسيكية",
    category: "عبايات سوداء",
    image: "https://i.pinimg.com/1200x/6c/5d/a5/6c5da58b4333166a45e1bf4c1a60b83c.jpg",
    description: "عباية خليجية سوداء بتصميم كلاسيكي أنيق يناسب مختلف الإطلالات.",
    featured: true,
  },
  {
    slug: "royal-black",
    name: "العباية الملكية",
    category: "عبايات سوداء",
    image: "https://i.pinimg.com/1200x/e5/fa/93/e5fa939d7c3a5a5fb2cb04f498734a5c.jpg",
    description: "تصميم أنيق يجمع بين البساطة والحضور الراقي.",
    featured: true,
  },
  {
    slug: "elegant-black",
    name: "أناقة الأسود",
    category: "عبايات سوداء",
    image: "https://i.pinimg.com/1200x/f8/fd/40/f8fd400baaf543547b65ca7c68742457.jpg",
    description: "عباية سوداء بإطلالة خليجية مميزة.",
    featured: true,
  },
  {
    slug: "elegant-black",
    name: "أناقة الأسود",
    category: "عبايات سوداء",
    image: "https://i.pinimg.com/1200x/f8/fd/40/f8fd400baaf543547b65ca7c68742457.jpg",
    description: "عباية سوداء بإطلالة خليجية مميزة.",
    featured: true,
  },

  // القسم الثاني: العبايات الملونة
  {
    slug: "soft-beige",
    name: "البيج الهادئ",
    category: "عبايات ملونة",
    image: "https://i.pinimg.com/736x/46/86/f6/4686f6f09dd2f4a6f4b4f6d9212883e1.jpg",
    description: "عباية بدرجة البيج الهادئة لإطلالة عصرية وأنيقة.",
    featured: true,
  },
  {
    slug: "warm-brown",
    name: "البني الدافئ",
    category: "عبايات ملونة",
    image: "https://i.pinimg.com/1200x/77/3f/06/773f067dc8cc61ebfc5c9a01726d1a23.jpg",
    description: "تصميم بلون بني أنيق لمحبات الألوان الراقية.",
    featured: true,
  },
  {
    slug: "soft-grey",
    name: "الرمادي الناعم",
    category: "عبايات ملونة",
    image: "https://i.pinimg.com/736x/00/71/8e/00718e747a4d2f988aeca9a1dd204183.jpg",
    description: "عباية بلون هادئ تجمع بين الراحة والأناقة.",
    featured: true,
  },
  {
    slug: "soft-grey",
    name: "الرمادي الناعم",
    category: "عبايات ملونة",
    image: "https://i.pinimg.com/1200x/84/b6/09/84b609040250e8270ed47ac4bd824114.jpg",
    description: "عباية بلون هادئ تجمع بين الراحة والأناقة.",
    featured: true,
  },

  // القسم الثالث: العبايات المطرزة
  {
    slug: "golden-embroidery",
    name: "لمسة ذهبية",
    category: "عبايات مطرزة",
    image: "https://i.pinimg.com/736x/6c/4c/b2/6c4cb2d7d2256af33bd3ff6503266500.jpg",
    description: "عباية بتفاصيل تطريز تضيف لمسة فاخرة للتصميم.",
    featured: true,
  },
  {
    slug: "golden-embroidery",
    name: "لمسة ذهبية",
    category: "عبايات مطرزة",
    image: "https://i.pinimg.com/736x/72/95/91/729591c42dd4051e7cb6d4b16a0519b5.jpg",
    description: "عباية بتفاصيل تطريز تضيف لمسة فاخرة للتصميم.",
    featured: true,
  },
 
  {
    slug: "elegant-details",
    name: "تفاصيل أنيقة",
    category: "عبايات مطرزة",
    image: "https://i.pinimg.com/736x/2b/bd/c7/2bbdc7cf56b8d3f84d9de02ce2ac5d90.jpg",
    description: "تصميم يتميز بتفاصيل دقيقة ولمسات أنثوية راقية.",
    featured: true,
  },
  {
    slug: "classic-embroidery",
    name: "التطريز الكلاسيكي",
    category: "عبايات مطرزة",
    image: "https://i.pinimg.com/736x/c3/d8/60/c3d8603e897a242be9ac95dda4cc7d1b.jpg",
    description: "عباية بتفاصيل مستوحاة من الأناقة الخليجية.",
    featured: true,
  },

  // القسم الرابع: العبايات الفاخرة
  {
    slug: "luxury-touch",
    name: "لمسة فخامة",
    category: "عبايات فاخرة",
    image: "/images/abayas/abaya-10.jpg",
    description: "تصميم مميز لإطلالة راقية في المناسبات الخاصة.",
    featured: true,
  },
  {
    slug: "evening-elegance",
    name: "أناقة المساء",
    category: "عبايات فاخرة",
    image: "/images/abayas/abaya-11.jpg",
    description: "عباية أنيقة تناسب الأمسيات والإطلالات المميزة.",
    featured: true,
  },
  {
    slug: "signature-abaya",
    name: "توقيع الأناقة",
    category: "عبايات فاخرة",
    image: "/images/abayas/abaya-12.jpg",
    description: "اختيار مميز لمحبات التصاميم الخليجية الراقية.",
    featured: true,
  },
];

/* =================================================
   تجهيز بيانات المنتجات تلقائياً
================================================= */

export const abayas: Abaya[] = abayaData.map((abaya, index) => ({
  ...abaya,
  id: `abaya-${String(index + 1).padStart(3, "0")}`,
  code: `TW-${String(index + 1).padStart(3, "0")}`,
  images: [abaya.image],
  details:
    "قطعة من مجموعة Twins Store للعبايات الخليجية. لمعرفة المقاسات والألوان المتاحة وتأكيد السعر والتوفر، يرجى التواصل مع المتجر قبل إتمام الطلب.",
  sizes: [],
  colors: [],
  availability: "يرجى التواصل لتأكيد التوفر",
}));

// الحفاظ على توافق الصفحات القديمة
export const dresses: Dress[] = abayas;

export function getAbaya(slug: string) {
  return abayas.find((abaya) => abaya.slug === slug);
}

export function getDress(slug: string) {
  return getAbaya(slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getAbayasByCategory(category: string) {
  return abayas.filter((abaya) => abaya.category === category);
}

export function getDressesByCategory(category: string) {
  return getAbayasByCategory(category);
}
