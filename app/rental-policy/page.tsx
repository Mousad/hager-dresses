
import Image from "next/image";
import Link from "next/link";
import { Footer, Header } from "@/components/site-chrome";

const policies = [
  {
    number: "01",
    title: "طريقة الطلب",
    description:
      "يمكنكِ تصفح العبايات المتاحة من خلال الموقع واختيار التصميم الذي يناسبكِ، ثم التواصل معنا عبر واتساب أو إنستغرام لإرسال استفساركِ وتأكيد تفاصيل الطلب.",
  },
  {
    number: "02",
    title: "تأكيد الطلب",
    description:
      "يتم تأكيد الطلب بعد التواصل مع فريق Twins Store ومراجعة تفاصيل العباية والكمية والمقاس واللون والتوفر. لا يُعتبر الاستفسار وحده طلباً مؤكداً.",
  },
  {
    number: "03",
    title: "الأسعار والتوفر",
    description:
      "قد تختلف الأسعار والتشكيلات المتاحة حسب التصميم والمقاس. يُرجى التواصل معنا للتأكد من السعر النهائي وتوفر العباية قبل إتمام الطلب.",
  },
  {
    number: "04",
    title: "المقاسات والألوان",
    description:
      "تختلف المقاسات والألوان المتاحة من عباية إلى أخرى. يمكنكِ التواصل معنا لمعرفة التفاصيل المتوفرة والحصول على المساعدة في اختيار المقاس المناسب.",
  },
  {
    number: "05",
    title: "الشحن والتوصيل",
    description:
      "يتم الاتفاق على تفاصيل التوصيل وتكلفته والمدة المتوقعة عند تأكيد الطلب. يُرجى التأكد من صحة بيانات الاستلام والتواصل معنا للاستفسار عن تفاصيل الشحن.",
  },
  {
    number: "06",
    title: "الدفع",
    description:
      "يتم توضيح طريقة الدفع والتفاصيل المتعلقة بها عند تأكيد الطلب مع المتجر. يُرجى التأكد من الاتفاق على جميع التفاصيل قبل إتمام عملية الشراء.",
  },
  {
    number: "07",
    title: "الاستبدال والاسترجاع",
    description:
      "للاستفسار عن إمكانية الاستبدال أو الاسترجاع والشروط المرتبطة بهما، يُرجى التواصل مع Twins Store قبل تأكيد الطلب. يتم توضيح الشروط المعتمدة للمنتج قبل إتمام الشراء.",
  },
  {
    number: "08",
    title: "العناية بالعباية",
    description:
      "للحفاظ على جودة العباية ومظهرها، ننصح باتباع تعليمات العناية والتنظيف المناسبة لنوع القماش والتطريز، وتجنب استخدام طرق تنظيف قد تؤثر على الخامة.",
  },
];

export default function PolicyPage() {
  return (
    <>
      <Header />

      <main dir="rtl" className="overflow-hidden bg-white text-[#292B27]">
        {/* Hero */}
        <section className="relative flex min-h-[340px] items-center justify-center overflow-hidden px-5 py-20 text-center md:min-h-[420px]">
          <Image
            src="/images/abayas/category-luxury.jpg"
            alt="عبايات Twins Store"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 mx-auto max-w-3xl text-white">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D5DFC9]">
              SHOPPING INFORMATION
            </span>

            <h1 className="mt-5 text-4xl font-bold md:text-6xl">
              سياسة المتجر
            </h1>

            <div className="mx-auto mt-5 h-0.5 w-16 bg-[#A7B69B]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/90 md:text-base">
              كل ما تحتاجين إلى معرفته قبل طلب عبايتكِ،
              من اختيار التصميم والمقاس إلى تأكيد الطلب والتوصيل.
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-5 py-14 md:px-10 md:py-20">
          <div className="mx-auto max-w-4xl border border-[#E5E9E0] bg-[#F7F8F5] p-6 md:p-10">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#E8EDE4] text-[#74866A]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 11v5m0-8h.01" />
                </svg>
              </div>

              <div>
                <h2 className="text-lg font-semibold md:text-xl">
                  قبل تأكيد طلبكِ
                </h2>

                <p className="mt-3 text-sm leading-8 text-[#777A73] md:text-base">
                  توضح هذه الصفحة المعلومات العامة المتعلقة بالطلب
                  والتواصل مع Twins Store. يتم تأكيد السعر والتوفر
                  والمقاسات وتفاصيل التوصيل مع المتجر قبل إتمام الشراء.
                  أما شروط الاستبدال والاسترجاع فتُوضح لكِ عند التواصل
                  وقبل تأكيد الطلب.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Policy Sections */}
        <section className="px-5 pb-16 md:px-10 md:pb-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8">
              <span className="text-xs font-semibold tracking-widest text-[#8D9B83]">
                SHOPPING GUIDELINES
              </span>

              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                تفاصيل تجربة التسوق
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#777A73]">
                اطلعي على النقاط التالية، وتواصلي معنا إذا احتجتِ إلى
                توضيح أي تفصيل قبل إتمام طلبكِ.
              </p>
            </div>

            <div className="border-t border-[#E8EAE5]">
              {policies.map((policy) => (
                <article
                  key={policy.number}
                  className="group grid gap-4 border-b border-[#E8EAE5] py-7 transition md:grid-cols-[64px_1fr] md:gap-6 md:py-9"
                >
                  <div className="flex h-11 w-11 items-center justify-center border border-[#DDE2D8] text-sm text-[#8D9B83] transition group-hover:border-[#8D9B83] group-hover:bg-[#F3F5F0]">
                    {policy.number}
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold transition group-hover:text-[#74866A]">
                      {policy.title}
                    </h3>

                    <p className="mt-3 text-sm leading-8 text-[#777A73] md:text-base">
                      {policy.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-[#F5F6F2] px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#8D9B83]">
              NEED MORE INFORMATION?
            </span>

            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              عندكِ استفسار قبل الطلب؟
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#777A73] md:text-base">
              يسعدنا مساعدتكِ في معرفة تفاصيل العبايات والمقاسات
              والألوان والأسعار والتوصيل.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#8D9B83] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#74866A]"
              >
                تواصلي معنا
                <span aria-hidden="true">←</span>
              </Link>

              <Link
                href="/abayas"
                className="inline-flex items-center justify-center border border-[#DDE2D8] bg-white px-7 py-4 text-sm font-semibold transition hover:border-[#8D9B83] hover:text-[#74866A]"
              >
                اكتشفي العبايات
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
