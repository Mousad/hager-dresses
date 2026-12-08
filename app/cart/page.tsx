
"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingBag, MessageCircle } from "lucide-react";
import { Footer, Header, PageIntro } from "@/components/site-chrome";
import { useBooking } from "@/components/booking-provider";
import { dresses } from "@/lib/dresses";

const WHATSAPP_LINK = "https://wa.me/message/QUUVANWQTV7QB1";

export default function CartPage() {
  const { items, remove } = useBooking();

  const selected = items
    .map((item) => ({
      ...item,
      dress: dresses.find((dress) => dress.slug === item.slug),
    }))
    .filter((item) => item.dress);

  const totalItems = selected.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const whatsappMessage = encodeURIComponent(
    `مرحباً Twins Store، أرغب في طلب العبايات التالية:\n\n${selected
      .map(
        (item, index) =>
          `${index + 1}. ${item.dress!.name} - الكمية: ${item.quantity || 1}`
      )
      .join("\n")}\n\nإجمالي القطع: ${totalItems}`
  );

  return (
    <>
      <Header />

      <PageIntro
        eyebrow="TWINS STORE"
        title="سلة التسوق"
        description="راجعي العبايات التي اخترتها قبل التواصل معنا لإتمام الطلب."
      />

      <main
        dir="rtl"
        className="mx-auto min-h-[50vh] max-w-4xl px-5 py-12 lg:px-10"
      >
        {selected.length === 0 ? (
          <div className="border border-[#E8EAE5] px-6 py-16 text-center">
            <ShoppingBag className="mx-auto size-10 text-[#8D9B83]" />

            <h2 className="mt-5 font-serif text-3xl text-[#292B27]">
              سلتك فارغة حالياً
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#777A73]">
              اكتشفي تشكيلتنا من العبايات واختاري التصميم الذي يناسبكِ.
            </p>

            <Link
              href="/abayas"
              className="mt-6 inline-block bg-[#8D9B83] px-6 py-3 text-sm text-white transition hover:bg-[#74866A]"
            >
              اكتشفي العبايات
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-8 flex items-center justify-between border-b border-[#E8EAE5] pb-5">
              <h2 className="text-xl font-medium text-[#292B27]">
                العبايات المختارة
              </h2>

              <span className="text-sm text-[#777A73]">
                {totalItems} قطعة
              </span>
            </div>

            <div className="flex flex-col gap-5">
              {selected.map(({ dress, quantity }) => (
                <div
                  key={dress!.slug}
                  className="flex gap-4 border-b border-[#E8EAE5] pb-5"
                >
                  <Link
                    href={`/abayas/${dress!.slug}`}
                    className="relative size-28 shrink-0 overflow-hidden bg-[#F3F5F0] sm:size-36"
                  >
                    <Image
                      src={dress!.image}
                      alt={dress!.name}
                      fill
                      sizes="144px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/abayas/${dress!.slug}`}
                        className="font-serif text-lg text-[#292B27] transition hover:text-[#8D9B83] sm:text-2xl"
                      >
                        {dress!.name}
                      </Link>

                      <p className="mt-2 text-xs text-[#777A73]">
                        {dress!.category}
                      </p>

                      <p className="mt-2 text-sm text-[#8D9B83]">
                        الكمية: {quantity || 1}
                      </p>

                      {dress!.price != null && (
                        <p className="mt-2 text-sm text-[#292B27]">
                          {dress!.price.toLocaleString("ar-EG")} جنيه
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => remove(dress!.slug)}
                      aria-label={`إزالة ${dress!.name}`}
                      className="shrink-0 p-2 text-[#777A73] transition hover:text-red-600"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border border-[#E8EAE5] bg-[#F3F5F0] p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#777A73]">
                  إجمالي عدد القطع
                </span>

                <span className="text-lg font-medium text-[#292B27]">
                  {totalItems}
                </span>
              </div>

              <p className="mt-4 text-xs leading-7 text-[#777A73]">
                الأسعار والتوفر والمقاسات يتم تأكيدها مع فريق Twins Store
                عند التواصل.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/abayas"
                  className="flex flex-1 items-center justify-center border border-[#DDE2D8] px-6 py-3 text-sm text-[#292B27] transition hover:border-[#8D9B83]"
                >
                  متابعة التسوق
                </Link>

                <a
                  href={`${WHATSAPP_LINK}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 bg-[#8D9B83] px-6 py-3 text-sm text-white transition hover:bg-[#74866A]"
                >
                  <MessageCircle className="size-4" />
                  إتمام الطلب عبر واتساب
                </a>
              </div>
            </div>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}
