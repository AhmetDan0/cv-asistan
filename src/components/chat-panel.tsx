"use client";

import { useEffect, useRef, useState } from "react";

import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/messages";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function ChatPanel({
  locale,
  messages: m,
}: {
  locale: Locale;
  messages: Messages["chat"];
}) {
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [history, pending, error]);

  async function send(raw: string) {
    const question = raw.trim();
    if (!question || pending) return;

    setError(null);
    setPending(true);
    setInput("");
    setHistory((current) => [...current, { role: "user", content: question }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, locale }),
      });

      if (response.status === 429) {
        setError(m.limit);
        return;
      }

      if (!response.ok) {
        setError(m.error);
        return;
      }

      const data = (await response.json()) as { answer?: string };
      if (!data.answer) {
        setError(m.error);
        return;
      }

      setHistory((current) => [
        ...current,
        { role: "assistant", content: data.answer! },
      ]);
    } catch {
      setError(m.error);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_50px_-40px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-2 animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            {m.title}
          </span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
          OpenRouter
        </span>
      </div>

      <div
        ref={scrollRef}
        aria-live="polite"
        className="h-[340px] space-y-4 overflow-y-auto px-4 py-5 sm:h-[400px] sm:px-5"
      >
        <Bubble role="assistant">{m.greeting}</Bubble>

        {history.map((entry, index) => (
          <Bubble key={`${entry.role}-${index}`} role={entry.role}>
            {entry.content}
          </Bubble>
        ))}

        {pending && (
          <Bubble role="assistant">
            <span className="inline-flex items-center gap-2 text-ink-soft">
              <span className="flex gap-1">
                <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-current" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                {m.thinking}
              </span>
            </span>
          </Bubble>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent"
          >
            {error}
          </p>
        )}

        {history.length === 0 && !pending && (
          <div className="flex flex-wrap gap-2 pt-1">
            {m.suggested.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => send(question)}
                className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs text-ink-soft transition hover:border-accent hover:text-accent"
              >
                {question}
              </button>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void send(input);
        }}
        className="flex items-center gap-2 border-t border-line px-3 py-3"
      >
        <label htmlFor="chat-input" className="sr-only">
          {m.placeholder}
        </label>
        <input
          id="chat-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={m.placeholder}
          maxLength={500}
          autoComplete="off"
          className="h-10 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-ink-soft/70"
        />
        <button
          type="submit"
          disabled={pending || input.trim().length === 0}
          className="flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-xs font-medium text-paper transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          {m.send}
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>

      <p className="border-t border-line px-5 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink-soft">
        {m.disclaimer}
      </p>
    </div>
  );
}

function Bubble({
  role,
  children,
}: {
  role: "user" | "assistant";
  children: React.ReactNode;
}) {
  if (role === "user") {
    return (
      <div className="rise flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-ink px-4 py-2.5 text-sm leading-relaxed text-paper">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="rise flex justify-start">
      <div className="max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-bl-sm border border-line bg-paper px-4 py-2.5 text-sm leading-relaxed text-ink">
        {children}
      </div>
    </div>
  );
}
