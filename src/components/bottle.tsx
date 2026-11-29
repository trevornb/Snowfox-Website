import { useEffect, useState } from "react";

export function Bottle({
  src = "/media/shop-vodka-1140.jpg",
  alt = "The 1.14 litre Snowfox bottle on black",
}: {
  src?: string;
  alt?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <figure className="bottle-figure">
        <button type="button" className="bottle-open" onClick={() => setOpen(true)}>
          <img src={src} alt={alt} className="bottle-photo" />
        </button>
      </figure>
      {open ? (
        <div className="bottle-stage" role="presentation" onClick={() => setOpen(false)}>
          <button type="button" className="bottle-stage-close" onClick={() => setOpen(false)}>
            Close
          </button>
          <img src={src} alt={alt} className="bottle-stage-photo" />
        </div>
      ) : null}
    </>
  );
}
