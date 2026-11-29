import { useState } from "react";
import { buyHref, money, shopProducts, type ShopProduct } from "@/shopify";

function ProductCard({ product }: { product: ShopProduct }) {
  const start = Math.max(
    0,
    product.variants.findIndex((item) => item.sizeId === "750"),
  );
  const [index, setIndex] = useState(start);
  const variant = product.variants[index] ?? product.variants[0];
  const image = variant.image ?? product.image;
  const canBuy = Boolean(variant.id) && variant.price != null && !product.comingSoon;

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex h-72 items-center justify-center bg-bg px-6">
        {image ? (
          <img src={image} alt={product.alt} className="h-full w-auto object-contain" />
        ) : (
          <p className="font-display text-4xl text-muted">Soon</p>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-3xl">{product.name}</h3>
        <p className="mt-2 text-sm text-muted">{product.note}</p>
        {product.variants.length > 1 ? (
          <div className="seg mt-4" role="group" aria-label={`${product.name} size`}>
            {product.variants.map((item, itemIndex) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={itemIndex === index}
                onClick={() => setIndex(itemIndex)}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm tracking-widest text-muted">{variant.label}</p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="font-display text-3xl text-ice">{canBuy ? money(variant.price!) : "—"}</p>
          {product.comingSoon ? (
            <span className="text-sm text-muted">Coming soon</span>
          ) : canBuy ? (
            <a className="btn btn-ice" href={buyHref(product.handle, variant.sizeId)}>
              Buy
            </a>
          ) : (
            <span className="text-sm text-muted">375 mL</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ShopSection() {
  return (
    <section id="shop" className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow">The shop</p>
        <h2 className="mt-3 max-w-xl font-display text-section font-medium">Buy it from the bottle.</h2>
        <p className="mt-4 max-w-xl text-muted">
          Prices are the live Shopify prices, in Canadian dollars. Buy opens this bottle, then the Snowfox checkout.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shopProducts.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
