
import Image from "next/image";
import Link from "next/link";
import { Footer, Header } from "@/components/site-chrome";
import { categories, getAbayasByCategory } from "@/lib/dresses";

export default function CategoriesPage() {
  return (
    <>
      <Header />

      <section className="relative flex min-h-[90px] items-center justify-center overflow-hidden sm:min-h-[450px] lg:min-h-[520px]">
        <Image
          src="/images/abayas/category-black.jpg"
          alt="مجموعة عبايات Twins Store"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div
          dir="rtl"
          className="relative z-10 mx-auto max-w-3xl px-5 py-16 text-center text-white"
        >
          <p className="text-sm tracking-wide text-white/90">
            اختاري ما يشبه أناقتكِ
          </p>

          <div className="mx-auto my-5 h-px w-14 bg-white/80" />

          <h1 className="text-4xl font-light sm:text-5xl lg:text-6xl">
            مجموعاتنا
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/90 sm:text-base">
            اكتشفي تشكيلتنا من العبايات الخليجية المصممة لتناسب
            ذوقكِ وإطلالتكِ في كل مناسبة.
          </p>
        </div>
      </section>

      <main className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-14 lg:grid-cols-4 lg:px-10">
        {categories.map((category) => (
          <Link
            href={`/categories/${category.slug}`}
            key={category.slug}
            className="group min-w-0"
          >
            <div className="relative aspect-[.8] overflow-hidden bg-[#F3F5F0]">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>

            <h2 className="mt-4 font-serif text-lg text-[#292B27] transition-colors group-hover:text-[#8D9B83] sm:text-2xl">
              {category.name}
            </h2>

            <p className="mt-2 text-xs text-[#777A73] sm:text-sm">
              {getAbayasByCategory(category.name).length} عبايات
            </p>
          </Link>
        ))}
      </main>

      <Footer />
    </>
  );
}
