export default function MessageBubble({ role, content, darkMode }) {
  const isUser = role === "user";

  return (
    <div className={`flex mb-3 ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`
          max-w-[80%] px-4 py-2 text-[15px] leading-relaxed shadow 
          rounded-2xl transition-all select-text

          ${isUser
            ? // USER BLUE BUBBLE
              "bg-[#0B93F6] text-white rounded-br-sm"
            : // AI BUBBLE
              darkMode
              ? "bg-gray-700 text-white rounded-bl-sm"
              : "bg-[#E5E5EA] text-black rounded-bl-sm"
          }
        `}
      >
        {content}
      </div>
    </div>
  );
}
