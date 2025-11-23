import { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import MessageBubble from "../components/MessageBubble";
import ChatInput from "../components/ChatInput";
import ChatHeader from "../components/ChatHeader";
import { fetchChatHistory, sendChatMessage } from "../api/chat";

export default function ChatPage() {

  //  Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Sidebar data
  const [chats, setChats] = useState([]);
  const [selectedChatId, setSelectedChatId] = useState(null);

  // Chat messages
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef();

  // FIRST LOAD
  useEffect(() => {
    loadInitialChat();
  }, []);

  const loadInitialChat = async () => {
    const data = await fetchChatHistory();

    const chatObj = {
      id: "primary",
      title: "AI Chat",
      lastMessage: data.messages?.slice(-1)[0]?.content || "",
      lastTime: "Now"
    };

    setChats([chatObj]);
    setSelectedChatId("primary");

    setMessages(data.messages || []);
  };

  // SEND MESSAGE
  const handleSend = async () => {
    if (!input.trim()) return;

    const msg = input;
    setInput("");
    setLoading(true);

    setMessages((prev) => [...prev, { role: "user", content: msg }]);

    const data = await sendChatMessage(msg);

    setMessages(data.messages || []);

    updateSidebarPreview(data.messages);

    setLoading(false);
  };

  // UPDATE SIDEBAR LAST MESSAGE
  const updateSidebarPreview = (messages) => {
    const lastMsg = messages[messages.length - 1];

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChatId
          ? {
              ...chat,
              lastMessage: lastMsg?.content || "",
              lastTime: "Now"
            }
          : chat
      )
    );
  };

  //  NEW CHAT
  const createNewChat = () => {
    const newChatId = `chat-${Date.now()}`;

    const newChat = {
      id: newChatId,
      title: "New Chat",
      lastMessage: "",
      lastTime: "New"
    };

    setChats((prev) => [newChat, ...prev]);
    setSelectedChatId(newChatId);
    setMessages([]);
  };

  // DELETE CHAT
  const deleteChat = (chatId) => {
    const updatedChats = chats.filter((chat) => chat.id !== chatId);
    setChats(updatedChats);

    // If the deleted chat was open → open next one
    if (selectedChatId === chatId) {
      if (updatedChats.length > 0) {
        setSelectedChatId(updatedChats[0].id);
        setMessages([]);
      } else {
        setSelectedChatId(null);
        setMessages([]);
      }
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className={`flex h-screen ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}>

      {/* Sidebar left */}
      <Sidebar
        chats={chats}
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
        onNewChat={createNewChat}
        onDeleteChat={deleteChat}   // <-- DELETE CHAT
        onLogout={handleLogout}
        darkMode={darkMode}
      />

      {/* Chat area */}
      <div className="flex-1 flex flex-col">

        <ChatHeader 
          darkMode={darkMode} 
          setDarkMode={setDarkMode}  // <-- DARK MODE TOGGLE
        />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          {messages.map((m, i) => (
            <MessageBubble key={i} role={m.role} content={m.content} />
          ))}

          {loading && (
            <div className="text-gray-500 text-sm">AI is typing...</div>
          )}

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
