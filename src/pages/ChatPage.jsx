import { useState, useEffect, useRef } from "react";
import { clearChatHistory } from "../api/chat";
import Sidebar from "../components/Sidebar";
import MessageBubble from "../components/MessageBubble";
import ChatInput from "../components/ChatInput";
import ChatHeader from "../components/ChatHeader";
import { fetchChatHistory, sendChatMessage } from "../api/chat";

export default function ChatPage() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [chats, setChats] = useState([]);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  // Dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Load initial chat
  useEffect(() => {
    loadInitialChat();
  }, []);

  const loadInitialChat = async () => {
    try {
      const data = await fetchChatHistory();

      const chatObj = {
        id: "primary",
        title: "AI Chat",
        lastMessage: data.messages?.slice(-1)[0]?.content || "",
        lastTime: "Now",
      };

      setChats([chatObj]);
      setSelectedChatId("primary");
      setMessages(data.messages || []);
    } catch (err) {
      console.error("Fetch Chat Error:", err);
    }
  };

  // SEND MESSAGE
  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput("");
    setLoading(true);

    // Show message instantly
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);

    try {
      const data = await sendChatMessage(userMsg);

      if (data && data.messages) {
        setMessages(data.messages);
        updateSidebarPreview(data.messages);
      }
    } catch (err) {
      console.error("Send Message Error:", err);
    }

    setLoading(false);
  };

  // ⭐ SAFE updateSidebarPreview FIXED ⭐
  const updateSidebarPreview = (messages) => {
    if (!Array.isArray(messages) || messages.length === 0) return;

    const lastMsg = messages[messages.length - 1];

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChatId
          ? {
              ...chat,
              lastMessage: lastMsg?.content || "",
              lastTime: "Now",
            }
          : chat
      )
    );
  };

  // ⭐ NEW CHAT FIX — reset backend + reset UI
  const createNewChat = async () => {
    await clearChatHistory();

    const newChatId = `chat-${Date.now()}`;

    const newChat = {
      id: newChatId,
      title: "New Chat",
      lastMessage: "",
      lastTime: "New",
    };

    setChats((prev) => [newChat, ...prev]);
    setSelectedChatId(newChatId);
    setMessages([]);
  };

  // DELETE CHAT FROM SIDEBAR
  const deleteChat = (chatId) => {
    const updated = chats.filter((c) => c.id !== chatId);
    setChats(updated);

    if (selectedChatId === chatId) {
      if (updated.length > 0) {
        setSelectedChatId(updated[0].id);
        setMessages([]);
      } else {
        setSelectedChatId(null);
        setMessages([]);
      }
    }
  };

  return (
    <div className={`flex h-screen ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}>
      {/* Sidebar */}
      <Sidebar
        chats={chats}
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
        onNewChat={createNewChat}
        onDeleteChat={deleteChat}
        darkMode={darkMode}
      />

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <ChatHeader darkMode={darkMode} setDarkMode={setDarkMode} />

        <div className="flex-1 overflow-y-auto p-4">
          {messages.map((msg, index) => (
            <MessageBubble key={index} role={msg.role} content={msg.content} />
          ))}

          {loading && <div className="text-gray-500">AI is typing...</div>}
          <div ref={bottomRef} />
        </div>

        <ChatInput
          value={input}
          onChange={setInput}
          onSend={handleSend}
          loading={loading}
          darkMode={darkMode}
        />
      </div>
    </div>
  );
}
