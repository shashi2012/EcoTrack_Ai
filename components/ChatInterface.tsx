"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Send, Sparkles, Loader2, Leaf } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  ts: number;
}

const STORAGE_KEY = "ecotrack-chat-history";

const SUGGESTIONS = [
  "How can I reduce my footprint?",
  "Is cycling better than driving?",
  "How harmful are flights?",
  "How can I save water?",
];

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setMessages(JSON.parse(stored));
    } catch {
      // ignore corrupt local storage
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;
    const userMsg: ChatMessage = { role: "user", content: text, ts: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (res.status === 401) {
        toast.error("Sign in to chat with the assistant.");
        setMessages((prev) => prev.slice(0, -1));
        return;
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply, ts: Date.now() }]);
    } catch (err) {
      console.error(err);
      toast.error("The assistant didn't respond. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass flex h-[70vh] flex-col rounded-3xl">
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lichen/10 text-lichen">
              <Sparkles size={24} />
            </span>
            <p className="mt-4 max-w-sm text-sm text-mist/55">
              Ask me anything about your footprint, sustainable swaps, or how your daily habits add up.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-mist/10 px-4 py-2 text-xs text-mist/70 transition hover:border-lichen/30 hover:text-lichen"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`flex max-w-[85%] gap-2.5 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              {m.role === "assistant" && (
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-moss-gradient text-canopy">
                  <Leaf size={13} />
                </span>
              )}
              <div
                className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-moss-gradient text-canopy-950"
                    : "bg-bark text-mist/85"
                }`}
              >
                {m.content.split("\n").map((line, idx) => (
                  <p key={idx} className={idx > 0 ? "mt-1.5" : ""}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-mist/40">
            <Loader2 size={14} className="animate-spin" /> EcoTrack AI is thinking...
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2 border-t border-mist/5 p-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your footprint..."
          className="flex-1 rounded-full border border-mist/10 bg-bark px-4 py-3 text-sm text-mist outline-none focus:border-lichen/40"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-moss-gradient text-canopy-950 transition hover:opacity-90 disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
