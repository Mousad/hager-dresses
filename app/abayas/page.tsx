
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import { Header, Footer, PageIntro } from "@/components/site-chrome";
import { DressCard } from "@/components/dress-card";
import { categories, dresses } from "@/lib/dresses";

export default function AbayasPage() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 9;

  const filteredDresses = useMemo(() => {
    let result = [...dresses];

    if (activeCategory !== "الكل") {
      result = result.filter((item) => item.category === activeCategory);
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    }

    return result;
  }, [activeCategory, sortBy]);

  const totalPages = Math.ceil(filteredDresses.length / perPage);
  const visibleDresses = filteredDresses.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <>
      <Header />

      <PageIntro
        eyebrow="TWINS STORE"
        title="العبايات"
        description="اكتشفي مجموعتنا من العبايات الخليجية المختارة بعناية."
      />

      <main dir="rtl" className="min-h-screen bg-white">
        <section className="mx-auto max-w-7xl px-5 py-10 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs text-[#8D9B83]">TWINS COLLECTION</p>
              <h2 className="mt-2 font-serif text-2xl text-[#292B27]">
                اكتشفي مجموعتنا
              </h2>
              <p className="mt-2 text-sm text-[#777A73]">
                {filteredDresses.length} عباية
              </p>
            </div>

            <div className="flex items-center gap-3">
              <SlidersHorizontal className="size-4 text-[#8D9B83]" />
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-[#E8EAE5] bg-white px-4 py-3 text-xs text-[#292B27] outline-none"
              >
                <option value="default">الترتيب الافتراضي</option>
                <option value="price-low">السعر: الأقل أولاً</option>
                <option value="price-high">السعر: الأعلى أولاً</option>
              </select>
            </div>
          </div>

          <div className="mb-10 flex gap-2 overflow-x-auto pb-3">
            {["الكل", ...categories.map((category) => category.name)].map(
              (category) => (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setCurrentPage(1);
                  }}
                  className={`shrink-0 border px-5 py-3 text-xs transition-colors ${
                    activeCategory === category
                      ? "border-[#8D9B83] bg-[#8D9B83] text-white"
                      : "border-[#E8EAE5] text-[#777A73] hover:border-[#8D9B83]"
                  }`}
                >
                  {category}
                </button>
              )
            )}
          </div>

          {visibleDresses.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
              {visibleDresses.map((dress) => (
                <DressCard key={dress.id} dress={dress} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-sm text-[#777A73]">
                لا توجد عبايات في هذا القسم حالياً.
              </p>
              <Link
                href="/categories"
                className="mt-5 inline-flex items-center gap-2 text-sm text-[#8D9B83]"
              >
                تصفحي الأقسام <ArrowLeft className="size-4" />
              </Link>
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center gap-3">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
                className="border border-[#E8EAE5] px-4 py-2 text-sm disabled:opacity-30"
              >
                السابق
              </button>

              <span className="text-xs text-[#777A73]">
                {currentPage} / {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
                className="border border-[#E8EAE5] px-4 py-2 text-sm disabled:opacity-30"
              >
                التالي
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
