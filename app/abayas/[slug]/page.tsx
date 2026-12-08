
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MessageCircle,
  ShieldCheck,
  Truck,
  Tag,
} from "lucide-react";
import { Header, Footer } from "@/components/site-chrome";
import { DressCard } from "@/components/dress-card";
import { dresses, getDress } from "@/lib/dresses";

const WHATSAPP_NUMBER = "249994697684";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function AbayaDetailsPage({ params }: Props) {
  const { slug } = await params;
  const abaya = getDress(slug);

  if (!abaya) notFound();

  const relatedAbayas = dresses
    .filter(
      (item) =>
        item.category === abaya.category && item.slug !== abaya.slug
    )
    .slice(0, 4);

  const message = encodeURIComponent(
    `مرحباً Twins Store، أرغب في الاستفسار عن ${abaya.name}، كود المنتج: ${abaya.code}`
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <>
      <Header />

      <main dir="rtl" className="min-h-screen bg-white">
        <div className="mx-auto max-w-7xl px-5 py-7 lg:px-10">
          <div className="mb-8 flex items-center gap-2 text-xs text-[#777A73]">
            <Link href="/" className="transition-colors hover:text-[#8D9B83]">
              الرئيسية
            </Link>
            <span>/</span>
            <Link href="/abayas" className="transition-colors hover:text-[#8D9B83]">
              العبايات
            </Link>
            <span>/</span>
            <span className="text-[#292B27]">{abaya.name}</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative overflow-hidden bg-[#F3F5F0]">
              <div className="relative aspect-[3/4]">
                <Image
                  src={abaya.image}
                  alt={abaya.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute right-5 top-5 bg-white/90 px-4 py-2 text-[10px] tracking-widest text-[#292B27]">
                  TWINS STORE
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center py-3">
              <p className="text-xs tracking-[0.2em] text-[#8D9B83]">
                TWINS COLLECTION
              </p>

              <h1 className="mt-4 font-serif text-3xl leading-relaxed text-[#292B27] sm:text-4xl">
                {abaya.name}
              </h1>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs text-[#777A73]">
                  {abaya.category}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#8D9B83]" />
                <span className="text-xs text-[#777A73]">
                  {abaya.code}
                </span>
              </div>

              {abaya.price != null ? (
                <p className="mt-7 text-xl font-medium text-[#292B27]">
                  {abaya.price.toLocaleString("ar-EG")} ج.م
                </p>
              ) : (
                <p className="mt-7 text-sm text-[#8D9B83]">
                  السعر والتوفر عبر التواصل معنا
                </p>
              )}

              <div className="my-8 h-px bg-[#E8EAE5]" />

              <h2 className="text-sm font-medium text-[#292B27]">
                تفاصيل المنتج
              </h2>

              <p className="mt-4 text-sm leading-8 text-[#777A73]">
                {abaya.description}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 border-y border-[#E8EAE5] py-6">
                <div className="flex items-center gap-3">
                  <Tag className="size-5 text-[#8D9B83]" />
                  <div>
                    <p className="text-xs text-[#292B27]">كود المنتج</p>
                    <p className="mt-1 text-[10px] text-[#777A73]">
                      {abaya.code}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck className="size-5 text-[#8D9B83]" />
                  <div>
                    <p className="text-xs text-[#292B27]">التوفر</p>
                    <p className="mt-1 text-[10px] text-[#777A73]">
                      يرجى تأكيد التوفر
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Truck className="size-5 text-[#8D9B83]" />
                  <div>
                    <p className="text-xs text-[#292B27]">التوصيل</p>
                    <p className="mt-1 text-[10px] text-[#777A73]">
                      التفاصيل عبر التواصل
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-3 bg-[#8D9B83] px-6 py-5 text-sm text-white transition-colors hover:bg-[#74836A]"
              >
                <MessageCircle className="size-5" />
                استفسري عن المنتج عبر واتساب
                <ArrowLeft className="size-4" />
              </a>

              <Link
                href="/abayas"
                className="mt-4 flex items-center justify-center gap-2 py-3 text-xs text-[#777A73] transition-colors hover:text-[#8D9B83]"
              >
                العودة إلى جميع العبايات
                <ArrowLeft className="size-4" />
              </Link>
            </div>
          </div>

          {relatedAbayas.length > 0 && (
            <section className="mt-24 border-t border-[#E8EAE5] pt-14">
              <div className="mb-10 text-center">
                <p className="text-xs tracking-widest text-[#8D9B83]">
                  YOU MAY ALSO LIKE
                </p>
                <h2 className="mt-3 font-serif text-2xl text-[#292B27]">
                  عبايات مشابهة
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
                {relatedAbayas.map((item) => (
                  <DressCard key={item.id} dress={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
