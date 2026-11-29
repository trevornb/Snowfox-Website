export const shopOrigin = "https://uyw5ju-s0.myshopify.com";

export type ShopVariant = {
  id?: string;
  label: string;
  price?: number;
  sizeId?: "375" | "750" | "1140";
  image?: string;
};

export type ShopProduct = {
  handle: string;
  name: string;
  note: string;
  image?: string;
  alt: string;
  comingSoon?: boolean;
  variants: ShopVariant[];
};

export const shopProducts: ShopProduct[] = [
  {
    handle: "snowfox-vodka",
    name: "Snowfox Vodka",
    note: "Every bottle begins with premium Canadian spirit, seven distillation stages, then carbon filtered. Finished in glass, never plastic.",
    image: "/media/shop-vodka.jpg",
    alt: "Snowfox Vodka bottle",
    variants: [
      { id: "48399879602230", label: "375 mL", price: 16.52, sizeId: "375", image: "/media/shop-vodka-375.jpg" },
      { id: "48399879634998", label: "750 mL", price: 29.56, sizeId: "750" },
      { id: "48399879667766", label: "1.14 L", price: 43.0, sizeId: "1140", image: "/media/shop-vodka-1140.jpg" },
    ],
  },
  {
    handle: "snowfox-dill-vodka",
    name: "Snowfox Dill",
    note: "Inspired by Canada's signature vodka. A tangy twist in a cocktail, or a pickleback shot. Best with a Caesar.",
    image: "/media/shop-dill.jpg",
    alt: "Snowfox Dill Vodka bottle",
    variants: [
      { label: "375 mL", sizeId: "375" },
      { id: "48342379855926", label: "750 mL", price: 33.92, sizeId: "750" },
    ],
  },
  {
    handle: "snowfox-cinnamon-fire",
    name: "Cinnamon Fire",
    note: "30% alc/vol. Warm cinnamon, sweet and spicy. 375 mL and 750 mL.",
    image: "/media/shop-cinnamon.jpg",
    alt: "Snowfox Cinnamon Fire bottle with a red cap",
    variants: [
      { label: "375 mL", sizeId: "375" },
      { id: "48342379986998", label: "750 mL", price: 34.56, sizeId: "750" },
    ],
  },
  {
    handle: "snowfox-rum",
    name: "Snowfox Rum",
    note: "Coming soon. Jamaican rum.",
    image: "/media/shop-rum.jpg",
    alt: "Snowfox Rum bottle",
    comingSoon: true,
    variants: [{ id: "48342380314678", label: "750 mL", price: 0 }],
  },
  {
    handle: "snowfox-whiskey",
    name: "Snowfox Whiskey",
    note: "Experience superior ingredients and an exclusive distilling process, united to create Canada's signature whiskey.",
    image: "/media/shop-whiskey.jpg",
    alt: "Snowfox Whiskey bottle on black",
    comingSoon: true,
    variants: [{ id: "48342380019766", label: "750 mL", price: 0 }],
  },
];

export const vodkaProduct = shopProducts[0];

export function money(amount: number) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(amount);
}

export function cartHref(variantId: string, quantity = 1) {
  const qty = Math.max(1, Math.min(12, Math.round(quantity)));
  return `${shopOrigin}/cart/${variantId}:${qty}`;
}

export function buyHref(handle: string, sizeId = "750") {
  return `/buy/${handle}/${sizeId}`;
}
