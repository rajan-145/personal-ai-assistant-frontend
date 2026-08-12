import { useEffect, useRef } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function ChatMessage({ messages }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  if (!messages.length) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <h1>
            <span className="text-5xl font-bold text-white">
              AI Client Agent
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-400">
            Start a conversation with your AI assistant.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 p-8">
      {messages.map((message) => {
        const isUser = message.role === "user";

        return (
          <div
            key={message.id}
            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`prose prose-invert max-w-[70%] rounded-3xl px-5 py-4 text-sm leading-7 ${
                isUser
                  ? "bg-gradient-to-r from-teal-500 to-cyan-400 text-slate-900 prose-headings:text-slate-900 prose-p:text-slate-900 prose-strong:text-slate-900 prose-code:text-slate-900"
                  : "border border-slate-700 bg-[#0b1628] text-white"
              }`}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          </div>
        );
      })}

      {/* Auto Scroll Target */}
      <div ref={bottomRef} />
    </div>
  );
}

export default ChatMessage;
