
import Image from "next/image";
import Link from "next/link";
import { Footer, Header } from "@/components/site-chrome";

const WHATSAPP_LINK = "https://wa.me/message/QUUVANWQTV7QB1";
const INSTAGRAM_LINK = "https://www.instagram.com/twins__store_0/";

export default function ContactPage() {
  return (
    <>
      <Header />

      <main dir="rtl" className="overflow-hidden bg-[#F3F5F0] text-[#292B27]">
        {/* Hero */}
        <section className="relative flex min-h-[340px] items-center justify-center overflow-hidden px-5 py-20 text-center md:min-h-[440px]">
          <Image
            src="/images/abayas/category-luxury.jpg"
            alt="عبايات Twins Store"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/55" />

          <div className="relative z-10 mx-auto max-w-3xl text-white">
            <span className="text-sm font-medium tracking-widest text-[#D5DFC9]">
              WE ARE HERE FOR YOU
            </span>

            <h1 className="mt-5 text-4xl font-bold md:text-6xl">
              تواصلي معنا
            </h1>

            <div className="mx-auto mt-5 h-0.5 w-16 bg-[#A7B69B]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/90 md:text-base">
              عندكِ سؤال عن إحدى العبايات أو المقاسات أو الأسعار؟
              يسعدنا تواصلكِ معنا لمساعدتكِ في اختيار عبايتكِ المناسبة.
            </p>

            <a
              href="#contact-options"
              className="mt-7 inline-flex items-center gap-3 bg-white px-7 py-3.5 text-sm font-semibold text-[#56634F] transition hover:bg-[#F3F5F0]"
            >
              طرق التواصل
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        {/* Intro */}
        <section className="px-5 py-14 md:px-10 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold tracking-widest text-[#8D9B83]">
              GET IN TOUCH
            </span>

            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              نحن هنا لمساعدتكِ
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#777A73] md:text-base">
              سواء كنتِ تبحثين عن عباية معينة أو ترغبين في معرفة
              تفاصيل المنتجات والمقاسات والألوان المتاحة، يمكنكِ
              التواصل معنا مباشرة عبر واتساب أو إنستغرام.
            </p>
          </div>
        </section>

        {/* Contact Options */}
        <section
          id="contact-options"
          className="bg-[#F5F6F2] px-5 py-16 md:px-10 md:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold tracking-widest text-[#8D9B83]">
                CONTACT TWINS STORE
              </span>

              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                اختاري طريقة التواصل
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#777A73]">
                يسعدنا استقبال استفساراتكِ والرد على جميع أسئلتكِ.
              </p>
            </div>

            <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
              {/* WhatsApp */}
              <article className="group border border-[#E3E7DE] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#8D9B83]/10 md:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F5F0] text-[#8D9B83]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-7 w-7"
                    aria-hidden="true"
                  >
                    <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.5 4.1 1.6 5.9L.2 24l6.4-1.7a11.8 11.8 0 0 0 5.5 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4ZM12.1 21.7a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.3-.4a9.8 9.8 0 1 1 8.5 4.7Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.1 8.1 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.5.1-.2 0-.4 0-.6s-.7-1.7-.9-2.3c-.2-.6-.5-.5-.7-.5H7.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a12.7 12.7 0 0 0 4.9 4.3c.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2-1.4s.3-1.3.2-1.4-.2-.2-.5-.4Z" />
                  </svg>
                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  واتساب
                </h3>

                <p className="mt-3 text-sm leading-8 text-[#777A73]">
                  تواصلي معنا مباشرة للاستفسار عن العبايات والأسعار
                  والمقاسات وتفاصيل الطلب.
                </p>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-[#8D9B83] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#74866A]"
                >
                  تواصلي عبر واتساب
                  <span aria-hidden="true">↗</span>
                </a>
              </article>

              {/* Instagram */}
              <article className="group border border-[#E3E7DE] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#8D9B83]/10 md:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F5F0] text-[#8D9B83]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-7 w-7"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  إنستغرام
                </h3>

                <p className="mt-3 text-sm leading-8 text-[#777A73]">
                  تابعي أحدث العبايات والتصاميم الجديدة وشاهدي
                  تشكيلتنا وتواصلي معنا عبر الرسائل الخاصة.
                </p>

                <a
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 border border-[#DDE2D8] px-5 py-4 text-sm font-semibold text-[#56634F] transition hover:border-[#8D9B83] hover:bg-[#F5F6F2]"
                >
                  زيارة حسابنا على إنستغرام
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-5xl bg-[#8D9B83] px-6 py-12 text-center text-white md:px-12 md:py-16">
            <span className="text-xs tracking-widest text-white/80">
              TWINS STORE
            </span>

            <h2 className="mt-4 text-3xl font-semibold leading-relaxed md:text-4xl">
              يسعدنا اختياركِ لنا
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-white/90 md:text-base">
              اكتشفي مجموعتنا من العبايات الخليجية واختاري
              إطلالتكِ القادمة من Twins Store.
            </p>

            <Link
              href="/abayas"
              className="mt-8 inline-flex items-center justify-center bg-white px-8 py-4 text-sm font-semibold text-[#56634F] transition hover:bg-[#F3F5F0]"
            >
              اكتشفي العبايات
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
