"use client";

import { useEffect, useRef, useState } from "react";

type MessageItem = {
  senderType: "ANON" | "USER" | "THERAPIST" | "SYSTEM";
  content: string;
  createdAt: string;
};

type ChatRoomProps = {
  chatId: string;
  initialMessages: MessageItem[];
};

export default function ChatRoom({ chatId, initialMessages }: ChatRoomProps) {
  const [messages, setMessages] = useState<MessageItem[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const socketRef = useRef<WebSocket | null>(null);
  const retryRef = useRef(0);
  const [selfType, setSelfType] = useState<MessageItem["senderType"] | null>(
    null
  );
  const [hasTherapist, setHasTherapist] = useState(false);

  useEffect(() => {
    let active = true;

    const connect = () => {
      if (!active) return;
      const protocol = window.location.protocol === "https:" ? "wss" : "ws";
      const socket = new WebSocket(`${protocol}://${window.location.host}/ws`);
      socketRef.current = socket;

      socket.addEventListener("open", () => {
        retryRef.current = 0;
        socket.send(JSON.stringify({ type: "join", chatId }));
      });

      socket.addEventListener("message", (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === "joined") {
            setSelfType(data.senderType);
            if (data.senderType === "THERAPIST") {
              setHasTherapist(true);
            }
            return;
          }
          if (data.type === "presence") {
            if (data.senderType === "THERAPIST") {
              const joined = data.status === "joined";
              setHasTherapist(joined);
              if (joined && data.therapistName) {
                setMessages((prev) => [
                  ...prev,
                  {
                    senderType: "SYSTEM",
                    content: `Terapeuta ${data.therapistName} dolaczyl do rozmowy.`,
                    createdAt: new Date().toISOString(),
                  },
                ]);
              }
            }
            return;
          }
          if (data.type === "message") {
            setMessages((prev) => [
              ...prev,
              {
                senderType: data.senderType,
                content: data.content,
                createdAt: data.createdAt,
              },
            ]);
          }
          if (data.type === "system" && typeof data.content === "string") {
            setMessages((prev) => [
              ...prev,
              {
                senderType: "SYSTEM",
                content: data.content,
                createdAt: data.createdAt ?? new Date().toISOString(),
              },
            ]);
          }
        } catch {
          // ignore invalid payloads
        }
      });

      socket.addEventListener("close", () => {
        if (!active) return;
        if (retryRef.current < 5) {
          retryRef.current += 1;
          setTimeout(connect, 1500);
        }
      });
    };

    connect();

    return () => {
      active = false;
      socketRef.current?.close();
    };
  }, [chatId]);

  const sendMessage = () => {
    const trimmed = draft.trim();
    if (!trimmed || !socketRef.current) {
      return;
    }
    socketRef.current.send(JSON.stringify({ type: "message", content: trimmed }));
    setDraft("");
  };

  const showWaiting = selfType !== "THERAPIST" && !hasTherapist;

  return (
    <div className="surface-card flex min-h-[60vh] flex-col rounded-3xl p-6">
      <div className="flex-1 space-y-4 overflow-auto pr-2">
        {messages.length === 0 ? (
          showWaiting ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="waiting-pulse">
                <span />
                <span />
                <span />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
                  Czekamy na terapeute
                </p>
                <p className="mt-2 text-sm text-[var(--color-ink)]">
                  Terapeuta dolaczy do rozmowy za chwile.
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--color-ink-soft)]">
              Rozmowa jeszcze sie nie rozpoczela.
            </p>
          )
        ) : (
          <>
            {showWaiting && (
              <div className="rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-xs text-[var(--color-ink-soft)]">
                Czekamy na dolaczenie terapeuty.
              </div>
            )}
            {messages.map((message, index) => (
            <div
              key={`${message.createdAt}-${index}`}
              className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                message.senderType === "THERAPIST"
                  ? "bg-[var(--color-lavender)]"
                  : message.senderType === "USER"
                    ? "bg-[var(--color-mint)]"
                    : message.senderType === "SYSTEM"
                      ? "bg-[var(--color-blush)] text-[var(--color-ink)]"
                      : "bg-white/80"
              }`}
            >
              {message.senderType !== "SYSTEM" && (
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
                  {message.senderType === "THERAPIST"
                    ? "Terapeuta"
                    : message.senderType === "USER"
                      ? "Ty"
                      : "Anonim"}
                </p>
              )}
              <p className="mt-2 text-[var(--color-ink)]">{message.content}</p>
            </div>
            ))}
          </>
        )}
      </div>
      <div className="mt-6 flex gap-3">
        <input
          className="flex-1 rounded-2xl border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Napisz wiadomosc..."
        />
        <button
          className="rounded-full bg-[var(--color-ink)] px-5 py-2 text-sm font-semibold text-white"
          onClick={sendMessage}
          type="button"
        >
          Wyslij
        </button>
      </div>
    </div>
  );
}
