"use client";

import { useState } from "react";
import { chatWithPaceAI } from "@/services/api";
import Sidebar from "@/components/layout/Sidebar";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const userId =
    typeof window !== "undefined"
      ? localStorage.getItem("paceai_user_id")
      : null;

  async function sendMessage() {
    if (!input.trim()) return;

    if (!userId) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Please connect your Strava account first.",
        },
      ]);
      return;
    }

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentInput = input;
    setInput("");
    setLoading(true);

    try {
      const response = await chatWithPaceAI(
        currentInput,
        userId
      );

      const assistantMessage: Message = {
        role: "assistant",
        content: response.response,
      };

      setMessages((prev) => [
        ...prev,
        assistantMessage,
      ]);
    } catch (err) {
      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong while talking to PaceAI.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex h-screen flex-1 flex-col">
        <div className="border-b border-slate-800 p-4">
          <h1 className="text-2xl font-bold">
            PaceAI Coach
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-4xl space-y-6">
            {messages.length === 0 && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                <h2 className="mb-2 text-xl font-semibold">
                  Ask your AI running coach
                </h2>

                <p className="text-slate-400">
                  Try:
                </p>

                <ul className="mt-4 space-y-2 text-slate-300">
                  <li>
                    • Should I run today?
                  </li>

                  <li>
                    • Analyse my recent training load
                  </li>

                  <li>
                    • Is my ACWR too high?
                  </li>

                  <li>
                    • What should I wear for today's run?
                  </li>
                </ul>
              </div>
            )}

            {messages.map((message, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-5 ${
                  message.role === "user"
                    ? "ml-auto max-w-2xl bg-orange-500 text-white"
                    : "max-w-3xl bg-slate-900"
                }`}
              >
                <p className="whitespace-pre-wrap">
                  {message.content}
                </p>
              </div>
            ))}

            {loading && (
              <div className="max-w-3xl rounded-2xl bg-slate-900 p-5">
                PaceAI is thinking...
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-slate-800 p-4">
          <div className="mx-auto flex max-w-4xl gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Ask PaceAI anything..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-orange-500"
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="rounded-xl bg-orange-500 px-6 py-3 font-semibold transition hover:bg-orange-600 disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}