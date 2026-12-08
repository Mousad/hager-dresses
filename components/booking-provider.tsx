
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export type BookingItem = {
  slug: string;
  quantity: number;
  eventDate?: string;
};

type BookingContextValue = {
  items: BookingItem[];
  count: number;
  add: (slug: string) => void;
  remove: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  setDate: (slug: string, date: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

const CART_COOKIE = "twins-cart";
const OLD_COOKIE = "hager-booking";

export function BookingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<BookingItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  // تحميل السلة المحفوظة
  useEffect(() => {
    try {
      const cookies = document.cookie.split("; ");

      const currentCookie = cookies.find((item) =>
        item.startsWith(`${CART_COOKIE}=`),
      );

      const oldCookie = cookies.find((item) =>
        item.startsWith(`${OLD_COOKIE}=`),
      );

      const cookie = currentCookie || oldCookie;

      if (cookie) {
        const value = cookie.slice(cookie.indexOf("=") + 1);
        const parsed: unknown = JSON.parse(decodeURIComponent(value));

        if (Array.isArray(parsed)) {
          const validItems: BookingItem[] = parsed
            .filter(
              (item) =>
                item !== null &&
                typeof item === "object" &&
                typeof item.slug === "string",
            )
            .map((item) => ({
              slug: item.slug,
              quantity:
                typeof item.quantity === "number" &&
                item.quantity > 0
                  ? Math.floor(item.quantity)
                  : 1,
            }));

          const uniqueItems = validItems.filter(
            (item, index, array) =>
              array.findIndex((other) => other.slug === item.slug) ===
              index,
          );

          setItems(uniqueItems);
        }
      }
    } catch {
      setItems([]);
    } finally {
      setLoaded(true);
    }
  }, []);

  // حفظ السلة تلقائياً
  useEffect(() => {
    if (!loaded) return;

    document.cookie = `${CART_COOKIE}=${encodeURIComponent(
      JSON.stringify(items),
    )}; path=/; max-age=2592000; SameSite=Lax`;

    // إزالة ملف تعريف الارتباط القديم بعد ترحيل بياناته
    document.cookie = `${OLD_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
  }, [items, loaded]);

  // إضافة منتج للسلة
  const add = (slug: string) => {
    setItems((current) => {
      const existing = current.find((item) => item.slug === slug);

      if (existing) {
        return current.map((item) =>
          item.slug === slug
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...current, { slug, quantity: 1 }];
    });
  };

  // حذف منتج من السلة
  const remove = (slug: string) => {
    setItems((current) =>
      current.filter((item) => item.slug !== slug),
    );
  };

  // تحديث الكمية
  const setQuantity = (slug: string, quantity: number) => {
    if (quantity <= 0) {
      remove(slug);
      return;
    }

    setItems((current) =>
      current.map((item) =>
        item.slug === slug
          ? { ...item, quantity: Math.floor(quantity) }
          : item,
      ),
    );
  };

  // توافق مؤقت مع صفحات نظام الحجز القديم
  const setDate = (slug: string, date: string) => {
    void slug;
    void date;
  };

  const count = items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <BookingContext.Provider
      value={{
        items,
        count,
        add,
        remove,
        setQuantity,
        setDate,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error(
      "useBooking must be used inside BookingProvider",
    );
  }

  return context;
}
