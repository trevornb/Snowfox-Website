import { useEffect, useState } from "react";
import { AgeGate, Underage } from "@/components/age-gate";
import { Wordmark } from "@/components/mark";
import { SupportChat } from "@/components/support-chat";
import { cartHref, money, shopProducts } from "@/shopify";

type Phase = "gate" | "no" | "yes";

export function BuyPage({ product, size }: { product: string; size?: string }) {
  const [phase, setPhase] = useState<Phase>("gate");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (localStorage.getItem("snowfox-age") === "yes") setPhase("yes");
  }, []);

  if (phase === "no") return <Underage onBack={() => setPhase("gate")} />;

  const item = shopProducts.find((entry) => entry.handle === product);
  const variant =
    item?.variants.find((entry) => entry.sizeId === size) ??
    item?.variants.find((entry) => entry.id && entry.price != null);
  const ready = Boolean(item && variant?.id && variant.price != null && !item.comingSoon);
  const image = variant?.image ?? item?.image;

  return (
    <>
      {phase === "gate" ? (
        <AgeGate
          onYes={() => {
            localStorage.setItem("snowfox-age", "yes");
            setPhase("yes");
          }}
          onNo={() => setPhase("no")}
        />
      ) : null}
      <main className="mx-auto grid min-h-screen max-w-5xl items-center gap-12 px-5 py-16 lg:grid-cols-2" inert={phase === "yes" ? undefined : true}>
        <div className="flex min-h-80 items-center justify-center">
          {image ? <img src={image} alt={item?.alt ?? ""} className="max-h-[70vh] w-auto object-contain" /> : null}
        </div>
        <div>
          <a href="/" className="inline-block">
            <Wordmark />
          </a>
          {ready && item && variant ? (
            <>
              <p className="eyebrow mt-8">Buy</p>
              <h1 className="mt-3 font-display text-section font-medium">{item.name}</h1>
              <p className="mt-3 text-muted">{variant.label}</p>
              <p className="mt-6 font-display text-5xl text-ice">{money(variant.price!)}</p>
              <div className="mt-8 flex items-center gap-3">
                <button type="button" className="icon-btn" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Fewer">
                  −
                </button>
                <span className="min-w-8 text-center font-display text-3xl">{quantity}</span>
                <button type="button" className="icon-btn" onClick={() => setQuantity((value) => Math.min(12, value + 1))} aria-label="More">
                  +
                </button>
              </div>
              <a className="btn btn-ice mt-8" href={cartHref(variant.id!, quantity)}>
                Checkout
              </a>
              <p className="mt-4 max-w-sm text-sm text-muted">
                Checkout leaves this page and opens the Snowfox cart with {quantity} × {variant.label} already in it.
              </p>
            </>
          ) : (
            <>
              <h1 className="mt-8 font-display text-section font-medium">Not for sale yet.</h1>
              <a className="btn btn-line mt-8" href="/#shop">
                Back to the shop
              </a>
            </>
          )}
        </div>
      </main>
      {phase === "yes" ? <SupportChat /> : null}
    </>
  );
}
