import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { askSnowfox, type ChatTurn } from "@/lib/support-chat";

const starters = ["Where can I buy it?", "What sizes are there?", "What's in the vodka?"];

export function SupportChat() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ block: "end" });
  }, [open, messages, busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setDraft("");
    setError("");
    setBusy(true);
    try {
      const { reply } = await askSnowfox({ data: { messages: next } });
      setMessages((current) => [...current, { role: "assistant", content: reply }]);
    } catch {
      setError("Snowfox could not answer just now. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="support">
      {open ? (
        <section className="support-panel" role="dialog" aria-label="Snowfox support">
          <header className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-3xl leading-none">Snowfox</p>
              <p className="mt-2 text-sm text-muted">
                This is an AI. It can talk about the bottles, the sizes, the prices, and where to find them. It cannot see an order, a payment, or an account, and it is not a person.
              </p>
            </div>
            <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close chat">
              <X className="size-4" />
            </button>
          </header>
          <div className="support-log">
            {messages.length === 0 ? (
              <div className="grid gap-2">
                {starters.map((prompt) => (
                  <button key={prompt} type="button" className="support-starter" onClick={() => send(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            ) : (
              messages.map((turn, index) => (
                <p key={`${turn.role}-${index}`} className={turn.role === "user" ? "support-user" : "support-fox"}>
                  {turn.content}
                </p>
              ))
            )}
            {busy ? <p className="support-fox">One moment.</p> : null}
            <div ref={endRef} />
          </div>
          {error ? <p className="mt-2 text-sm text-ice">{error}</p> : null}
          <form
            className="mt-3 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              void send(draft);
            }}
          >
            <input
              className="support-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type a message"
              aria-label="Message"
              maxLength={500}
            />
            <button className="btn btn-ice" type="submit" disabled={busy || !draft.trim()}>
              Send
            </button>
          </form>
        </section>
      ) : null}
      <button type="button" className="support-open btn btn-ice" onClick={() => setOpen((value) => !value)}>
        {open ? <X className="size-4" /> : <MessageCircle className="size-4" />}
        {open ? "Close" : "Ask"}
      </button>
    </div>
  );
}
