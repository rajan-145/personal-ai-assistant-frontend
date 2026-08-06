import Sidebar from "../../components/chat/Sidebar/Sidebar";
import ChatInput from "../../components/chat/ChatInput";

function ChatPage() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white">
            AI Client Agent
          </h1>

          <p className="mt-5 text-slate-400">
            Start a conversation with your AI assistant.
          </p>
        </div>
      </div>

      <ChatInput />
    </div>
  );
}

export default ChatPage;