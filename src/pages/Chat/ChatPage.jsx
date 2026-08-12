import { useState } from "react";

import { sendMessage } from "../../api/chat.api";

import ChatInput from "../../components/chat/ChatInput";
import ChatMessage from "../../components/chat/ChatMessages";

function ChatPage() {
  const [messages, setMessages] = useState([]);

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

      console.log("aiMessage ==>", aiMessage);

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        <ChatMessage messages={messages} />
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
}

export default ChatPage;
