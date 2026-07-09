"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUp,
  Loader2,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const QUICK_PROMPTS = [
  { label: "This week's summary", prompt: "What happened this week?" },
  { label: "Why are sales up?", prompt: "Why are sales trending up?" },
  { label: "Reorder suggestions", prompt: "What should I reorder?" },
  { label: "Financial overview", prompt: "Give me a financial summary." },
];

const AI_RESPONSES: Record<string, string> = {
  default:
    "I've analyzed your business data across all modules. Revenue is up **+7.8%** this month at $591K. You have **12 pending orders** and **3 inventory alerts** that need attention. Would you like me to dive deeper into any area?",
  "what happened this week?":
    "This week, AtlasOS processed **2,847 orders** totaling **$591K in revenue** — up 7.8%. Top performer: Summit Logistics (Cloud Migration, $215K in negotiation). ⚠️ Two inventory items need reordering: ErgoSeries Keyboard Pro and SecureKey HSM Module.",
  "why are sales trending up?":
    "Revenue has grown **+23% over 3 months**. Key drivers:\n\n• The Cloud Migration deal with Summit Logistics pushed $215K into pipeline\n• Asia Pacific region is up **+21.6%** — fastest growing segment\n• New enterprise contracts from Northgate Capital (+$125K)\n\nChurn risk: Clearview Retail's CSAT dropped to 82.",
  "what should i reorder?":
    "Based on current velocity, I recommend reordering these items immediately:\n\n1. **ErgoSeries Keyboard Pro** — 7 in stock, 128/mo velocity. Order 200 units.\n2. **SecureKey HSM Module** — 3 units remaining (critical). Order 50 units.\n3. **NovaMesh WiFi Router** — 12 in stock, 84/mo velocity. Order 150 units.\n\nEstimated cost: ~$38,400. Shall I generate the purchase orders?",
  "give me a financial summary.":
    "**July Financial Summary**\n\n• Revenue: $591K (+7.8% MoM)\n• Expenses: $298K\n• Net Cash Flow: **$293K** (+10.9%)\n• Gross Margin: 49.6%\n\n⚠️ Outstanding receivables: $347K across 3 invoices. Meridian Health's $84K invoice is **7 days overdue**. I'd recommend sending a follow-up today.",
};

function getResponse(prompt: string): string {
  return AI_RESPONSES[prompt.toLowerCase().trim()] ?? AI_RESPONSES.default;
}

/** Renders **bold** spans from the canned responses. */
function FormattedMessage({ content }: { content: string }) {
  return (
    <span className="whitespace-pre-line">
      {content.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        )
      )}
    </span>
  );
}

function TypingMessage({ content }: { content: string }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    setDisplayed("");
    setDone(false);
    const interval = setInterval(() => {
      if (i < content.length) {
        i += 3; // 3 chars/tick — fast, fewer re-renders
        setDisplayed(content.slice(0, i));
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 24);
    return () => clearInterval(interval);
  }, [content]);

  return (
    <>
      <FormattedMessage content={displayed} />
      {!done && (
        <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-primary align-middle" />
      )}
    </>
  );
}

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey, I'm Atlas AI. I have full visibility into your operations — revenue, inventory, customers, deals, and more. What would you like to know?",
};

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [typingId, setTypingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open, messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: "user", content: text.trim() },
    ]);
    setInput("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 700 + Math.random() * 400));

    const aiId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      { id: aiId, role: "assistant", content: getResponse(text.trim()) },
    ]);
    setTypingId(aiId);
    setLoading(false);
  };

  return (
    <>
      {/* Floating launcher */}
      <AnimatePresence>
        {!open && (
          <m.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setOpen(true)}
            aria-label="Open Atlas AI"
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-primary text-on-primary"
          >
            <Sparkles className="h-5 w-5" />
          </m.button>
        )}
      </AnimatePresence>

      {/* Dock */}
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-4 right-4 z-40 flex max-h-[600px] w-[calc(100%-32px)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface sm:bottom-6 sm:right-6"
            role="dialog"
            aria-label="Atlas AI assistant"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Atlas AI</p>
                  <p className="flex items-center gap-1.5 text-xs text-ink-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    Online — live workspace data
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    setMessages([WELCOME]);
                    setTypingId(null);
                  }}
                  aria-label="Reset conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close Atlas AI"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
              style={{ minHeight: 260, maxHeight: 380 }}
            >
              {messages.map((msg) => (
                <m.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {msg.role === "assistant" && (
                    <span className="mr-2 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Sparkles className="h-3 w-3" />
                    </span>
                  )}
                  <div
                    className={cn(
                      "max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed",
                      msg.role === "user"
                        ? "rounded-br-sm bg-primary text-on-primary"
                        : "rounded-bl-sm bg-surface-2 text-ink-2"
                    )}
                  >
                    {msg.role === "assistant" && typingId === msg.id ? (
                      <TypingMessage content={msg.content} />
                    ) : (
                      <FormattedMessage content={msg.content} />
                    )}
                  </div>
                </m.div>
              ))}

              {loading && (
                <m.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <span className="mr-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Sparkles className="h-3 w-3" />
                  </span>
                  <span className="flex items-center gap-1.5 rounded-xl rounded-bl-sm bg-surface-2 px-3.5 py-3">
                    {[0, 1, 2].map((i) => (
                      <m.span
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-ink-3"
                      />
                    ))}
                  </span>
                </m.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick prompts */}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-2 px-4 pb-3">
                {QUICK_PROMPTS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => sendMessage(p.prompt)}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-2 transition-all hover:border-border-strong hover:text-ink"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            {/* Composer */}
            <div className="border-t border-border p-3">
              <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-2 py-1.5 pl-4 pr-1.5 transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/15">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder="Ask Atlas anything…"
                  disabled={loading}
                  className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3 disabled:opacity-50"
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-on-primary transition-all hover:bg-primary-hover disabled:opacity-30"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowUp className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
