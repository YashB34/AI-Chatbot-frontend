import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";

export default function Sidebar({
  chats,
  selectedChatId,
  onSelectChat,
  onNewChat,
  onLogout,
  onDeleteChat,
  darkMode
}) {
  return (
    <div
      className={`w-72 border-r flex flex-col transition-all ${
        darkMode
          ? "bg-gray-900 border-gray-700 text-white"
          : "bg-white border-gray-200 text-gray-900"
      }`}
    >
      {/* New Chat */}
      <div className={`p-4 border-b ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
        <button
          onClick={onNewChat}
          className={`
            w-full py-2 rounded-xl font-medium transition
            ${darkMode
              ? "bg-blue-600 hover:bg-blue-500 text-white"
              : "bg-blue-500 hover:bg-blue-600 text-white"
            }
          `}
        >
          + New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 && (
          <div className="text-center opacity-60 mt-8">
            No chats yet. Create one!
          </div>
        )}

        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`
              px-4 py-3 border-b flex items-center justify-between group transition cursor-pointer
              ${darkMode ? "border-gray-800" : "border-gray-100"}
              ${selectedChatId === chat.id
                ? darkMode
                  ? "bg-gray-800"
                  : "bg-gray-100"
                : ""
              }
            `}
          >
            {/* Avatar + Info */}
            <div
              onClick={() => onSelectChat(chat.id)}
              className="flex items-center gap-3 flex-1"
            >
              <div className="
                w-10 h-10 rounded-full bg-gradient-to-br 
                from-blue-500 to-blue-400 
                flex items-center justify-center text-white font-semibold
              ">
                AI
              </div>

              <div className="flex-1">
                <div className="flex justify-between">
                  <span className="font-medium">
                    {chat.title}
                  </span>
                  <span className="text-xs opacity-60">
                    {chat.lastTime}
                  </span>
                </div>
                <p className="text-sm opacity-70 truncate">
                  {chat.lastMessage || "No messages yet"}
                </p>
              </div>
            </div>

            {/* Delete Button */}
            {chat.id !== "primary" && (
              <button
                onClick={() => onDeleteChat(chat.id)}
                className={`
                  opacity-0 group-hover:opacity-100 transition p-2 rounded-xl
                  ${darkMode ? "hover:bg-gray-700 text-red-400" : "hover:bg-gray-200 text-red-500"}
                `}
              >
                <FiTrash2 size={18} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Logout */}
      <div className={`p-4 border-t ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
        <button
          onClick={onLogout}
          className="
            w-full py-2 rounded-xl font-medium transition 
            text-red-500 hover:bg-red-50
          "
        >
          Logout
        </button>
      </div>
    </div>
  );
}
