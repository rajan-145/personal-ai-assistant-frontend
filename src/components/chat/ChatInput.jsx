import { useState } from "react";
import { SendHorizonal } from "lucide-react";
import { sendMessage } from "../../api/chat.api";

function ChatInput() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim() || loading) return;

    try {
      setLoading(true);

      const response = await sendMessage(message);

      console.log(response);

      setMessage("");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-slate-800 bg-[#071018] p-6">
      <div className="mx-auto flex max-w-5xl items-end gap-4 rounded-3xl border border-slate-700 bg-[#0b1628] p-4">
        <textarea
          rows={1}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
          className="max-h-40 min-h-[32px] flex-1 resize-none bg-transparent text-white outline-none placeholder:text-slate-500"
        />

        <button
          onClick={handleSend}
          disabled={!message.trim() || loading}
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-400 text-slate-900 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SendHorizonal size={20} />
        </button>
      </div>
    </div>
  );
}

export default ChatInput;
