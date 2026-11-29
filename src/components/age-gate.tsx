import { useEffect, useRef } from "react";
import { Wordmark } from "@/components/mark";

export function AgeGate({ onYes, onNo }: { onYes: () => void; onNo: () => void }) {
  const yesRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    yesRef.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-bg px-5 py-10">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto size-40 overflow-hidden rounded-full border border-border">
          <img src="/media/fox-gate.jpg" alt="" className="size-full object-cover" />
        </div>
        <div className="mt-6 flex justify-center text-fg">
          <Wordmark className="text-lg" />
        </div>
        <h1 className="mt-6 font-display text-section font-medium">Are you of legal drinking age?</h1>
        <p className="mt-3 text-muted">
          Snowfox is a spirit. In most of Canada that means 19 or older. In Alberta, Manitoba, and Quebec, 18.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button ref={yesRef} type="button" className="btn btn-ice" onClick={onYes}>
            Yes, let me in
          </button>
          <button type="button" className="btn btn-line" onClick={onNo}>
            No
          </button>
        </div>
        <p className="mt-8 text-sm text-muted">Please drink responsibly.</p>
      </div>
    </div>
  );
}

export function Underage({ onBack }: { onBack: () => void }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-bg px-5 py-16 text-center">
      <div className="max-w-md">
        <p className="eyebrow">Snowfox</p>
        <h1 className="mt-4 font-display text-section font-medium">Come back when you are of age.</h1>
        <p className="mt-4 text-muted">This site is for adults. The spirit can wait.</p>
        <button type="button" className="btn btn-line mt-8" onClick={onBack}>
          I chose the wrong door
        </button>
      </div>
    </main>
  );
}
