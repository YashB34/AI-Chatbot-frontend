import { IoSend } from "react-icons/io5";

export default function ChatInput({ value, onChange, onSend, loading, darkMode }) {
  return (
    <div
      className={`
        border-t px-4 py-3 backdrop-blur-md transition
        ${darkMode ? "bg-gray-800/70 border-gray-700" : "bg-white/70 border-gray-300"}
      `}
    >
      <div className="flex items-end gap-2 max-w-3xl mx-auto">

        {/* Input box */}
        <textarea
          className={`
            flex-1 resize-none rounded-2xl px-4 py-3 text-[15px] outline-none transition
            placeholder:opacity-60

            ${darkMode
              ? "bg-gray-700 text-white border border-gray-600"
              : "bg-[#F2F2F7] text-black border border-gray-300"
            }
          `}
          placeholder="iMessage your AI…"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSend();
            }
          }}
        />

        {/* Send button */}
        <button
          disabled={!value.trim() || loading}
          onClick={onSend}
          className={`
            p-3 rounded-full transition flex items-center justify-center

            ${!value.trim() || loading
              ? darkMode
                ? "bg-gray-600 text-gray-400"
                : "bg-gray-300 text-gray-500"
              : "bg-blue-500 hover:bg-blue-600 text-white shadow-md"
            }
          `}
        >
          {loading ? (
            <div className="animate-pulse text-lg">…</div>
          ) : (
            <IoSend size={20} />
          )}
        </button>

      </div>
    </div>
  );
}
