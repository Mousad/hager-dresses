
import Image from "next/image";
import Link from "next/link";
import { Footer, Header } from "@/components/site-chrome";

const values = [
  {
    number: "01",
    title: "أناقة خليجية",
    description:
      "نوفر لكِ تشكيلة من العبايات الخليجية التي تجمع بين الاحتشام والأناقة وتناسب مختلف الأذواق.",
  },
  {
    number: "02",
    title: "اهتمام بالتفاصيل",
    description:
      "نهتم باختيار تصاميم مميزة وتفاصيل أنيقة تمنح كل عباية طابعها الخاص.",
  },
  {
    number: "03",
    title: "تجربة سهلة",
    description:
      "نسعى لجعل اكتشاف العباية المناسبة وطلبها تجربة واضحة وسهلة من خلال التواصل معنا.",
  },
];

const steps = [
  {
    number: "01",
    title: "اكتشفي المجموعة",
    description:
      "تصفحي تشكيلتنا من العبايات الخليجية واختاري التصميم الأقرب إلى ذوقكِ.",
  },
  {
    number: "02",
    title: "اختاري عبايتكِ",
    description:
      "تعرّفي على تفاصيل التصميم والمقاسات والألوان المتاحة.",
  },
  {
    number: "03",
    title: "تواصلي معنا للطلب",
    description:
      "أرسلي لنا عبر واتساب أو إنستغرام لتأكيد السعر والتوفر وتفاصيل الطلب.",
  },
];

const WHATSAPP_LINK = "https://wa.me/message/QUUVANWQTV7QB1";
const INSTAGRAM_LINK = "https://www.instagram.com/twins__store_0/";

export default function AboutPage() {
  return (
    <>
      <Header />

      <section
        dir="rtl"
        className="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-[#292B27] px-5 py-20 text-center md:min-h-[420px] md:py-28"
      >
        <Image
          src="https://instagram.fcai19-7.fna.fbcdn.net/v/t51.2885-19/323842192_731146675299629_321673028047963587_n.jpg?_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=GJBwTRMtJdxZ_ZgCAMOFnyrqz3YEbkULAAAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy42OTYuQzMifQ%3D%3D&_nc_ohc=yNZIjzg7E90Q7kNvwFC0d2x&_nc_oc=AdoLzVrjeKP14Rj2uzrRg7iFTeXNITTZnkpZoLLY99DFkU9mr5bgilc_k3kK81C2NGM&_nc_zt=24&_nc_ht=instagram.fcai19-7.fna&_nc_ss=7b7a8&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQUosiBd__HQLyAqF4koFXVB7RTP7s1sssmE_7sbyvdbyg&oe=6B1DD75E"
          alt="عبايات Twins Store"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-l from-black/65 via-black/40 to-black/25" />

        <div className="relative z-10 mx-auto max-w-3xl text-white">
          <span className="inline-block text-sm font-medium tracking-wide text-[#D5DFC9]">
            TWINS STORE
          </span>

          <h1 className="mt-5 text-4xl font-bold md:text-6xl">
            من نحن
          </h1>

          <div className="mx-auto mt-5 h-[2px] w-16 bg-[#A7B69B]" />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/90 md:text-lg">
            أناقة العباية الخليجية، وتفاصيل تعكس جمال اختياركِ.
          </p>
        </div>
      </section>

      <main dir="rtl" className="overflow-hidden bg-white text-[#292B27]">
        {/* Brand Introduction */}
        <section className="px-5 pb-16 pt-5 md:px-10 md:pb-24 md:pt-10">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div className="order-2 lg:order-1">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#8D9B83]">
                TWINS STORE
              </span>

              <h2 className="mt-5 text-4xl font-semibold leading-[1.5] md:text-5xl lg:text-6xl">
                أناقتكِ
                <br />
                <span className="font-normal text-[#8D9B83]">
                  تبدأ من التفاصيل
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-[#777A73] md:text-base md:leading-9">
                في Twins Store نؤمن أن العباية ليست مجرد قطعة ملابس،
                بل هي جزء من أناقتكِ وطريقتكِ في التعبير عن ذوقكِ.
                لذلك نقدم لكِ تشكيلة من العبايات الخليجية في مصر،
                بتصاميم تجمع بين الاحتشام والجمال والتفاصيل الراقية.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/abayas"
                  className="inline-flex items-center justify-center gap-3 bg-[#8D9B83] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#74866A]"
                >
                  اكتشفي العبايات
                  <span aria-hidden="true">←</span>
                </Link>

                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-[#DDE2D8] px-7 py-4 text-sm transition hover:border-[#8D9B83] hover:text-[#74866A]"
                >
                  تواصلي معنا
                </Link>
              </div>

              <div className="mt-10 h-px w-full bg-[#E9EBE5]" />

              <p className="mt-5 text-xs leading-7 text-[#92958D]">
                عبايات خليجية · تصاميم أنيقة · الطلب عبر واتساب وإنستغرام
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative mx-auto max-w-[540px]">
                <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 border border-[#DDE2D8] md:-bottom-6 md:-left-6" />

                <div className="relative aspect-[4/5] overflow-hidden bg-[#F3F5F0]">
                  <Image
                    src="https://i.pinimg.com/1200x/78/de/4f/78de4fe1d69d52ec661002b3001219d6.jpg"
                    alt="مجموعة العبايات الفاخرة من Twins Store"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-6 pb-7 pt-20 text-white md:px-8">
                    <p className="text-xs tracking-widest text-white/80">
                      YOUR STYLE, YOUR ELEGANCE
                    </p>
                    <p className="mt-2 text-xl font-medium md:text-2xl">
                      إطلالة تعبّر عنكِ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="bg-[#F3F5F0] px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#8D9B83]">
                OUR STORY
              </span>

              <h2 className="mt-4 text-3xl font-semibold leading-relaxed md:text-4xl">
                قصتنا تبدأ من
                <br />
                <span className="font-normal text-[#8D9B83]">
                  حب الأناقة والتفاصيل
                </span>
              </h2>
            </div>

            <div className="space-y-5 text-sm leading-8 text-[#777A73] md:text-base md:leading-9">
              <p>
                Twins Store متجر سوداني يوفر العبايات الخليجية في مصر،
                ويهدف إلى تقديم تصاميم أنيقة تناسب المرأة التي تبحث
                عن الاحتشام والجمال في إطلالتها.
              </p>

              <p>
                نؤمن أن الأناقة الحقيقية تكمن في التفاصيل؛ من اختيار
                التصميم إلى جمال التطريز وتناسق الألوان، ولهذا نهتم
                بتقديم مجموعة متنوعة من العبايات.
              </p>

              <p>
                نسعى إلى توفير تجربة طلب سهلة ومباشرة، حيث يمكنكِ
                استكشاف المنتجات والتواصل معنا لمعرفة الأسعار
                والمقاسات والألوان المتاحة.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold tracking-widest text-[#8D9B83]">
                WHAT MATTERS TO US
              </span>

              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
                ما الذي يميز Twins Store؟
              </h2>

              <p className="mt-4 text-sm leading-8 text-[#777A73] md:text-base">
                نركز على التفاصيل التي تجعل اختيار عبايتكِ تجربة مميزة.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {values.map((value) => (
                <article
                  key={value.number}
                  className="group border border-[#E9EBE5] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B8C4AF] hover:shadow-lg hover:shadow-[#8D9B83]/10 md:p-9"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#DDE2D8] text-sm text-[#8D9B83] transition group-hover:bg-[#8D9B83] group-hover:text-white">
                    {value.number}
                  </span>

                  <h3 className="mt-7 text-xl font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-[#777A73]">
                    {value.description}
                  </p>

                  <div className="mt-7 h-px w-12 bg-[#8D9B83] transition-all group-hover:w-20" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Shopping Experience */}
        <section className="bg-[#F3F5F0] px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#8D9B83]">
                  YOUR EXPERIENCE
                </span>

                <h2 className="mt-4 text-3xl font-semibold leading-relaxed md:text-4xl">
                  من أول اكتشاف
                  <br />
                  إلى إتمام الطلب
                </h2>

                <p className="mt-5 text-sm leading-8 text-[#777A73] md:text-base">
                  جعلنا خطوات الطلب بسيطة حتى تتمكني من اختيار
                  العباية المناسبة والتواصل معنا بسهولة.
                </p>

                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-3 border-b border-[#8D9B83] pb-2 text-sm font-semibold text-[#74866A] transition hover:gap-5"
                >
                  اطلبي عبر واتساب
                  <span aria-hidden="true">←</span>
                </Link>
              </div>

              <div className="space-y-0">
                {steps.map((step) => (
                  <article
                    key={step.number}
                    className="flex gap-5 border-b border-[#DDE2D8] py-7 first:pt-0 last:border-b-0"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-sm text-[#8D9B83]">
                      {step.number}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#777A73]">
                        {step.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-5xl bg-[#8D9B83] px-6 py-12 text-center text-white md:px-12 md:py-16">
            <span className="text-xs tracking-widest text-white/80">
              TWINS STORE
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-relaxed md:text-4xl">
              أناقتكِ تبدأ باختياركِ
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-white/90 md:text-base">
              اكتشفي تشكيلتنا من العبايات الخليجية واختاري
              التصميم الذي يعكس ذوقكِ.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/abayas"
                className="bg-white px-7 py-3.5 text-sm font-semibold text-[#56634F] transition hover:bg-[#F3F5F0]"
              >
                تصفحي العبايات
              </Link>

              <Link
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/60 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                تابعينا على إنستغرام
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
