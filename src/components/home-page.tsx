import { useEffect, useRef, useState } from "react";
import { Award, Droplets, MapPin, Snowflake, Sparkles, Sprout } from "lucide-react";
import { AgeGate, Underage } from "@/components/age-gate";
import { Bottle } from "@/components/bottle";
import { Header } from "@/components/header";
import { ShopSection } from "@/components/shop-section";
import { SupportChat } from "@/components/support-chat";
import { Wordmark } from "@/components/mark";
import {
  garnishes,
  mixers,
  places,
  serveGlass,
  serves,
  serveSteps,
  serveTitle,
  sizes,
  type Garnish,
  type Measure,
  type Mixer,
  type PlaceId,
  type SizeId,
} from "@/content";
import { buyHref, money, vodkaProduct } from "@/shopify";

type Phase = "gate" | "no" | "yes";

export function HomePage() {
  const [phase, setPhase] = useState<Phase>("gate");

  useEffect(() => {
    if (localStorage.getItem("snowfox-age") === "yes") setPhase("yes");
  }, []);

  useEffect(() => {
    document.body.style.overflow = phase === "yes" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  if (phase === "no") return <Underage onBack={() => setPhase("gate")} />;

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
      <div inert={phase === "yes" ? undefined : true} aria-hidden={phase === "yes" ? undefined : true}>
        <Site
          showChat={phase === "yes"}
          onResetAge={() => {
            localStorage.removeItem("snowfox-age");
            setPhase("gate");
            window.scrollTo(0, 0);
          }}
        />
      </div>
    </>
  );
}

function Site({ onResetAge, showChat }: { onResetAge: () => void; showChat: boolean }) {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <Craft />
        <BottleSection />
        <ShopSection />
        <Serves />
        <Awards />
        <Find />
      </main>
      <Footer onResetAge={onResetAge} />
      {showChat ? <SupportChat /> : null}
    </>
  );
}

function Snow() {
  return (
    <div className="snow pointer-events-none absolute inset-0" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section id="spirit" className="relative lg:grid lg:min-h-dvh lg:grid-cols-2">
      <div className="portrait relative min-h-[78dvh] lg:min-h-full">
        <img
          src="/media/fox.jpg"
          alt="A white arctic fox stares forward, ice-blue eyes lit against the dark"
          className="face-hero absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="eyes" />
        <Snow />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-bg via-bg/80 to-transparent lg:hidden" />
      </div>
      <div className="relative z-10 -mt-44 flex flex-col justify-end px-5 pb-12 lg:order-first lg:mt-0 lg:justify-center lg:px-14 lg:py-28">
        <p className="eyebrow">Premium Canadian vodka</p>
        <h1 className="mt-4 font-display text-hero font-medium">
          Pure <em className="text-ice">Canadian</em> spirit.
        </h1>
        <p className="mt-5 max-w-md text-lg text-fg">
          Inspired by the wild, crafted for perfection. A clean vodka with a hint of sweetness, distilled from Canadian
          sweet corn and water drawn from New Brunswick's Turtle Creek watershed.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#serves" className="btn btn-ice">
            Signature serves
          </a>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
      <figure className="overflow-hidden rounded-lg border border-border">
        <img
          src="/media/arctic.jpg"
          alt="Snow and dark rock at sunset in Kangiqsualujjuaq, Nunavik"
          className="photo-dim aspect-video w-full object-cover"
        />
      </figure>
      <div>
        <p className="eyebrow">The Arctic spirit</p>
        <h2 className="mt-3 font-display text-section font-medium">Seven stages of pure.</h2>
        <p className="mt-5 text-lg text-fg">
          Every bottle of Snowfox begins with premium Canadian spirit that passes through seven distinct distillation
          stages, then is carbon filtered for a clean, crisp finish. We finish it in glass, never plastic. The result is a vodka so smooth it speaks for itself: cold,
          clear and unmistakably Snowfox.
        </p>
        <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-border py-5">
          <div>
            <dt className="text-sm text-muted">Strength</dt>
            <dd className="mt-1 font-display text-3xl text-ice">40%</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Signature</dt>
            <dd className="mt-1 font-display text-3xl">750</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Home</dt>
            <dd className="mt-1 font-display text-3xl">NB</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

const pillars = [
  {
    title: "Canadian sweet corn",
    copy: "Canadian sweet corn. That's where the hint of sweetness starts.",
    image: "/media/corn.jpg",
    alt: "Frosted ears of ripe sweet corn",
    icon: Sprout,
  },
  {
    title: "Turtle Creek",
    copy: "Water drawn from New Brunswick's Turtle Creek watershed.",
    image: "/media/water.jpg",
    alt: "Clear water moving over dark stone",
    icon: Droplets,
  },
  {
    title: "Canadian and Maritime",
    copy: "A Canadian vodka, with a Maritime home. This coast. This cold.",
    image: "/media/maritime.jpg",
    alt: "Dark spruce above the Bay of Fundy at Hopewell Cape, New Brunswick",
    icon: Snowflake,
  },
  {
    title: "Icy finish",
    copy: "A pristine, crystalline finish. Smooth, with a hint of sweetness.",
    icon: Sparkles,
  },
];

function Craft() {
  return (
    <section id="craft" className="border-t border-border bg-surface/40 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow">Our Canadian craft</p>
        <h2 className="mt-3 max-w-xl font-display text-section font-medium">Four things, and then quiet.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            if (pillar.image) {
              return (
                <article key={pillar.title} className="relative overflow-hidden rounded-lg border border-border">
                  <img src={pillar.image} alt={pillar.alt} className="photo-dim ratio-4-3 w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <Icon className="size-5 text-ice" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-3xl">{pillar.title}</h3>
                    <p className="mt-1 max-w-sm text-fg">{pillar.copy}</p>
                  </div>
                </article>
              );
            }
            return (
              <article key={pillar.title} className="rounded-lg border border-border bg-surface p-6">
                <Icon className="size-5 text-ice" aria-hidden="true" />
                <h3 className="mt-6 font-display text-3xl">{pillar.title}</h3>
                <p className="mt-3 max-w-sm text-muted">{pillar.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BottleSection() {
  const [size, setSize] = useState<SizeId>("1140");
  const current = sizes.find((item) => item.id === size) ?? sizes[1];
  const offer = vodkaProduct.variants.find((item) => item.sizeId === size) ?? vodkaProduct.variants[1];

  return (
    <section id="bottle" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[auto_1fr] lg:py-28">
      <Bottle
        src={
          size === "1140"
            ? "/media/shop-vodka-1140.jpg"
            : size === "375"
              ? "/media/shop-vodka-375.jpg"
              : "/media/shop-vodka.jpg"
        }
        alt={
          size === "1140"
            ? "The 1.14 litre Snowfox bottle on black"
            : size === "375"
              ? "The 375 millilitre Snowfox bottle on black"
              : "The 750 millilitre Snowfox bottle on black"
        }
      />
      <div>
        <p className="eyebrow">The bottle</p>
        <h2 className="mt-3 font-display text-section font-medium">The eyes have the room.</h2>
        <p className="mt-5 max-w-xl text-lg">
          A white fox, an ice-blue stare, and a paw where the second O should be. On the real bottle the eyes are
          cold foil — they catch what little light a dark bar still has.
        </p>
        <p className="mt-4 max-w-xl text-muted">{current.detail} Made in Canada. 375 ml, 750 ml, and 1.14 L.</p>
        <div className="seg mt-8" role="group" aria-label="Bottle size">
          {sizes.map((item) => (
            <button key={item.id} type="button" aria-pressed={size === item.id} onClick={() => setSize(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {typeof offer.price === "number" ? (
            <p className="font-display text-4xl text-ice">{money(offer.price)}</p>
          ) : null}
          <a className="btn btn-ice" href={buyHref(vodkaProduct.handle, size)}>
            Buy {offer.label}
          </a>
        </div>
        <p className="mt-3 text-sm text-muted">Checkout is the Snowfox Shopify cart.</p>
      </div>
    </section>
  );
}

function Serves() {
  const [mixer, setMixer] = useState<Mixer>("soda");
  const [ml, setMl] = useState<Measure>(45);
  const [garnish, setGarnish] = useState<Garnish>("lemon");
  const recipeRef = useRef<HTMLDivElement>(null);

  const title = serveTitle(mixer, ml);
  const steps = serveSteps(mixer, ml, garnish);
  const glass = serveGlass(mixer, ml);

  function pick(next: (typeof serves)[number]) {
    setMixer(next.mixer);
    setMl(next.ml);
    setGarnish(next.garnish);
    recipeRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  return (
    <section id="serves" className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow">Signature serves</p>
        <h2 className="mt-3 max-w-xl font-display text-section font-medium">Crafted to be savoured.</h2>
        <p className="mt-4 max-w-xl text-muted">
          Each serve designed for the bottle it carries. Pick one, or pour your own.
        </p>
        <p className="mt-2 text-sm text-muted md:hidden">Swipe to explore.</p>
      </div>
      <div className="mx-auto mt-8 max-w-6xl px-5">
        <div className="serve-row">
          {serves.map((serve) => {
            const active = serve.mixer === mixer && serve.ml === ml && serve.garnish === garnish;
            return (
              <button
                key={serve.id}
                type="button"
                className="serve-card"
                aria-pressed={active}
                onClick={() => pick(serve)}
              >
                <img src={serve.image} alt={serve.alt} className="photo-dim ratio-3-4 w-full object-cover" />
                <span className="block p-4">
                  <span className="block font-display text-2xl">{serve.name}</span>
                  <span className="mt-1 block text-sm text-muted">{serve.line}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div ref={recipeRef} className="mt-8 grid gap-8 rounded-lg border border-border bg-surface p-5 md:grid-cols-2 md:p-8">
          <div>
            <p className="eyebrow">Pour your own</p>
            <fieldset className="mt-5">
              <legend className="text-sm text-muted">Measure</legend>
              <div className="seg mt-2">
                {([45, 60] as Measure[]).map((amount) => (
                  <button key={amount} type="button" aria-pressed={ml === amount} onClick={() => setMl(amount)}>
                    {amount} ml
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-5">
              <legend className="text-sm text-muted">Lengthener</legend>
              <div className="seg mt-2">
                {mixers.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={mixer === item.id}
                    onClick={() => setMixer(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-5">
              <legend className="text-sm text-muted">Garnish</legend>
              <div className="seg mt-2">
                {garnishes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={garnish === item.id}
                    onClick={() => setGarnish(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <div key={`${title}-${ml}-${mixer}-${garnish}`} className="recipe-card flex flex-col justify-between">
            <div>
              <p className="text-sm text-ice">{glass}</p>
              <h3 className="mt-2 font-display text-4xl">{title}</h3>
              <ol className="mt-5 space-y-3">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-display text-xl text-ice">{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-6 text-sm text-muted">40% alc/vol. One serve is a serve — enjoy it slowly.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Awards() {
  return (
    <section className="border-t border-border py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2">
        <div className="flex gap-4">
          <Award className="mt-1 size-5 shrink-0 text-ice" aria-hidden="true" />
          <div>
            <h2 className="font-display text-3xl">Silver Medal</h2>
            <p className="mt-1 text-muted">New York Wine & Spirits Festival</p>
          </div>
        </div>
        <div className="flex gap-4">
          <Award className="mt-1 size-5 shrink-0 text-ice" aria-hidden="true" />
          <div>
            <h2 className="font-display text-3xl">Gold, flexible packaging</h2>
            <p className="mt-1 text-muted">Canadian Print Awards — for the foil label, and those eyes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Find() {
  const [place, setPlace] = useState<PlaceId>("nb");
  const current = places.find((item) => item.id === place) ?? places[0];

  return (
    <section id="find" className="border-t border-border py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow">Find in store</p>
          <h2 className="mt-3 font-display text-section font-medium">Ask where the cold lives.</h2>
          <p className="mt-4 max-w-md text-muted">
            Also available at government liquor stores in the Maritimes. Choose a province.
          </p>
          <div className="seg mt-8" role="group" aria-label="Province">
            {places.map((item) => (
              <button key={item.id} type="button" aria-pressed={place === item.id} onClick={() => setPlace(item.id)}>
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6">
          <MapPin className="size-5 text-ice" aria-hidden="true" />
          <p className="mt-4 font-display text-4xl">{current.where}</p>
          <p className="mt-3 text-muted">{current.note}</p>
        </div>
      </div>
    </section>
  );
}

function Footer({ onResetAge }: { onResetAge: () => void }) {
  return (
    <footer className="border-t border-border px-5 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Wordmark className="text-sm text-fg" />
          <p className="mt-3 max-w-sm text-sm text-muted">
            Port Royal Distillers. 40% alc/vol. Please drink responsibly.
          </p>
        </div>
        <button type="button" className="text-link self-start" onClick={onResetAge}>
          Age check
        </button>
      </div>
    </footer>
  );
}
