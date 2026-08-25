import { useEffect, useState } from "react";

import { sendMessage, getChatHistory } from "../../api/chat.api";

import ChatInput from "../../components/chat/ChatInput";
import ChatMessage from "../../components/chat/ChatMessages";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadChatHistory = async () => {
      try {
        const response = await getChatHistory();

        const chatMessages = (response.data || []).map((chat) => ({
          id: chat._id,
          role: chat.direction === "incoming" ? "user" : "assistant",
          content: chat.message,
        }));

        setMessages(chatMessages);
      } catch (error) {
        console.error("Failed to load chat history:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadChatHistory();
  }, []);

  const handleSend = async (message) => {
    const userMessage = {
      id: Date.now(),
      role: "user",
      content: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await sendMessage(message);

      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: response.data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-slate-400">Loading conversation...</p>
          </div>
        ) : (
          <ChatMessage messages={messages} />
        )}
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
}

export default ChatPage;
