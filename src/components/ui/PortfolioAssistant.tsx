"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  FileText,
  Github,
  Linkedin,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type AssistantReply = {
  answer: string;
  mode: "groq" | "local";
  notice?: string;
};

const quickQuestions = [
  "Tell me about Pavan",
  "What projects has he built?",
  "Show me his resume",
];

const safeLinkHosts = [
  "github.com",
  "linkedin.com",
  "dogga-pavan-sekhar.vercel.app",
  "ai-powered-travel-planner-4ovwedhmtnnguoczingkhz.streamlit.app",
];

function getAllowedLink(url: string) {
  try {
    const parsedUrl = new URL(url);
    const isAllowed = safeLinkHosts.some(
      (allowedHost) =>
        parsedUrl.hostname === allowedHost ||
        parsedUrl.hostname.endsWith(`.${allowedHost}`)
    );
    return parsedUrl.protocol === "https:" && isAllowed ? parsedUrl.href : null;
  } catch {
    return null;
  }
}

function isAssistantReply(value: unknown): value is AssistantReply {
  if (!value || typeof value !== "object") return false;
  const reply = value as Record<string, unknown>;
  return (
    typeof reply.answer === "string" &&
    (reply.mode === "groq" || reply.mode === "local") &&
    (reply.notice === undefined || typeof reply.notice === "string")
  );
}

function InlineText({ text }: { text: string }) {
  const parts = text.split(
    /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https:\/\/[^)\s]+\)|https:\/\/[^\s]+)/g
  );

  return (
    <>
      {parts.map((part, index) => {
        const markdownLink = part.match(/^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/);
        const rawUrl = markdownLink ? markdownLink[2] : part;
        const isUrl = Boolean(markdownLink) || part.startsWith("https://");

        if (isUrl) {
          const trailingPunctuation = rawUrl.match(/[.,;!?]+$/)?.[0] ?? "";
          const href = trailingPunctuation
            ? rawUrl.slice(0, -trailingPunctuation.length)
            : rawUrl;
          const safeHref = getAllowedLink(href);

          if (safeHref) {
            return (
              <span key={index}>
                <a
                  href={safeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-300 underline underline-offset-2 hover:text-indigo-200"
                >
                  {markdownLink ? markdownLink[1] : href}
                </a>
                {trailingPunctuation}
              </span>
            );
          }

          return part;
        }

        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index} className="font-semibold text-white/95">{part.slice(2, -2)}</strong>;
        }

        if (part.startsWith("*") && part.endsWith("*")) {
          return <em key={index}>{part.slice(1, -1)}</em>;
        }

        return part;
      })}
    </>
  );
}

function MessageText({ text }: { text: string }) {
  const blocks: Array<{ type: "paragraph" | "heading" | "list"; lines: string[] }> = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: "paragraph", lines: paragraph });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      blocks.push({ type: "list", lines: list });
      list = [];
    }
  };

  for (const rawLine of text.replace(/\r/g, "").split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const listItem = line.match(/^(?:[-*•]|\d+[.)])\s+(.+)$/);
    if (listItem) {
      flushParagraph();
      list.push(listItem[1]);
      continue;
    }

    flushList();
    const heading = line.match(/^#{1,6}\s+(.+)$/);
    if (heading) {
      flushParagraph();
      blocks.push({ type: "heading", lines: [heading[1]] });
    } else {
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();

  return (
    <div className="space-y-2.5 break-words">
      {blocks.map((block, index) => {
        if (block.type === "list") {
          return (
            <ul key={index} className="list-disc space-y-1 pl-4 marker:text-indigo-300">
              {block.lines.map((line, itemIndex) => (
                <li key={itemIndex}>
                  <InlineText text={line} />
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p
            key={index}
            className={block.type === "heading" ? "font-semibold text-white/95" : ""}
          >
            <InlineText text={block.lines.join(" ")} />
          </p>
        );
      })}
    </div>
  );
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [mode, setMode] = useState<"groq" | "local" | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I’m Pavan’s portfolio assistant. Ask me about his experience, skills, projects, education, or ask for his resume.",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open, sending]);

  const sendMessage = async (event?: FormEvent<HTMLFormElement>, suggested?: string) => {
    event?.preventDefault();
    const message = (suggested ?? input).trim();
    if (!message || sending) return;

    const previousMessages = messages;
    setMessages((current) => [...current, { role: "user", content: message }]);
    setInput("");
    setSending(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: previousMessages
            .slice(-8)
            .map(({ role, content }) => ({ role, content })),
        }),
      });

      const payload: unknown = await response.json();
      if (!response.ok) {
        const errorMessage =
          payload && typeof payload === "object" && "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "The assistant could not process that message. Please try again.";
        throw new Error(errorMessage);
      }

      if (!isAssistantReply(payload)) {
        throw new Error("The assistant returned an invalid response. Please try again.");
      }

      setMode(payload.mode);
      setStatus(payload.notice ?? null);
      setMessages((current) => [
        ...current,
        { role: "assistant", content: payload.answer },
      ]);
    } catch (error) {
      setStatus("The assistant could not connect. Please try again.");
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "The assistant could not be reached. Please try again.",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[120] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            aria-label="Portfolio assistant"
            className="glass-strong flex h-[min(620px,calc(100dvh-6.5rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50"
          >
            <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                  <Bot size={21} />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">Pavan&apos;s AI Assistant</h2>
                  <p
                    role="status"
                    aria-live="polite"
                    className="flex max-w-[270px] items-center gap-1.5 text-[10px] leading-4 text-white/45"
                  >
                    <span
                      className={`h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                        status ? "bg-amber-300/70" : "bg-emerald-400"
                      }`}
                    />
                    <span>{status ?? (mode === "groq" ? "AI powered by Groq" : "Portfolio profile guide")}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-lg p-2 text-white/50 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X size={17} />
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      message.role === "user"
                        ? "rounded-br-md bg-indigo-600 text-white"
                        : "rounded-bl-md border border-white/5 bg-white/[0.045] text-white/80"
                    }`}
                  >
                    <MessageText text={message.content} />
                  </div>
                </div>
              ))}

              {sending && (
                <div className="flex justify-start">
                  <div
                    role="status"
                    aria-label="Assistant is thinking"
                    className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-white/5 bg-white/[0.045] px-4 py-3 text-white/45"
                  >
                    <Sparkles size={14} className="text-indigo-300" />
                    <span className="text-xs">Thinking…</span>
                  </div>
                </div>
              )}

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      disabled={sending}
                      onClick={() => void sendMessage(undefined, question)}
                      className="rounded-full border border-indigo-400/15 bg-indigo-500/5 px-3 py-1.5 text-left text-[11px] text-indigo-200/80 transition-colors hover:bg-indigo-500/10 disabled:opacity-50"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-white/10 p-3">
              <div className="mb-2 flex items-center gap-3 px-1">
                <a
                  href="https://dogga-pavan-sekhar.vercel.app/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[11px] text-white/45 transition-colors hover:text-indigo-200"
                >
                  <FileText size={12} />
                  Resume
                </a>
                <a
                  href="https://github.com/dpavansekhar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[11px] text-white/45 transition-colors hover:text-indigo-200"
                >
                  <Github size={12} />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/dogga-pavan-sekhar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[11px] text-white/45 transition-colors hover:text-indigo-200"
                >
                  <Linkedin size={12} />
                  LinkedIn
                </a>
              </div>
              <form onSubmit={(event) => void sendMessage(event)} className="flex items-end gap-2">
                <label className="sr-only" htmlFor="portfolio-assistant-message">
                  Ask a question about Pavan
                </label>
                <textarea
                  id="portfolio-assistant-message"
                  rows={1}
                  maxLength={1000}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      void sendMessage();
                    }
                  }}
                  placeholder="Ask about Pavan…"
                  className="max-h-24 min-h-10 flex-1 resize-y rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/25 focus:border-indigo-400/40"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || sending}
                  aria-label="Send message"
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send size={15} />
                </button>
              </form>
              <p className="mt-2 text-center text-[10px] text-white/25">
                Answers use portfolio facts · Chats aren&apos;t saved
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close portfolio assistant" : "Chat with Pavan's assistant"}
        aria-expanded={open}
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-950/50 transition-all hover:scale-105 hover:bg-indigo-500"
      >
        {open ? <X size={22} /> : <MessageCircle size={23} />}
        {!open && (
          <span className="pointer-events-none absolute bottom-16 right-0 whitespace-nowrap rounded-lg border border-white/10 bg-[#15151c] px-3 py-2 text-xs text-white/80 opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
            Ask about Pavan
          </span>
        )}
      </button>
    </div>
  );
}
