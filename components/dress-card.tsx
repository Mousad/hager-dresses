
"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import type { Dress } from "@/lib/dresses";
import { useBooking } from "@/components/booking-provider";

export function DressCard({ dress }: { dress: Dress }) {
  const { add } = useBooking();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    add(dress.slug);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1800);
  };

  return (
    <article className="group min-w-0">
      {/* صورة العباية */}
      <Link
        href={`/abayas/${dress.slug}`}
        className="relative block aspect-[3/4] overflow-hidden bg-[#FFFFFF] p-2 sm:p-4"
      >
        <Image
          src={dress.image}
          alt={dress.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02] sm:p-3"
        />

        <span className="absolute right-2 top-2 z-10 bg-white/90 px-2 py-1 text-[9px] text-[#777A73] sm:right-4 sm:top-4 sm:px-3 sm:text-[10px]">
          {dress.code}
        </span>
      </Link>

      {/* معلومات العباية */}
      <div className="flex items-start justify-between gap-2 pt-3 sm:gap-3 sm:pt-4">
        <div className="min-w-0 flex-1">
         <div className="flex items-start justify-between gap-2 pt-3 sm:gap-3 sm:pt-4">
  <Link
    href={`/abayas/${dress.slug}`}
    className="min-w-0 flex-1 break-words font-serif text-base transition-colors hover:text-[#8D9B83] sm:text-xl"
  >
    {dress.name}
  </Link>

  <div className="flex shrink-0 flex-col items-end gap-1">
    <span className="text-[10px] text-[#777A73] sm:text-xs">
      {dress.category}
    </span>

    {dress.price != null && (
      <p className="text-xs font-medium text-[#8D9B83] sm:text-sm">
        {dress.price.toLocaleString("ar-EG")} ج.م
      </p>
    )}
  </div>
</div>

          {/* إضافة إلى السلة */}
          <button
            type="button"
            onClick={handleAddToCart}
            className={`mt-3 inline-flex w-full items-center justify-center gap-2 border px-3 py-3 text-[10px] transition-all sm:text-xs ${
              added
                ? "border-[#8D9B83] bg-[#8D9B83] text-white"
                : "border-[#E8EAE5] text-[#777A73] hover:border-[#8D9B83] hover:bg-[#8D9B83] hover:text-white"
            }`}
          >
            {added ? (
              <>
                <Check className="size-3.5" />
                تمت الإضافة للسلة
              </>
            ) : (
              <>
                <ShoppingBag className="size-3.5" />
                  السلة
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
